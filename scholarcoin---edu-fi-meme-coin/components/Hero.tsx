
import React from 'react';
import { motion } from 'framer-motion';
import { Rocket, TrendingUp, Sparkles, Quote } from 'lucide-react';
import { PANCAKESWAP_URL, CHART_URL } from '../constants';

export const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-1/4 -left-20 w-72 h-72 bg-bnbGold/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-giggleGreen/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-giggleGreen/20 border border-giggleGreen/30 text-giggleGreen text-sm font-bold mb-6">
              <Sparkles className="w-4 h-4" />
              <span>CZ Highlighted Milestone</span>
            </div>
            
            <h1 className="font-heading text-5xl md:text-7xl font-black text-white leading-tight mb-6">
              100,000 <br/>
              <span className="gradient-text">Learners</span> Strong!
            </h1>
            
            <p className="text-xl text-slate-400 mb-10 max-w-xl">
              Giggle Academy just hit 100k students. We're the community token celebrating this revolution in free education for everyone.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href={https://four.meme/}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 bg-bnbGold hover:bg-[#FFD700] text-academyBlue font-bold py-4 px-8 rounded-2xl transition-all shadow-lg shadow-bnbGold/20 active:scale-95"
              >
                <Rocket className="w-5 h-5" />
                Buy on Four meme
              </a>
              <a 
                href={CHART_URL}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 border-2 border-white/20 hover:bg-white/5 text-white font-bold py-4 px-8 rounded-2xl transition-all active:scale-95"
              >
                <TrendingUp className="w-5 h-5" />
                View Chart
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            {/* Main Visual: Styled after the "Free for Everyone" banner */}
            <div className="relative z-10 w-full max-w-[500px] mx-auto overflow-hidden rounded-[40px] shadow-2xl border-4 border-white/10 group">
              <div className="absolute inset-0 bg-giggleGreen z-0" />
              <div className="relative z-10 p-8 flex flex-col h-full justify-between aspect-[4/3]">
                <div className="space-y-1">
                   <h2 className="text-4xl md:text-5xl font-heading font-black text-white">We are</h2>
                   <h2 className="text-4xl md:text-5xl font-heading font-black text-bnbGold">Free <span className="text-white">for</span></h2>
                   <h2 className="text-4xl md:text-5xl font-heading font-black text-white">Everyone!</h2>
                </div>
                
                <div className="flex items-center gap-3">
                   <div className="p-2 bg-bnbGold rounded-lg">
                      <Quote className="w-6 h-6 text-academyBlue" fill="currentColor" />
                   </div>
                   <span className="font-heading font-black text-xl text-white">Giggle Academy</span>
                </div>

                {/* Simulated kid photo background effect */}
                <div className="absolute top-0 right-0 w-2/3 h-full overflow-hidden opacity-40 group-hover:opacity-60 transition-opacity">
                   <img 
                    src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=2070&auto=format&fit=crop" 
                    alt="Happy Kids Learning" 
                    className="w-full h-full object-cover grayscale brightness-125"
                  />
                </div>
              </div>
            </div>
            
            {/* Educational floating elements */}
            <motion.div 
              animate={{ rotate: -360 }}
              transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
              className="absolute inset-0 z-0 scale-110 pointer-events-none"
            >
              <div className="absolute top-0 left-1/4 w-10 h-10 bg-white/20 backdrop-blur rounded-full" />
              <div className="absolute bottom-0 right-1/4 w-16 h-16 bg-bnbGold/20 backdrop-blur rounded-full" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
