import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Send, Bot, Sparkles, User, RefreshCw, MessageSquare } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { cn } from "../lib/utils";

interface Message {
    role: "user" | "model";
    parts: { text: string }[];
}

export default function AiChat() {
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim() || isLoading) return;

        const userMsg: Message = { role: "user", parts: [{ text: input }] };
        setMessages((prev) => [...prev, userMsg]);
        setInput("");
        setIsLoading(true);

        try {
            const history = messages.slice(-6); // Keep last 6 messages for context
            const response = await fetch("/api/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ message: input, history }),
            });

            if (!response.ok) throw new Error("Failed to get response");
            const data = await response.json();

            const botMsg: Message = { role: "model", parts: [{ text: data.message }] };
            setMessages((prev) => [...prev, botMsg]);
        } catch (error) {
            console.error("Chat Error:", error);
            const errMsg: Message = { role: "model", parts: [{ text: "Sorry, I encountered an error. Please try again." }] };
            setMessages((prev) => [...prev, errMsg]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex h-[calc(100vh-200px)] flex-col rounded-[40px] bg-white shadow-2xl border border-gray-100 overflow-hidden">
            {/* Header */}
            <div className="bg-secondary p-6 text-white flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center shadow-lg shadow-primary/20 rotate-3">
                        <Bot className="h-6 w-6 text-white -rotate-3" />
                    </div>
                    <div>
                        <h3 className="font-black text-xl tracking-tight leading-none uppercase italic">AfriBot</h3>
                        <p className="text-[10px] text-white/60 font-bold tracking-widest mt-1 uppercase">AI Continental Guide</p>
                    </div>
                </div>
                <button 
                    onClick={() => setMessages([])}
                    className="p-2 hover:bg-white/10 rounded-xl transition-colors"
                    title="Clear Chat"
                >
                    <RefreshCw className="h-5 w-5 opacity-60" />
                </button>
            </div>

            {/* Messages Area */}
            <div 
                ref={scrollRef}
                className="flex-1 overflow-y-auto p-8 space-y-8 no-scrollbar scroll-smooth"
            >
                {messages.length === 0 && (
                    <div className="flex h-full flex-col items-center justify-center text-center max-w-sm mx-auto">
                        <div className="w-20 h-20 bg-bg-sidebar rounded-[28px] flex items-center justify-center mb-6">
                            <Sparkles className="h-10 w-10 text-accent" />
                        </div>
                        <h4 className="font-black text-2xl text-navy uppercase tracking-tighter mb-2">Knowledge is Wealth</h4>
                        <p className="text-gray-500 font-medium leading-relaxed">
                            Ask me anything about Africa's history, empires, geography, or current events.
                        </p>
                    </div>
                )}

                <AnimatePresence initial={false}>
                    {messages.map((msg, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 10, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            className={cn(
                                "flex items-start gap-4 max-w-[85%]",
                                msg.role === "user" ? "ml-auto flex-row-reverse" : "mr-auto"
                            )}
                        >
                            <div className={cn(
                                "h-10 w-10 rounded-xl shrink-0 flex items-center justify-center shadow-sm border",
                                msg.role === "user" ? "bg-white border-gray-100" : "bg-primary border-primary shadow-primary/10"
                            )}>
                                {msg.role === "user" ? <User className="h-5 w-5 text-gray-400" /> : <Bot className="h-5 w-5 text-white" />}
                            </div>
                            <div className={cn(
                                "rounded-[24px] px-6 py-4 shadow-sm",
                                msg.role === "user" 
                                    ? "bg-bg-sidebar text-navy rounded-tr-none" 
                                    : "bg-white border border-gray-100 text-navy rounded-tl-none font-serif"
                            )}>
                                <div className="prose prose-sm prose-stone">
                                    <ReactMarkdown>{msg.parts[0].text}</ReactMarkdown>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>

                {isLoading && (
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex items-start gap-4"
                    >
                        <div className="h-10 w-10 rounded-xl bg-primary flex items-center justify-center animate-pulse">
                            <Bot className="h-5 w-5 text-white" />
                        </div>
                        <div className="flex gap-1 items-center bg-gray-50 px-4 py-3 rounded-full border border-gray-100">
                            {[0, 1, 2].map((i) => (
                                <div 
                                    key={i} 
                                    className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce" 
                                    style={{ animationDelay: `${i * 0.15}s` }} 
                                />
                            ))}
                        </div>
                    </motion.div>
                )}
            </div>

            {/* Input Area */}
            <div className="p-8 bg-gray-50/50 border-t border-gray-100">
                <form onSubmit={handleSubmit} className="flex gap-4 relative">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Type your question about the Mother Continent..."
                        className="flex-1 bg-white border-2 border-transparent focus:border-primary/20 focus:ring-4 focus:ring-primary/5 rounded-[20px] px-6 py-4 outline-none font-medium shadow-xl shadow-navy/5 transition-all"
                    />
                    <button
                        type="submit"
                        disabled={isLoading || !input.trim()}
                        className="bg-primary text-white p-4 rounded-[20px] shadow-lg shadow-primary/20 hover:bg-coral hover:-translate-y-1 active:translate-y-0 transition-all disabled:opacity-50 disabled:hover:translate-y-0"
                    >
                        <Send className="h-6 w-6" />
                    </button>
                </form>
            </div>
        </div>
    );
}
