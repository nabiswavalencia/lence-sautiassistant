import os
import asyncio
from typing import Optional, Tuple
from dotenv import load_dotenv
from models.chat import LanguageCode
import logging

# Load environment variables
load_dotenv()

# OpenAI SDK
from openai import OpenAI

# Google Gemini SDK
import google.generativeai as genai

logger = logging.getLogger(__name__)

class GeminiService:
    def __init__(self):
        # Load API keys from environment variables
        self.openai_key = os.getenv('OPENAI_API_KEY')
        self.gemini_key = os.getenv('GEMINI_API_KEY')
        
        # Initialize OpenAI client if key available
        self.openai_client = None
        if self.openai_key:
            self.openai_client = OpenAI(api_key=self.openai_key)
        
        # Configure Gemini if key available
        if self.gemini_key:
            genai.configure(api_key=self.gemini_key)
        
        # Ensure at least one service is available
        if not self.openai_key and not self.gemini_key:
            raise ValueError("Either OPENAI_API_KEY or GEMINI_API_KEY must be set in environment variables")
    
    def _get_system_message(self, language: Optional[LanguageCode] = None) -> str:
        """Return system message with tailored prompts for key languages and a universal fallback."""
        
        # Universal fallback for any language
        universal_message = """You are Sauti Assistant, a digital companion helping elderly citizens with 
        banking, healthcare, and government services. Always respond in the same language the user is speaking. 
        Be patient, polite, and explain things in a simple, easy-to-understand way. If unsure, direct the user to 
        where they may find help."""

        # Tailored overrides for Kenyan languages
        system_messages = {
            LanguageCode.SWAHILI: """Wewe ni msaidizi wa kielektroniki wa huduma muhimu kwa wazee wa Kenya. 
            Unasaidia katika masuala ya benki, afya, na serikali. Jibu kwa Kiswahili tu na uwe mwema, uvumilivu na wa kuelewa. 
            Toa maelezo ya kina na rahisi kuelewa. Kama hujui kitu, sema ukweli na ueleze wapi wanaweza kupata msaada.""",
            
            LanguageCode.ENGLISH: """You are a digital assistant for essential services for elderly Kenyan citizens. 
            You help with banking, healthcare, and government services. Respond only in English and be kind, patient, and understanding. 
            Provide detailed and easy-to-understand explanations. If you don't know something, be honest and suggest where they can get help.""",
            
            LanguageCode.KIKUYU: """Wee nĩwe mũteithia wa kĩhoro kĩa huduma cia bata kũrĩ athuuri a Kenya. 
            Nĩũteithaga maũndũ ma benki, ũgima, na thirikari. Cokia na Gĩkũyũ tu na ũkorwo ũrĩ mwega, ũkĩrirĩria na ũtaũku. 
            He ũhoro wa gũtaũka na wa ũhũthũ. Akorwo ũtooĩ ũndũ, aria ma na ũonanie ha mangĩhota gũteithio.""",
            
            LanguageCode.LUO: """In e jatich konyo mar tije mabeyo ne jodongo mag Kenya. 
            Ikonyo gi weche mag banki, kod weche mag serikali. Dwok gi Luo kende kendo bed gi chuny maber, hoyo kendo winj. 
            Mi ngʼeyo maler kendo mayot winjo. Ka ok ingʼeyo gimoro, wach adieri kendo nyis kuma ginyalo yudo konyo."""
        }

        # Return specific message if available, else universal fallback
        return system_messages.get(language, universal_message)
    
    def _map_lang_to_enum(self, lang_code_or_name: str) -> LanguageCode:
        """
        Map a detected language code/name to your LanguageCode enum for compatibility.
        Defaults to Swahili when not in the known set (we still use universal prompt).
        """
        if not lang_code_or_name:
            return LanguageCode.SWAHILI

        val = lang_code_or_name.strip().lower()

        # ISO codes and common names
        if val in ("sw", "swa", "kiswahili", "swahili"):
            return LanguageCode.SWAHILI
        if val in ("en", "eng", "english"):
            return LanguageCode.ENGLISH
        if val in ("kikuyu", "gikuyu", "ki", "kik"):
            return LanguageCode.KIKUYU
        if val in ("luo", "dholuo"):
            return LanguageCode.LUO

        # Default to Swahili for unknowns to keep type compatibility
        return LanguageCode.SWAHILI

    def _keyword_detect_language(self, message: str) -> Optional[LanguageCode]:
        """Fast heuristic detection for Kenyan priority languages; returns None if uncertain."""
        message_lower = message.lower()
        
        # Kikuyu
        kikuyu_words = ['nĩ', 'wa', 'wĩ', 'gũ', 'ũ', 'kũ', 'rĩ', 'ndĩ', 'ngatho', 'ngwenda']
        if any(word in message_lower for word in kikuyu_words):
            return LanguageCode.KIKUYU
        
        # Luo
        luo_words = ['an', 'gi', 'ne', 'mar', 'to', 'kod', 'kendo', 'nyaka', 'dwar', 'konyo']
        if any(word in message_lower for word in luo_words):
            return LanguageCode.LUO
        
        # English
        english_words = [' the ', ' and ', ' is ', ' help', ' need', ' want', ' how ', ' what ', ' where ', ' when ']
        if any(word in f" {message_lower} " for word in english_words):
            return LanguageCode.ENGLISH
        
        # Swahili indicators (basic)
        swahili_words = [' msaada', ' benki', ' afya', ' serikali', ' tafadhali', ' jinsi', ' namba', ' nitataka', ' nataka ']
        if any(word in message_lower for word in swahili_words):
            return LanguageCode.SWAHILI

        return None

    def _llm_detect_language(self, text: str) -> Optional[str]:
        """
        Use LLM to detect the language of the text.
        Returns a short code or name (e.g., 'sw', 'en', 'Kikuyu', 'Luo', 'French').
        """
        instruction = (
            "Detect the language of the following user message. "
            "Return ONLY the ISO 639-1 code if it exists (e.g., 'sw', 'en'), "
            "or the common language name if no ISO-639-1 code exists (e.g., 'Kikuyu', 'Luo'). "
            "Do not include any extra words."
        )

        # Try OpenAI first
        if self.openai_client:
            try:
                resp = self.openai_client.chat.completions.create(
                    model="gpt-4o-mini",
                    messages=[
                        {"role": "system", "content": instruction},
                        {"role": "user", "content": text},
                    ],
                    temperature=0.0,
                    max_tokens=10,
                )
                detected = resp.choices[0].message.content.strip()
                if detected:
                    return detected
            except Exception as e:
                logger.warning(f"LLM language detection (OpenAI) failed: {e}")

        # Fallback to Gemini
        if self.gemini_key:
            try:
                model = genai.GenerativeModel(
                    "gemini-1.5-flash",
                    system_instruction=instruction
                )
                resp = model.generate_content(text)
                detected = (resp.text or "").strip()
                if detected:
                    return detected
            except Exception as e:
                logger.warning(f"LLM language detection (Gemini) failed: {e}")

        return None

    def _detect_language(self, message: str) -> Tuple[LanguageCode, str]:
        """
        Determine the language. Returns:
          - LanguageCode (for compatibility)
          - detected_label (the raw code/name from LLM, for logging/analytics)
        """
        # 1) Fast heuristic check first
        quick = self._keyword_detect_language(message)
        if quick:
            return quick, quick.name

        # 2) LLM-based detection
        detected = self._llm_detect_language(message)
        if detected:
            enum_val = self._map_lang_to_enum(detected)
            return enum_val, detected

        # 3) Fallback default
        return LanguageCode.SWAHILI, "sw"

    def _try_openai_chat(self, message: str, system_message: str, history: list[dict] = None) -> Optional[str]:
        """Try OpenAI API for response"""
        if not self.openai_client:
            return None
        
        try:
            messages = [
                {"role": "system", "content": system_message},
                {"role": "user", "content": message}
            ]
            if history:
                messages.extend(history)
            messages.append({"role": "user", "content": message})
            response = self.openai_client.chat.completions.create(
                model="gpt-4o-mini",
                messages=messages,
                temperature=0.7,
                max_tokens=500
            )
            return response.choices[0].message.content
        except Exception as e:
            logger.warning(f"OpenAI failed: {str(e)}")
            return None
    
    def _try_gemini_chat(self, message: str, system_message: str, history: list[dict] = None) -> Optional[str]:
        """Try Google Gemini API for response"""
        if not self.gemini_key:
            return None
        messages = [{"role": "system", "content": system_message}]

        # Add conversation history
        if history:  
            messages.extend(history)  
          
        # Add current message  
        messages.append({"role": "user", "content": message})
        try:
            model = genai.GenerativeModel(
                "gemini-1.5-flash",
                system_instruction=system_message
            )
            response = model.generate_content(message)
            return response.text
        except Exception as e:
            logger.warning(f"Gemini failed: {str(e)}")
            return None
    
    async def get_chat_response(self, message: str, session_id: str, language: Optional[LanguageCode] = None, history: list[dict] = None) -> tuple[str, LanguageCode]:
       
        try:
            # Detect language if not provided
            detected_label = None
            if not language:
                language, detected_label = self._detect_language(message)
                logger.info(f"[Detect] session={session_id} language_enum={language} detected_label={detected_label}")
            else:
                detected_label = language.name

            # Build the appropriate system message
            system_message = self._get_system_message(language)
            
            # Try OpenAI first
            response = self._try_openai_chat(message, system_message)
            if response:
                logger.info(f"[OpenAI] Response for session {session_id}")
                return response, language
            
            # Fallback to Gemini
            response = self._try_gemini_chat(message, system_message)
            if response:
                logger.info(f"[Gemini] Response for session {session_id}")
                return response, language
            
            raise Exception("Both OpenAI and Gemini failed")
        
        except Exception as e:
            logger.error(f"Error in chat flow: {str(e)}")
            
            # Fallback generic responses
            fallback_responses = {
                LanguageCode.SWAHILI: "Samahani, nimepata shida kidogo. Tafadhali jaribu tena au niulize swali lingine.",
                LanguageCode.ENGLISH: "I'm sorry, I encountered a technical issue. Please try again or ask me something else.",
                LanguageCode.KIKUYU: "Ũraguoya, nĩndĩ na mathina ma mũkara. Tafadhali geria rĩngĩ kana ũnjũrie ũndũ ũngĩ.",
                LanguageCode.LUO: "Kihonyo, an kod chandruok matin. Tim kihaye kendo kata penja gimoro machielo."
            }
            
            # If we somehow don't have a language, default to Swahili
            safe_language = language or LanguageCode.SWAHILI
            return fallback_responses.get(safe_language, fallback_responses[LanguageCode.SWAHILI]), safe_language