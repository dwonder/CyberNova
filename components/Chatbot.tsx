import React, { useState, useEffect, useRef } from 'react';
import { ChatMessage } from '../types';
import { CyberNovaLogo, ChatBubbleOvalLeftEllipsisIcon } from '../constants';

const TypingIndicator = () => (
    <div className="flex justify-start">
        <div className="max-w-[80%] p-3 rounded-lg bg-slate-800 text-gray-300 flex items-center space-x-1.5">
            <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-75"></span>
            <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-150"></span>
            <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-300"></span>
        </div>
    </div>
);


const Chatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
        // Reset and initialize chat when opened
        setMessages([
          {
            id: 1,
            sender: 'bot',
            content: <InitialMessage onOptionSelect={handleOptionSelect} />,
          },
        ]);
    }
  }, [isOpen]);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleOptionSelect = (option: string, title: string) => {
    const userMessage: ChatMessage = {
      id: Date.now(),
      sender: 'user',
      content: <p>{title}</p>,
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsTyping(true);

    setTimeout(() => {
      let responseText = '';
      let href = '#services';
      switch (option) {
        case 'procurement':
          responseText = "A wise choice. Intelligent procurement is the backbone of a resilient enterprise. I've located our resources on building digital supply chain ecosystems for you.";
          href = '#services';
          break;
        case 'marketing':
          responseText = "Affirmative. Leveraging AI in marketing is critical for growth. I'll direct you to our information on building predictive, personalized marketing engines.";
          href = '#work';
          break;
        case 'cybersecurity':
          responseText = "Understood. A proactive security posture is non-negotiable in today's threat landscape. Here is the data on our Zero Trust and XDR frameworks.";
          href = '#about';
          break;
        default:
          responseText = "I can help you navigate our solutions for Procurement, Marketing, or Cybersecurity.";
      }
      
      const botResponse: ChatMessage = {
        id: Date.now() + 1,
        sender: 'bot',
        content: (
          <div>
            <p>{responseText}</p>
            <a href={href} onClick={() => setIsOpen(false)} className="text-green-400 hover:underline font-semibold mt-3 inline-block">
                View Solution Details &rarr;
            </a>
            <button onClick={resetChat} className="text-xs text-gray-500 hover:text-white mt-4 w-full text-left transition-colors">
                Ask about another solution
            </button>
          </div>
        ),
      };
      setIsTyping(false);
      setMessages((prev) => [...prev, botResponse]);
    }, 1200);
  };

    const resetChat = () => {
        setMessages([
          {
            id: 1,
            sender: 'bot',
            content: <InitialMessage onOptionSelect={handleOptionSelect} />,
          },
        ]);
    }

  return (
    <>
        <style>{`
            @keyframes pulse-fab {
                0%, 100% {
                    box-shadow: 0 0 0 0 rgba(132, 204, 22, 0.7);
                }
                70% {
                    box-shadow: 0 0 0 12px rgba(132, 204, 22, 0);
                }
            }
            .animate-pulse-fab {
                animation: pulse-fab 2s infinite;
            }
            .animate-bounce {
                animation: bounce 1s infinite;
            }
            @keyframes bounce {
                0%, 100% {
                    transform: translateY(0);
                }
                50% {
                    transform: translateY(-6px);
                }
            }
            .delay-75 { animation-delay: 75ms; }
            .delay-150 { animation-delay: 150ms; }
            .delay-300 { animation-delay: 300ms; }
        `}</style>
      <div className="fixed bottom-6 right-6 z-50">
        {/* Chat Window */}
        <div
          className={`w-80 sm:w-96 h-[30rem] bg-slate-900/80 backdrop-blur-lg rounded-xl shadow-2xl flex flex-col transition-all duration-300 ease-in-out ${
            isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'
          }`}
        >
          <div className="flex-shrink-0 p-4 border-b border-slate-700 flex justify-between items-center">
             <CyberNovaLogo className="scale-75 -ml-3" />
            <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-white text-2xl leading-none">&times;</button>
          </div>
          <div className="flex-grow p-4 space-y-4 overflow-y-auto">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[85%] p-3 rounded-lg text-sm sm:text-base ${
                    msg.sender === 'user'
                      ? 'bg-green-600 text-white'
                      : 'bg-slate-800 text-gray-300'
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            ))}
            {isTyping && <TypingIndicator />}
             <div ref={messagesEndRef} />
          </div>
        </div>
        {/* FAB */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="mt-4 ml-auto flex items-center justify-center w-16 h-16 bg-green-600 text-white rounded-full shadow-lg hover:bg-green-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-950 focus:ring-green-500 transition-transform duration-200 hover:scale-110 animate-pulse-fab"
          aria-label="Open chat"
        >
          <ChatBubbleOvalLeftEllipsisIcon />
        </button>
      </div>
    </>
  );
};

const InitialMessage = ({ onOptionSelect }: { onOptionSelect: (option: string, title: string) => void }) => {
    const options = [
        { key: 'procurement', title: 'Optimize Supply Chain & Procurement' },
        { key: 'marketing', title: 'Amplify Product Marketing with AI' },
        { key: 'cybersecurity', title: 'Reinforce Enterprise Cybersecurity' },
    ];
    return (
        <div>
            <p className="font-semibold mb-2">Welcome to CyberNova.</p>
            <p className="text-sm mb-4">I'm your solutions navigator. Which business challenge can I help you solve today?</p>
            <div className="space-y-2">
                {options.map(opt => (
                     <button
                        key={opt.key}
                        onClick={() => onOptionSelect(opt.key, opt.title)}
                        className="w-full text-left bg-slate-700/50 hover:bg-slate-700 p-2.5 rounded-md transition-colors text-sm font-medium"
                     >
                        {opt.title}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default Chatbot;