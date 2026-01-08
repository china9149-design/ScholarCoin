
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Copy, Check, GraduationCap } from 'lucide-react';
import { CONTRACT_ADDRESS } from '../constants';

export const Navbar: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(CONTRACT_ADDRESS);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shortAddress = `${CONTRACT_ADDRESS.slice(0, 6)}...${CONTRACT_ADDRESS.slice(-4)}`;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-academyBlue/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-2 cursor-pointer group">
            <div className="p-2 bg-bnbGold rounded-xl group-hover:rotate-12 transition-transform">
              <GraduationCap className="w-6 h-6 text-academyBlue" />
            </div>
            <span className="font-heading text-2xl font-black text-white">
              Scholar<span className="text-bnbGold">Coin</span>
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#about" className="text-chalkWhite hover:text-bnbGold transition-colors">Curriculum</a>
            <a href="#tokenomics" className="text-chalkWhite hover:text-bnbGold transition-colors">Syllabus</a>
            <a href="#roadmap" className="text-chalkWhite hover:text-bnbGold transition-colors">Roadmap</a>
            <button 
              onClick={copyToClipboard}
              className="flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/20 px-4 py-2 rounded-full transition-all active:scale-95"
            >
              <span className="text-white/60 font-mono text-xs">{shortAddress}</span>
              {copied ? (
                <Check className="w-4 h-4 text-green-400" />
              ) : (
                <Copy className="w-4 h-4 text-bnbGold" />
              )}
            </button>
          </div>

          <div className="md:hidden">
            <button 
              onClick={copyToClipboard}
              className="p-2 bg-bnbGold rounded-lg text-academyBlue"
            >
              {copied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};
