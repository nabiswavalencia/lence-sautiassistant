from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime
import uuid
from enum import Enum

class LanguageCode(str, Enum):
    SWAHILI = "sw"
    ENGLISH = "en"
    KIKUYU = "ki"
    LUO = "luo"

class MessageType(str, Enum):
    USER = "user"
    ASSISTANT = "assistant"

class ChatMessage(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    session_id: str
    message_type: MessageType
    content: str
    language: LanguageCode
    timestamp: datetime = Field(default_factory=datetime.utcnow)
    
    class Config:
        use_enum_values = True

class ChatSession(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_id: Optional[str] = None
    primary_language: LanguageCode = LanguageCode.SWAHILI
    created_at: datetime = Field(default_factory=datetime.utcnow)
    last_active: datetime = Field(default_factory=datetime.utcnow)
    
    class Config:
        use_enum_values = True

class ChatRequest(BaseModel):
    message: str
    language: LanguageCode = LanguageCode.SWAHILI
    session_id: Optional[str] = None

class ChatResponse(BaseModel):
    session_id: str
    response: str
    language: LanguageCode
    timestamp: datetime = Field(default_factory=datetime.utcnow)
    
    class Config:
        use_enum_values = True