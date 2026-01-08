
import React from 'react';
import { motion } from 'framer-motion';
import { FileText, ShieldCheck, Flame, PieChart } from 'lucide-react';

export const Tokenomics: React.FC = () => {
  return (
    <section id="tokenomics" className="py-24 relative bg-academyBlue">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative bg-slate-800 p-8 md:p-16 rounded-[40px] border-[12px] border-slate-700 chalkboard-shadow">
          <div className="absolute top-4 right-8 transform rotate-3 hidden md:block">
            <div className="bg-white/10 p-4 rounded-lg backdrop-blur-sm border border-white/20">
              <span className="text-bnbGold font-heading text-3xl italic">A+ SYLLABUS</span>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-heading text-5xl font-black text-white mb-8">
                The <span className="text-bnbGold">Syllabus</span>
              </h2>
              <p className="text-slate-300 text-lg mb-12">
                Every student needs a fair shot. Our tokenomics are designed for sustainability and transparency. No hidden fees, no fancy derivatives. Just common sense.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center gap-6">
                  <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center text-bnbGold border border-white/10">
                    <PieChart className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-xl">1 Billion Supply</h4>
                    <p className="text-slate-400">Fixed supply, no minting allowed.</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-6">
                  <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center text-bnbGold border border-white/10">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-xl">0% / 0% Tax</h4>
                    <p className="text-slate-400">Buy and sell freely. No tax friction.</p>
                  </div>
                </div>

                <div className="flex items-center gap-6">
                  <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center text-bnbGold border border-white/10">
                    <Flame className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-xl">Liquidity Burnt</h4>
                    <p className="text-slate-400">Keys thrown away in the school incinerator.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-slate-900 p-1 rounded-3xl overflow-hidden shadow-2xl relative">
              {/* Fake report card visual */}
              <div className="bg-white p-8 md:p-12 text-slate-800 rounded-2xl">
                <div className="flex justify-between items-start border-b-2 border-slate-100 pb-6 mb-6">
                  <div>
                    <h3 className="text-2xl font-black font-heading uppercase tracking-wider">Report Card</h3>
                    <p className="text-slate-500 text-sm font-bold">SCHOLARCOIN (SCHL)</p>
                  </div>
                  <div className="w-16 h-16 bg-bnbGold rounded-full flex items-center justify-center border-4 border-white shadow-lg -rotate-12">
                    <span className="text-2xl font-black text-academyBlue">A+</span>
                  </div>
                </div>

                <div className="space-y-4 font-medium">
                  <div className="flex justify-between border-b border-slate-100 py-2">
                    <span>Ownership</span>
                    <span className="text-green-600 font-bold">Renounced</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-100 py-2">
                    <span>Security Score</span>
                    <span className="text-green-600 font-bold">100/100</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-100 py-2">
                    <span>Audit Status</span>
                    <span className="text-blue-600 font-bold">Certified</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-100 py-2">
                    <span>Community Rank</span>
                    <span className="text-bnbGold font-bold">Valedictorian</span>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t-2 border-dashed border-slate-200 text-center">
                  <div className="text-xs text-slate-400 mb-2 font-bold uppercase">Authorized Signature</div>
                  <div className="font-heading italic text-2xl opacity-70">The Community</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
