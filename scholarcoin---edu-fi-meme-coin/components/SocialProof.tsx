
import React from 'react';
import { motion } from 'framer-motion';
import { Twitter, ExternalLink, BadgeCheck } from 'lucide-react';

export const SocialProof: React.FC = () => {
  return (
    <section className="py-20 bg-academyBlue relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-bnbGold font-bold uppercase tracking-widest text-sm">The Catalyst</span>
          <h2 className="text-3xl font-heading font-black text-white mt-2">Validated by the Giants</h2>
        </div>

        <motion.div 
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="bg-[#000000] rounded-3xl p-6 md:p-10 border border-white/10 shadow-2xl relative"
        >
          <div className="flex items-start justify-between mb-6">
            <div className="flex gap-4 items-center">
              <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-white/20">
                <img 
                  src="https://pbs.twimg.com/profile_images/1792131908234395648/Y8-V-wL4_400x400.jpg" 
                  alt="CZ Binance" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <div className="flex items-center gap-1">
                  <span className="font-bold text-white">CZ</span>
                  <div className="w-4 h-4 bg-bnbGold rounded-full flex items-center justify-center">
                     <span className="text-[8px] text-academyBlue font-black">🔶</span>
                  </div>
                  <BadgeCheck className="w-5 h-5 text-blue-400 fill-blue-400/20" />
                  <span className="text-blue-400 text-xs font-bold border border-blue-400/30 px-1 rounded ml-1 uppercase">BNB</span>
                </div>
                <div className="text-slate-500 text-sm">@cz_binance</div>
              </div>
            </div>
            <Twitter className="text-blue-400 w-6 h-6" />
          </div>

          <div className="text-xl md:text-2xl text-white mb-6 leading-relaxed">
            Giggle Academy is now teaching <span className="text-bnbGold font-bold">100,000 kids</span>, for free.
          </div>

          <div className="bg-academyBlueLight/50 rounded-2xl p-4 border border-white/5 mb-6">
             <div className="flex items-center gap-3 mb-3">
                <div className="w-6 h-6 bg-yellow-400 rounded-md flex items-center justify-center">
                   <span className="text-xs">😊</span>
                </div>
                <span className="font-bold text-sm text-white">Giggle Academy</span>
                <span className="text-slate-500 text-sm">@GiggleAcademy · Jan 7</span>
             </div>
             <div className="text-slate-300">
                WE DID IT! 100,000 learners! 🚀 To every child exploring with Giggle Academy: you inspire us.
             </div>
          </div>

          <div className="flex items-center gap-8 text-slate-500 text-sm pt-4 border-t border-white/5">
             <span>337 Replies</span>
             <span>1.7k Reposts</span>
             <span>6.4k Likes</span>
             <a href="https://twitter.com/cz_binance" className="ml-auto text-blue-400 hover:underline flex items-center gap-1">
                View Tweet <ExternalLink className="w-3 h-3" />
             </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
