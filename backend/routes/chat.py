from fastapi import APIRouter, Depends, HTTPException
from motor.motor_asyncio import AsyncIOMotorClient
from typing import List
from datetime import datetime
import logging

from models.chat import ChatRequest, ChatResponse, ChatMessage, ChatSession, MessageType, LanguageCode
from services.gemini_service import GeminiService

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/api/chat", tags=["chat"])

# Database and service will be initialized when server starts
db = None
gemini_service = None

def init_chat_service(database, gemini_svc):
    global db, gemini_service
    db = database
    gemini_service = gemini_svc

@router.post("/", response_model=ChatResponse)
async def send_message(request: ChatRequest):
    """Send a message and get AI response with conversation history"""
    try:
        # Create or get session
        session_id = request.session_id
        if not session_id:
            session = ChatSession(primary_language=request.language)
            await db.chat_sessions.insert_one(session.dict())
            session_id = session.id
        else:
            # Update last active time
            await db.chat_sessions.update_one(
                {"id": session_id},
                {"$set": {"last_active": datetime.utcnow()}}
            )
        
        # Build conversation history (last 6 messages for context)
        raw_history = await db.chat_messages.find(
            {"session_id": session_id}
        ).sort("timestamp", -1).limit(6).to_list(6)
        
        # Convert to chronological order and format for LLM
        raw_history.reverse()
        history = []
        for msg in raw_history:
            # role = "assistant" if msg.get("message_type") == MessageType.ASSISTANT.value else "user"
            role = "assistant" if msg.get("message_type") in [MessageType.ASSISTANT, MessageType.ASSISTANT.value] else "user"
            content = msg.get("content", "")
            if content:  # Only add non-empty messages
                history.append({"role": role, "content": content})
        
        # Save user message
        user_message = ChatMessage(
            session_id=session_id,
            message_type=MessageType.USER,
            content=request.message,
            language=request.language
        )
        await db.chat_messages.insert_one(user_message.dict())
        
        # Get AI response with conversation history
        response_text, response_language = await gemini_service.get_chat_response(
            message=request.message,
            session_id=session_id,
            language=request.language,
            history=history
        )
        
        # Save AI response
        ai_message = ChatMessage(
            session_id=session_id,
            message_type=MessageType.ASSISTANT,
            content=response_text,
            language=response_language
        )
        await db.chat_messages.insert_one(ai_message.dict())
        
        return ChatResponse(
            session_id=session_id,
            response=response_text,
            language=response_language
        )
        
    except Exception as e:
        logger.error(f"Error in send_message: {str(e)}")
        raise HTTPException(status_code=500, detail="Internal server error")

@router.get("/{session_id}/messages", response_model=List[ChatMessage])
async def get_chat_history(session_id: str):
    """Get chat history for a session"""
    try:
        messages = await db.chat_messages.find(
            {"session_id": session_id}
        ).sort("timestamp", 1).to_list(1000)
        
        return [ChatMessage(**message) for message in messages]
        
    except Exception as e:
        logger.error(f"Error getting chat history: {str(e)}")
        raise HTTPException(status_code=500, detail="Internal server error")

@router.delete("/{session_id}")
async def delete_chat_session(session_id: str):
    """Delete a chat session and its messages"""
    try:
        # Delete messages
        await db.chat_messages.delete_many({"session_id": session_id})
        
        # Delete session
        result = await db.chat_sessions.delete_one({"id": session_id})
        
        if result.deleted_count == 0:
            raise HTTPException(status_code=404, detail="Session not found")
            
        return {"message": "Session deleted successfully"}
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error deleting session: {str(e)}")
        raise HTTPException(status_code=500, detail="Internal server error")

@router.get("/sessions", response_model=List[ChatSession])
async def get_chat_sessions():
    """Get all chat sessions"""
    try:
        sessions = await db.chat_sessions.find().sort("last_active", -1).to_list(100)
        return [ChatSession(**session) for session in sessions]
        
    except Exception as e:
        logger.error(f"Error getting sessions: {str(e)}")
        raise HTTPException(status_code=500, detail="Internal server error")