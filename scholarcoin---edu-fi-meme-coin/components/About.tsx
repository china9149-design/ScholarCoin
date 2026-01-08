
import React from 'react';
import { motion } from 'framer-motion';
import { Users, Zap, HeartHandshake } from 'lucide-react';

export const About: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <section id="about" className="py-24 bg-academyBlue/50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl font-black text-white mb-4 italic">Class in Session</h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            ScholarCoin is more than a meme; it's a movement to gamify education on the Binance Smart Chain.
          </p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {/* Box 1 */}
          <motion.div 
            variants={itemVariants}
            className="bg-academyBlueLight p-8 rounded-3xl border border-white/10 hover:border-bnbGold/50 transition-all group"
          >
            <div className="w-16 h-16 bg-bnbGold/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Users className="w-8 h-8 text-bnbGold" />
            </div>
            <h3 className="font-heading text-2xl font-black text-white mb-4">100k Strong</h3>
            <p className="text-slate-400">
              Inspired by the incredible milestone of Giggle Academy, we are building a massive community of life-long learners.
            </p>
          </motion.div>

          {/* Box 2 */}
          <motion.div 
            variants={itemVariants}
            className="bg-academyBlueLight p-8 rounded-3xl border border-white/10 hover:border-bnbGold/50 transition-all group md:scale-105 shadow-2xl z-10"
          >
            <div className="w-16 h-16 bg-bnbGold/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Zap className="w-8 h-8 text-bnbGold" />
            </div>
            <h3 className="font-heading text-2xl font-black text-white mb-4">BNB Powered</h3>
            <p className="text-slate-400">
              Low fees and lightning-fast speeds. We leverage the power of the Binance Smart Chain to ensure education is accessible to everyone.
            </p>
          </motion.div>

          {/* Box 3 */}
          <motion.div 
            variants={itemVariants}
            className="bg-academyBlueLight p-8 rounded-3xl border border-white/10 hover:border-bnbGold/50 transition-all group"
          >
            <div className="w-16 h-16 bg-bnbGold/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <HeartHandshake className="w-8 h-8 text-bnbGold" />
            </div>
            <h3 className="font-heading text-2xl font-black text-white mb-4">Community Driven</h3>
            <p className="text-slate-400">
              Fair launch, 0% dev tokens, and burned liquidity. This belongs to the students. No homework, just gains!
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
