
import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, GraduationCap, Globe, Users } from 'lucide-react';

interface PhaseProps {
  phase: string;
  title: string;
  items: string[];
  icon: React.ReactNode;
  isActive?: boolean;
}

const PhaseCard: React.FC<PhaseProps> = ({ phase, title, items, icon, isActive }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className={`p-8 rounded-3xl border ${isActive ? 'bg-bnbGold border-bnbGold text-academyBlue shadow-bnbGold/20' : 'bg-academyBlueLight border-white/10 text-white shadow-xl'} shadow-2xl relative transition-all overflow-hidden`}
  >
    {isActive && (
      <div className="absolute -right-8 -top-8 w-24 h-24 bg-white/20 rounded-full blur-2xl" />
    )}
    <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 ${isActive ? 'bg-academyBlue text-bnbGold' : 'bg-bnbGold/20 text-bnbGold'}`}>
      {icon}
    </div>
    <span className={`text-xs font-black uppercase tracking-widest mb-2 block ${isActive ? 'text-academyBlue/70' : 'text-bnbGold'}`}>
      {phase}
    </span>
    <h3 className="font-heading text-2xl font-black mb-6">{title}</h3>
    <ul className="space-y-3 opacity-90 font-medium">
      {items.map((item, idx) => (
        <li key={idx} className="flex items-center gap-2">
          <div className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-academyBlue' : 'bg-bnbGold'}`} />
          {item}
        </li>
      ))}
    </ul>
  </motion.div>
);

export const Roadmap: React.FC = () => {
  return (
    <section id="roadmap" className="py-24 bg-academyBlue relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl font-black text-white mb-4">The Curriculum</h2>
          <p className="text-slate-400 text-lg">Our growth plan to graduate from a meme to a global movement.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <PhaseCard 
            phase="Phase 1"
            title="Enrollment"
            isActive={true}
            icon={<BookOpen className="w-6 h-6" />}
            items={[
              "Fair Launch on PancakeSwap",
              "Community Airdrops",
              "1,000+ Holders Goal",
              "CoinGecko / CMC Listing"
            ]}
          />
          <PhaseCard 
            phase="Phase 2"
            title="Class in Session"
            icon={<Users className="w-6 h-6" />}
            items={[
              "CEX Tier-2 Listings",
              "Influencer Marketing Blitz",
              "ScholarDAO Formation",
              "10,000+ Students Strong"
            ]}
          />
          <PhaseCard 
            phase="Phase 3"
            title="Graduation"
            icon={<Globe className="w-6 h-6" />}
            items={[
              "Educational Partnerships",
              "Global Edu-Fi Summit",
              "ScholarPad Launch",
              "Metaverse Campus Opening"
            ]}
          />
        </div>

        {/* Decorative graduation cap trail */}
        <div className="mt-20 flex justify-center opacity-10">
           <GraduationCap className="w-48 h-48 rotate-12" />
        </div>
      </div>
    </section>
  );
};
