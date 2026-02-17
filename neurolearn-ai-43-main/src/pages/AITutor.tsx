import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Upload, Mic, FileText, Image, Bot, User, BookOpen, ExternalLink } from "lucide-react";
import { tutorConversation, ragSources } from "@/lib/mockData";

type Message = {
  role: "user" | "assistant";
  content: string;
  sources?: typeof ragSources;
};

const socraticResponses: Record<string, { content: string; sources: typeof ragSources }> = {
  eigenvalue: {
    content: "Great question! Let's think about this step by step. 🤔\n\nAn eigenvalue λ of a matrix A satisfies the equation **Av = λv**.\n\nBefore I give you the answer, let me ask you: *What happens when you multiply any vector by the identity matrix?*\n\nThink about what I means geometrically — does it change the direction or magnitude of a vector?\n\n> **Hint:** Consider the equation Iv = λv. What must λ equal for this to hold for ALL vectors v?",
    sources: ragSources,
  },
  default: {
    content: "That's an interesting topic! Let me guide you through it step by step. 🧠\n\nRather than giving you the answer directly, let's build understanding together.\n\n**First**, can you tell me what you already know about this concept?\n\n**Then**, we'll identify the key principles and work through an example together.\n\n> 💡 Remember: The goal isn't just to get the right answer — it's to understand *why* it's right.",
    sources: [ragSources[0]],
  },
};

const AITutor = () => {
  const [messages, setMessages] = useState<Message[]>(tutorConversation.map(m => ({ ...m })));
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [showSources, setShowSources] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim() || isTyping) return;
    const userMsg: Message = { role: "user", content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      const key = input.toLowerCase().includes("eigenvalue") ? "eigenvalue" : "default";
      const resp = socraticResponses[key];
      setMessages(prev => [...prev, { role: "assistant", content: resp.content, sources: resp.sources }]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-background pt-20 pb-4">
      <div className="container mx-auto px-4 h-[calc(100vh-6rem)] flex flex-col">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-4">
          <h1 className="font-display text-2xl font-bold text-foreground flex items-center gap-2">
            <Bot className="w-6 h-6 text-primary" /> AI Socratic Tutor
          </h1>
          <p className="text-sm text-muted-foreground">I guide you to discover answers, not give them directly</p>
        </motion.div>

        <div className="flex-1 flex gap-4 min-h-0">
          {/* Chat */}
          <div className="flex-1 flex flex-col glass-card overflow-hidden">
            <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin">
              <AnimatePresence>
                {messages.map((msg, i) => (
                  <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className={`flex gap-3 ${msg.role === "user" ? "justify-end" : ""}`}>
                    {msg.role === "assistant" && (
                      <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
                        <Bot className="w-4 h-4 text-primary" />
                      </div>
                    )}
                    <div className={`max-w-[80%] p-4 rounded-xl text-sm leading-relaxed ${msg.role === "user" ? "bg-primary/20 text-foreground rounded-br-none" : "bg-muted/50 text-foreground rounded-bl-none"}`}>
                      <div className="whitespace-pre-wrap">{msg.content}</div>
                      {msg.sources && msg.sources.length > 0 && (
                        <button onClick={() => setShowSources(!showSources)} className="mt-3 text-xs text-primary flex items-center gap-1 hover:underline">
                          <BookOpen className="w-3 h-3" /> {msg.sources.length} sources retrieved
                        </button>
                      )}
                    </div>
                    {msg.role === "user" && (
                      <div className="w-8 h-8 rounded-lg bg-secondary/20 flex items-center justify-center flex-shrink-0">
                        <User className="w-4 h-4 text-secondary" />
                      </div>
                    )}
                  </motion.div>
                ))}
              </AnimatePresence>

              {isTyping && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-3">
                  <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
                    <Bot className="w-4 h-4 text-primary" />
                  </div>
                  <div className="bg-muted/50 rounded-xl rounded-bl-none p-4">
                    <div className="flex gap-1.5">
                      <span className="w-2 h-2 bg-primary/60 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                      <span className="w-2 h-2 bg-primary/60 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                      <span className="w-2 h-2 bg-primary/60 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                    </div>
                  </div>
                </motion.div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 border-t border-border/50">
              <div className="flex items-center gap-2">
                <button className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors" title="Upload PDF">
                  <FileText className="w-5 h-5" />
                </button>
                <button className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors" title="Upload Image">
                  <Image className="w-5 h-5" />
                </button>
                <button className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors" title="Voice Input">
                  <Mic className="w-5 h-5" />
                </button>
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                  placeholder="Ask me anything... Try: What is the eigenvalue of an identity matrix?"
                  className="flex-1 bg-muted/30 border border-border rounded-lg px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors"
                />
                <button onClick={sendMessage} disabled={isTyping} className="p-2.5 rounded-lg text-primary-foreground disabled:opacity-50 transition-all hover:scale-105" style={{ background: "var(--gradient-primary)" }}>
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Sources Panel */}
          <AnimatePresence>
            {showSources && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="w-72 glass-card p-4 hidden lg:block overflow-y-auto">
                <h3 className="font-display font-semibold text-foreground mb-3 flex items-center gap-2 text-sm">
                  <BookOpen className="w-4 h-4 text-primary" /> Retrieved Sources (RAG)
                </h3>
                <div className="space-y-3">
                  {ragSources.map((src, i) => (
                    <div key={i} className="p-3 rounded-lg border border-border hover:border-primary/30 transition-colors">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="text-xs font-medium text-foreground">{src.title}</h4>
                        <ExternalLink className="w-3 h-3 text-muted-foreground flex-shrink-0" />
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">{src.chapter} · p.{src.page}</p>
                      <div className="mt-2 flex items-center gap-1">
                        <div className="h-1 flex-1 bg-muted rounded-full overflow-hidden">
                          <div className="h-full bg-primary rounded-full" style={{ width: `${src.relevance * 100}%` }} />
                        </div>
                        <span className="text-xs text-muted-foreground">{Math.round(src.relevance * 100)}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default AITutor;
