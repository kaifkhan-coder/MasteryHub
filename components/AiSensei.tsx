import React, { useState, useRef, useEffect } from 'react';
import { Send, Image as ImageIcon, Loader2, User, Bot, Sparkles } from 'lucide-react';
import { ChatMessage } from '../types';
import { chatWithSensei, generateMoveImage } from '../services/geminiService';

interface AiSenseiProps {
  sportName: string;
}

const AiSensei: React.FC<AiSenseiProps> = ({ sportName }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { 
      id: 'welcome', 
      role: 'model', 
      text: `Greetings! I am Sensei AI. I can teach you about ${sportName}. Ask me about techniques, history, or training drills. I can also visualize moves for you!` 
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: input
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      // Prepare history for API
      const history = messages.map(m => ({ role: m.role, text: m.text }));
      
      const responseText = await chatWithSensei(`[Context: ${sportName}] ${userMsg.text}`, history);
      
      const botMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: responseText
      };
      setMessages(prev => [...prev, botMsg]);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGenerateImage = async () => {
     if (!input.trim() || isLoading) return;

     const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: `Visualize this move: ${input}`
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
        // First acknowledge
        const thinkingMsg: ChatMessage = {
            id: 'thinking',
            role: 'model',
            text: 'Concentrating my energy to visualize this technique...',
            isThinking: true
        };
        setMessages(prev => [...prev, thinkingMsg]);

        // Generate Image
        const imageBase64 = await generateMoveImage(`${sportName} move: ${userMsg.text}`);
        
        // Remove thinking message
        setMessages(prev => prev.filter(m => m.id !== 'thinking'));

        if (imageBase64) {
            const imageMsg: ChatMessage = {
                id: (Date.now() + 2).toString(),
                role: 'model',
                text: `Here is a visualization of "${userMsg.text}" in ${sportName}.`,
                imageUrl: imageBase64
            };
            setMessages(prev => [...prev, imageMsg]);
        } else {
             const errorMsg: ChatMessage = {
                id: (Date.now() + 2).toString(),
                role: 'model',
                text: `I apologize. My inner eye is clouded. I could not generate the image at this moment.`
            };
            setMessages(prev => [...prev, errorMsg]);
        }

    } catch (e) {
        setMessages(prev => prev.filter(m => m.id !== 'thinking'));
        console.error(e);
    } finally {
        setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-[600px] bg-white rounded-xl shadow-xl border border-slate-200 overflow-hidden">
      <div className="bg-slate-900 p-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-yellow-400" />
            <h3 className="text-white font-bold">AI Sensei Coach</h3>
        </div>
        <span className="text-xs text-slate-400 bg-slate-800 px-2 py-1 rounded">Powered by Gemini</span>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50" ref={scrollRef}>
        {messages.map((msg) => (
          <div 
            key={msg.id} 
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`flex max-w-[80%] gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${msg.role === 'user' ? 'bg-blue-600' : 'bg-slate-800'}`}>
                {msg.role === 'user' ? <User className="w-5 h-5 text-white" /> : <Bot className="w-5 h-5 text-white" />}
              </div>
              
              <div className={`p-3 rounded-2xl ${
                msg.role === 'user' 
                  ? 'bg-blue-600 text-white rounded-tr-none' 
                  : 'bg-white border border-slate-200 text-slate-800 rounded-tl-none shadow-sm'
              }`}>
                {msg.isThinking ? (
                    <div className="flex items-center gap-2 text-slate-500 text-sm italic">
                        <Loader2 className="w-4 h-4 animate-spin" />
                        {msg.text}
                    </div>
                ) : (
                    <>
                        <p className="whitespace-pre-wrap text-sm leading-relaxed">{msg.text}</p>
                        {msg.imageUrl && (
                            <div className="mt-3 rounded-lg overflow-hidden border border-slate-200">
                                <img src={msg.imageUrl} alt="Generated move" className="w-full h-auto" />
                            </div>
                        )}
                    </>
                )}
              </div>
            </div>
          </div>
        ))}
        {isLoading && !messages.some(m => m.isThinking) && (
             <div className="flex justify-start">
                 <div className="flex gap-3 max-w-[80%]">
                     <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center flex-shrink-0">
                         <Bot className="w-5 h-5 text-white" />
                     </div>
                     <div className="bg-white border border-slate-200 p-3 rounded-2xl rounded-tl-none shadow-sm flex items-center">
                        <span className="flex gap-1">
                            <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{animationDelay: '0ms'}}></span>
                            <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{animationDelay: '150ms'}}></span>
                            <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{animationDelay: '300ms'}}></span>
                        </span>
                     </div>
                 </div>
             </div>
        )}
      </div>

      <div className="p-4 bg-white border-t border-slate-200">
        <div className="flex flex-col gap-2">
            <div className="relative flex items-center gap-2">
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder={`Ask about ${sportName} moves...`}
                    className="flex-1 bg-slate-100 text-slate-900 placeholder-slate-500 border-0 rounded-full px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                    disabled={isLoading}
                />
                <button
                    onClick={handleGenerateImage}
                    disabled={isLoading || !input.trim()}
                    className="p-3 bg-purple-100 hover:bg-purple-200 text-purple-700 rounded-full transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    title="Generate Image of this move"
                >
                    <ImageIcon className="w-5 h-5" />
                </button>
                <button
                    onClick={handleSend}
                    disabled={isLoading || !input.trim()}
                    className="p-3 bg-blue-600 hover:bg-blue-700 text-white rounded-full transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg"
                    title="Send Message"
                >
                    {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
                </button>
            </div>
            <p className="text-[10px] text-center text-slate-400">
                AI can make mistakes. Practice moves safely with supervision.
            </p>
        </div>
      </div>
    </div>
  );
};

export default AiSensei;