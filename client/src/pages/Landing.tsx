import { Button } from "@/components/ui/button";
import { OrbitAvatar } from "@/components/OrbitAvatar";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";

export default function Landing() {
  const features = [
    "AI-Powered Lead Generation",
    "Smart Outreach Assistant",
    "Personalized Growth Strategy",
    "Automated Follow-ups"
  ];

  return (
    <div className="min-h-screen bg-white relative overflow-hidden font-body selection:bg-orange-100">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-orange-50 to-white -z-10" />
      <div className="absolute -top-[20%] -right-[10%] w-[600px] h-[600px] bg-amber-200/20 rounded-full blur-3xl -z-10 animate-pulse" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-8">
        <nav className="flex items-center justify-between mb-20">
          <div className="flex items-center gap-3">
            <OrbitAvatar size="sm" />
            <span className="font-display font-bold text-xl text-foreground">Orbit</span>
          </div>
          <Button variant="ghost" onClick={() => window.location.href = '/api/login'}>
            Log In
          </Button>
        </nav>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-100/50 border border-orange-200 text-orange-700 text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              <span>Your AI Growth Companion</span>
            </div>
            
            <h1 className="font-display font-bold text-5xl lg:text-7xl leading-[1.1] mb-6 tracking-tight text-balance">
              Grow your business with <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-500">Orbit</span>
            </h1>
            
            <p className="text-xl text-muted-foreground mb-8 max-w-lg leading-relaxed text-balance">
              The friendly AI assistant that helps you find leads, craft perfect messages, and close deals without the stress.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Button size="lg" variant="gradient" className="rounded-full text-lg h-14 px-8" onClick={() => window.location.href = '/api/login'}>
                Get Started Free <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </div>

            <div className="space-y-3">
              {features.map((feature, i) => (
                <motion.div 
                  key={feature}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + (i * 0.1) }}
                  className="flex items-center gap-3 text-muted-foreground"
                >
                  <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span>{feature}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right side visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-orange-500/10 to-amber-500/10 rounded-full blur-3xl transform scale-90" />
            <div className="relative z-10 bg-white/80 backdrop-blur-xl border border-white/50 rounded-2xl shadow-2xl p-6 transform rotate-2 hover:rotate-0 transition-transform duration-500">
               {/* Chat simulation mockup */}
               <div className="space-y-4">
                 <div className="flex gap-4">
                    <OrbitAvatar size="sm" />
                    <div className="bg-secondary rounded-2xl rounded-tl-none p-4 max-w-[80%] text-sm">
                      <p>Hey there! I found 3 new leads that match your ideal customer profile. Want me to draft an intro email for Sarah?</p>
                    </div>
                 </div>
                 <div className="flex gap-4 flex-row-reverse">
                    <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-xs font-bold">ME</div>
                    <div className="bg-primary text-white rounded-2xl rounded-tr-none p-4 max-w-[80%] text-sm shadow-lg shadow-primary/20">
                      <p>Yes please! Keep it friendly and mention her recent article.</p>
                    </div>
                 </div>
                 <div className="flex gap-4">
                    <OrbitAvatar size="sm" isThinking />
                    <div className="bg-secondary rounded-2xl rounded-tl-none p-4 max-w-[80%] text-sm flex gap-2 items-center">
                      <div className="w-2 h-2 bg-orange-400 rounded-full animate-bounce" />
                      <div className="w-2 h-2 bg-orange-400 rounded-full animate-bounce delay-75" />
                      <div className="w-2 h-2 bg-orange-400 rounded-full animate-bounce delay-150" />
                    </div>
                 </div>
               </div>
            </div>
            
            {/* Floating badges */}
            <div className="absolute -right-8 top-20 bg-white p-3 rounded-xl shadow-xl border border-orange-100 flex items-center gap-3 animate-float">
               <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                 <CheckCircle2 className="w-5 h-5" />
               </div>
               <div>
                 <p className="text-xs text-muted-foreground font-semibold">Lead Converted</p>
                 <p className="text-sm font-bold text-gray-900">$2,400</p>
               </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
