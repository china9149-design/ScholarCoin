
import React from 'react';
import { Twitter, Send, GraduationCap, Github } from 'lucide-react';
import { TWITTER_URL, TELEGRAM_URL } from '../constants';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-academyBlue py-16 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-12 mb-12">
          <div className="flex flex-col items-center md:items-start gap-4">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-bnbGold rounded-xl">
                <GraduationCap className="w-6 h-6 text-academyBlue" />
              </div>
              <span className="font-heading text-3xl font-black text-white">
                Scholar<span className="text-bnbGold">Coin</span>
              </span>
            </div>
            <p className="text-slate-500 max-w-xs text-center md:text-left">
              The unofficial community tribute to the future of learning on-chain.
            </p>
          </div>

          <div className="flex flex-col items-center gap-6">
            <span className="font-heading font-black text-white text-lg uppercase tracking-widest">School Clubs</span>
            <div className="flex gap-4">
              <a 
                href={TWITTER_URL} 
                className="w-14 h-14 bg-white/5 hover:bg-bnbGold hover:text-academyBlue text-bnbGold rounded-2xl flex items-center justify-center border border-white/10 transition-all group active:scale-95"
                aria-label="Twitter"
              >
                <Twitter className="w-6 h-6 group-hover:rotate-12 transition-transform" />
              </a>
              <a 
                href={TELEGRAM_URL} 
                className="w-14 h-14 bg-white/5 hover:bg-bnbGold hover:text-academyBlue text-bnbGold rounded-2xl flex items-center justify-center border border-white/10 transition-all group active:scale-95"
                aria-label="Telegram"
              >
                <Send className="w-6 h-6 group-hover:-translate-y-1 transition-transform" />
              </a>
              <a 
                href="#" 
                className="w-14 h-14 bg-white/5 hover:bg-bnbGold hover:text-academyBlue text-bnbGold rounded-2xl flex items-center justify-center border border-white/10 transition-all group active:scale-95"
                aria-label="GitHub"
              >
                <Github className="w-6 h-6 group-hover:scale-110 transition-transform" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 text-center">
          <p className="text-slate-600 text-sm mb-4 italic max-w-2xl mx-auto">
            Disclaimer: ScholarCoin is a community meme coin created for entertainment and tribute purposes. It is not officially affiliated with, endorsed by, or partnered with Giggle Academy or its founders. Cryptocurrency investments carry high risk. Always do your own research.
          </p>
          <p className="text-slate-500 text-xs font-bold">
            &copy; {new Date().getFullYear()} ScholarCoin Community. Class of 2025.
          </p>
        </div>
      </div>
    </footer>
  );
};
