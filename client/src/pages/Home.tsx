import { useEffect, useRef, useState } from "react";
import { Layout } from "@/components/Layout";
import { useChatStream } from "@/hooks/use-chat-stream";
import { useConversations, useCreateConversation, useConversationMessages } from "@/hooks/use-conversations";
import { useProfile } from "@/hooks/use-profile";
import { OrbitAvatar } from "@/components/OrbitAvatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send, Sparkles, Loader2, Info } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { format } from "date-fns";
import { useAuth } from "@/hooks/use-auth";

export default function Home() {
  const { user } = useAuth();
  const { data: profile } = useProfile();
  const { data: conversations, isLoading: loadingConvos } = useConversations();
  const createConversation = useCreateConversation();
  const [input, setInput] = useState("");
  
  // Simple logic: grab the first conversation or create one if none exist
  // In a real app, you'd have a sidebar to select conversation
  const activeConversationId = conversations?.[0]?.id;

  const { messages: streamMessages, sendMessage, isStreaming } = useChatStream(activeConversationId || 0);
  const { data: conversationData } = useConversationMessages(activeConversationId || 0);

  // Merge history and stream. If streaming, use streamMessages which includes optimistic updates
  const historyMessages = conversationData?.messages || [];
  const displayMessages = streamMessages.length > 0 
    ? streamMessages 
    : historyMessages.map((m: any) => ({ role: m.role, content: m.content }));

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (conversations && conversations.length === 0 && !loadingConvos) {
      createConversation.mutate("General Chat");
    }
  }, [conversations, loadingConvos]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [displayMessages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || !activeConversationId) return;
    sendMessage(input);
    setInput("");
  };

  return (
    <Layout>
      <div className="flex h-[calc(100vh-8rem)] gap-6">
        {/* Chat Area */}
        <div className="flex-1 flex flex-col bg-white rounded-2xl shadow-sm border border-border overflow-hidden">
          {/* Header */}
          <div className="p-4 border-b border-border flex justify-between items-center bg-white/50 backdrop-blur-sm sticky top-0 z-10">
            <div className="flex items-center gap-3">
              <OrbitAvatar size="sm" isThinking={isStreaming} />
              <div>
                <h2 className="font-semibold text-sm">Orbit AI</h2>
                <p className="text-xs text-muted-foreground flex items-center gap-1">
                  <span className={`w-1.5 h-1.5 rounded-full ${isStreaming ? 'bg-orange-500 animate-pulse' : 'bg-green-500'}`} />
                  {isStreaming ? 'Thinking...' : 'Online'}
                </p>
              </div>
            </div>
            {profile ? (
                <div className="hidden md:flex items-center gap-2 text-xs bg-orange-50 text-orange-700 px-3 py-1.5 rounded-full border border-orange-100">
                  <Sparkles className="w-3 h-3" />
                  <span>Growth Engine Active</span>
                </div>
            ) : (
                <div className="hidden md:flex items-center gap-2 text-xs bg-blue-50 text-blue-700 px-3 py-1.5 rounded-full border border-blue-100">
                  <Info className="w-3 h-3" />
                  <span>Onboarding Mode</span>
                </div>
            )}
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-6">
            {displayMessages.length === 0 && (
              <div className="h-full flex flex-col items-center justify-center text-center p-8 opacity-60">
                <OrbitAvatar size="lg" />
                <h3 className="mt-6 font-display font-bold text-xl">Hello, {user?.firstName}!</h3>
                <p className="text-muted-foreground max-w-xs mt-2">I'm Orbit. How can I help you grow your business today?</p>
              </div>
            )}

            {displayMessages.map((msg: any, i: number) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
              >
                {msg.role === 'assistant' ? (
                  <OrbitAvatar size="sm" />
                ) : (
                  <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-xs font-bold flex-shrink-0">
                    {user?.firstName?.[0] || 'U'}
                  </div>
                )}
                
                <div 
                  className={`
                    max-w-[80%] rounded-2xl p-4 text-sm leading-relaxed shadow-sm
                    ${msg.role === 'user' 
                      ? 'bg-primary text-primary-foreground rounded-tr-none shadow-orange-500/20' 
                      : 'bg-secondary text-secondary-foreground rounded-tl-none'}
                  `}
                >
                  {msg.content}
                </div>
              </motion.div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-4 bg-white border-t border-border">
            <form onSubmit={handleSubmit} className="relative flex items-center gap-2">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your message..."
                className="pr-12 py-6 rounded-xl border-gray-200 focus:border-orange-300 focus:ring-orange-100 transition-all shadow-sm"
                disabled={isStreaming || !activeConversationId}
              />
              <Button 
                type="submit" 
                size="icon" 
                className="absolute right-2 h-9 w-9 rounded-lg"
                disabled={!input.trim() || isStreaming}
              >
                {isStreaming ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
              </Button>
            </form>
          </div>
        </div>

        {/* Right Sidebar - Context */}
        <div className="hidden lg:block w-80 flex-shrink-0 space-y-6">
          <div className="bg-white rounded-2xl p-6 border border-border shadow-sm">
            <h3 className="font-display font-bold text-lg mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-orange-500" />
              Business Profile
            </h3>
            
            {profile ? (
              <div className="space-y-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Business</label>
                  <p className="text-sm font-medium mt-1">{profile.businessDescription || "Not set"}</p>
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Target Audience</label>
                  <p className="text-sm font-medium mt-1">{profile.targetAudience || "Not set"}</p>
                </div>
                <div className="pt-2">
                  <Button variant="outline" size="sm" className="w-full text-xs">Update Profile</Button>
                </div>
              </div>
            ) : (
              <div className="text-center py-6">
                <p className="text-sm text-muted-foreground mb-4">Complete your onboarding chat to set up your business profile.</p>
                <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
                  <div className="h-full bg-orange-400 w-1/3" />
                </div>
                <p className="text-xs text-muted-foreground mt-2">33% Complete</p>
              </div>
            )}
          </div>

          <div className="bg-gradient-to-br from-orange-500 to-amber-600 rounded-2xl p-6 text-white shadow-lg shadow-orange-500/20">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-4 h-4" />
              <h4 className="font-bold">Pro Tip</h4>
            </div>
            <p className="text-sm text-orange-50 leading-relaxed">
              Ask Orbit to "Find leads for my SaaS business" to start populating your pipeline.
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
}
