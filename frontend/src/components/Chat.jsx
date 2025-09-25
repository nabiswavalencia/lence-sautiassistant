import React, { useState, useRef, useEffect } from 'react';
import { Send, Mic, MicOff, Languages, User, Bot, Volume2 } from 'lucide-react';
import { languages, commonPhrases } from '../mock/data';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Chat = () => {
  const [messages, setMessages] = useState([]);
  const [currentMessage, setCurrentMessage] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('sw');
  const [isListening, setIsListening] = useState(false);
  const [sessionId, setSessionId] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString('sw-KE', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleSendMessage = async () => {
    if (!currentMessage.trim() || isLoading) return;

    const userMessage = {
      id: Date.now().toString(),
      message: currentMessage,
      response: '',
      language: selectedLanguage,
      timestamp: new Date(),
      isLoading: true
    };

    setMessages(prev => [...prev, userMessage]);
    const messageToSend = currentMessage;
    setCurrentMessage('');
    setIsLoading(true);

    try {
      const response = await axios.post(`${API}/chat/`, {
        message: messageToSend,
        language: selectedLanguage,
        session_id: sessionId
      });

      const { session_id, response: aiResponse, language: responseLanguage } = response.data;
      
      if (!sessionId) {
        setSessionId(session_id);
      }

      // Update the message with the response
      setMessages(prev => 
        prev.map(msg => 
          msg.id === userMessage.id 
            ? { ...msg, response: aiResponse, language: responseLanguage, isLoading: false }
            : msg
        )
      );

    } catch (error) {
      console.error('Error sending message:', error);
      const errorResponse = selectedLanguage === 'sw' 
        ? 'Samahani, nimepata shida. Tafadhali jaribu tena.'
        : selectedLanguage === 'en'
        ? 'Sorry, I encountered an error. Please try again.'
        : selectedLanguage === 'ki'
        ? 'Ũraguoya, nĩndĩ na mathina. Geria rĩngĩ.'
        : 'Kihonyo, an kod chandruok. Geria kendo.';

      setMessages(prev => 
        prev.map(msg => 
          msg.id === userMessage.id 
            ? { ...msg, response: errorResponse, isLoading: false }
            : msg
        )
      );
    }

    setIsLoading(false);
  };

  const handleLanguageChange = (langCode) => {
    setSelectedLanguage(langCode);
  };

  const speakText = (text) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = selectedLanguage === 'sw' ? 'sw-KE' : 
                       selectedLanguage === 'en' ? 'en-US' : 'sw-KE';
      speechSynthesis.speak(utterance);
    }
  };

  const startListening = () => {
    setIsListening(true);
    
    if ('webkitSpeechRecognition' in window) {
      const recognition = new window.webkitSpeechRecognition();
      recognition.lang = selectedLanguage === 'sw' ? 'sw-KE' : 
                        selectedLanguage === 'en' ? 'en-US' : 
                        selectedLanguage === 'ki' ? 'sw-KE' : 'sw-KE';
      recognition.continuous = false;
      recognition.interimResults = false;

      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setCurrentMessage(transcript);
        setIsListening(false);
      };

      recognition.onerror = () => {
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognition.start();
    } else {
      // Fallback for browsers without speech recognition
      setTimeout(() => {
        setCurrentMessage('Nataka kujua kuhusu huduma za benki');
        setIsListening(false);
      }, 2000);
    }
  };

  return (
    <div className="pt-16 h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      <div className="max-w-4xl mx-auto h-full flex flex-col">
        {/* Header */}
        <div className="bg-white shadow-md p-4 border-b">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center">
                <Bot className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Sauti Assistant</h1>
                <p className="text-sm text-gray-500">
                  {sessionId ? 'Mzungumzo unaendelea...' : 'Msaidizi wako wa lugha mbalimbali'}
                </p>
              </div>
            </div>
            
            {/* Language Selector */}
            <div className="flex items-center space-x-2">
              <Languages className="w-5 h-5 text-gray-500" />
              <select 
                value={selectedLanguage} 
                onChange={(e) => handleLanguageChange(e.target.value)}
                className="bg-gray-100 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                {languages.map(lang => (
                  <option key={lang.code} value={lang.code}>
                    {lang.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.length === 0 && (
            <div className="text-center py-12">
              <Bot className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">
                Karibu Sauti Assistant!
              </h3>
              <p className="text-gray-500">
                {selectedLanguage === 'sw' ? 'Anza mazungumzo kwa kuandika ujumbe wako' :
                 selectedLanguage === 'en' ? 'Start the conversation by typing your message' :
                 selectedLanguage === 'ki' ? 'Ambĩrĩria mũario na kwandika ndũmĩrĩri yaku' :
                 'Chakre weche gi ndiko ote wach mari'}
              </p>
            </div>
          )}

          {messages.map((chat) => (
            <div key={chat.id} className="space-y-3">
              {/* User Message */}
              <div className="flex items-start justify-end space-x-2">
                <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white p-3 rounded-2xl rounded-br-md max-w-xs lg:max-w-md">
                  <p className="text-sm">{chat.message}</p>
                  <p className="text-xs opacity-75 mt-1">{formatTime(chat.timestamp)}</p>
                </div>
                <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center">
                  <User className="w-4 h-4 text-white" />
                </div>
              </div>

              {/* Bot Response */}
              <div className="flex items-start space-x-2">
                <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-teal-500 rounded-full flex items-center justify-center">
                  <Bot className="w-4 h-4 text-white" />
                </div>
                <div className="bg-white border border-gray-200 p-3 rounded-2xl rounded-bl-md max-w-xs lg:max-w-md shadow-sm">
                  {chat.isLoading ? (
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                    </div>
                  ) : (
                    <>
                      <p className="text-sm text-gray-800">{chat.response}</p>
                      <div className="flex items-center justify-between mt-2">
                        <p className="text-xs text-gray-500">{formatTime(chat.timestamp)}</p>
                        {chat.response && (
                          <button 
                            onClick={() => speakText(chat.response)}
                            className="p-1 hover:bg-gray-100 rounded transition-colors"
                          >
                            <Volume2 className="w-3 h-3 text-gray-400" />
                          </button>
                        )}
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Phrases */}
        <div className="px-4 py-2 bg-white border-t">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setCurrentMessage(commonPhrases.greeting[selectedLanguage])}
              className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full hover:bg-gray-200 transition-colors"
              disabled={isLoading}
            >
              {commonPhrases.greeting[selectedLanguage]}
            </button>
            <button
              onClick={() => setCurrentMessage(selectedLanguage === 'sw' ? 'Nataka msaada wa benki' : 'I need banking help')}
              className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full hover:bg-gray-200 transition-colors"
              disabled={isLoading}
            >
              {selectedLanguage === 'sw' ? 'Msaada wa benki' : 'Banking help'}
            </button>
          </div>
        </div>

        {/* Input Area */}
        <div className="p-4 bg-white border-t">
          <div className="flex items-center space-x-3">
            <button
              onClick={startListening}
              disabled={isListening || isLoading}
              className={`p-3 rounded-full transition-colors ${
                isListening 
                  ? 'bg-red-500 text-white animate-pulse' 
                  : isLoading
                  ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
            </button>
            
            <div className="flex-1">
              <input
                type="text"
                value={currentMessage}
                onChange={(e) => setCurrentMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder={selectedLanguage === 'sw' ? 'Andika ujumbe wako...' : 'Type your message...'}
                className="w-full px-4 py-3 bg-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:bg-white border border-gray-200"
                disabled={isLoading}
              />
            </div>
            
            <button
              onClick={handleSendMessage}
              disabled={!currentMessage.trim() || isLoading}
              className={`p-3 rounded-full transition-all ${
                !currentMessage.trim() || isLoading
                  ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  : 'bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:shadow-lg'
              }`}
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chat;