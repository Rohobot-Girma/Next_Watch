import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaRobot, FaTimes, FaPaperPlane } from 'react-icons/fa';
import Button from '../common/Button';
import Input from '../common/Input';

const AIAssistant = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { id: 1, text: "Hi! I'm your AI movie assistant. Ask me for recommendations based on your mood, or to explain why a movie was picked for you!", sender: 'ai' }
    ]);
    const [input, setInput] = useState('');

    const handleSend = (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        const userMsg = { id: Date.now(), text: input, sender: 'user' };
        setMessages(prev => [...prev, userMsg]);
        setInput('');

        // Mock AI response for now as there isn't a direct chat endpoint in the provided list
        // The prompt mentions "Recommend me movies based on tone..." but the endpoints are:
        // GET /recommendations/personalized/
        // POST /recommendations/track-interaction/
        // So we will simulate the chat interface but maybe trigger the personalized fetch or just give a canned response for the demo.

        setTimeout(() => {
            let responseText = "I can help with that! Check out the 'Personalized' page for movies selected just for you.";
            if (input.toLowerCase().includes('mood')) {
                responseText = "If you're in that mood, I'd suggest checking out our Trending section for the latest hits!";
            } else if (input.toLowerCase().includes('why')) {
                responseText = "I analyze your viewing history and ratings to find patterns in genres, directors, and themes you enjoy.";
            } else if (input.toLowerCase().includes('surprise')) {
                responseText = "How about 'Inception'? It's a mind-bending thriller that many users love.";
            }

            setMessages(prev => [...prev, { id: Date.now() + 1, text: responseText, sender: 'ai' }]);
        }, 1000);
    };

    return (
        <>
            {/* Floating Button */}
            <motion.button
                className="fixed bottom-6 right-6 w-14 h-14 bg-accent rounded-full shadow-2xl flex items-center justify-center text-white z-50 hover:bg-accent-hover transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsOpen(true)}
            >
                <FaRobot size={24} />
            </motion.button>

            {/* Chat Window */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.95 }}
                        className="fixed bottom-24 right-6 w-80 md:w-96 bg-secondary border border-slate-700 rounded-2xl shadow-2xl z-50 overflow-hidden flex flex-col max-h-[500px]"
                    >
                        {/* Header */}
                        <div className="bg-slate-800 p-4 flex items-center justify-between border-b border-slate-700">
                            <div className="flex items-center space-x-2">
                                <FaRobot className="text-accent" />
                                <h3 className="font-bold text-white">AI Assistant</h3>
                            </div>
                            <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-white">
                                <FaTimes />
                            </button>
                        </div>

                        {/* Messages */}
                        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-movie-black/50 h-80">
                            {messages.map((msg) => (
                                <div
                                    key={msg.id}
                                    className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                                >
                                    <div
                                        className={`max-w-[80%] p-3 rounded-2xl text-sm ${msg.sender === 'user'
                                                ? 'bg-accent text-white rounded-tr-none'
                                                : 'bg-slate-700 text-gray-200 rounded-tl-none'
                                            }`}
                                    >
                                        {msg.text}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Input */}
                        <form onSubmit={handleSend} className="p-4 bg-slate-800 border-t border-slate-700 flex gap-2">
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder="Ask for a recommendation..."
                                className="flex-1 bg-slate-900 border border-slate-600 rounded-full px-4 py-2 text-sm text-white focus:outline-none focus:border-accent"
                            />
                            <button
                                type="submit"
                                className="w-9 h-9 bg-accent rounded-full flex items-center justify-center text-white hover:bg-accent-hover transition-colors"
                            >
                                <FaPaperPlane size={14} />
                            </button>
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default AIAssistant;
