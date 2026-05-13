'use client';

import { motion, AnimatePresence } from 'motion/react';
import Image from 'next/image';
import { useState, useEffect, useRef } from 'react';
import { Signal, Battery, Wifi, MoreVertical, Search, Bell } from 'lucide-react';

type Message = {
  id: number;
  type: 'join' | 'signal' | 'update';
  text?: string;
  title?: string;
  instrument?: string;
  entry?: string;
  sl?: string;
  targets?: string[];
  time: string;
};

const ALL_MESSAGES: Omit<Message, 'time'>[] = [
  { id: 1, type: 'join', text: 'Rahul S. joined the group' },
  { 
    id: 2, 
    type: 'signal', 
    title: '🚨 INTRADAY BUY CALL', 
    instrument: 'BANKNIFTY 48500 CE', 
    entry: '310-315', 
    sl: '270', 
    targets: ['350', '390', '440+'] 
  },
  { id: 3, type: 'join', text: 'Priya M. joined the group' },
  { id: 4, type: 'update', text: '🎯 BANKNIFTY 48500 CE - Target 1 Hit (350)' },
  { id: 5, type: 'update', text: '🔥 Target 2 Hit (390). Trail SL to cost.' },
  { id: 6, type: 'join', text: 'Aditya K. joined from Pro Link' },
  { 
    id: 7, 
    type: 'signal', 
    title: '🚨 ZERO TO HERO SCALP', 
    instrument: 'NIFTY 22400 PE', 
    entry: '45-50', 
    sl: '25', 
    targets: ['85', '120', '150'] 
  },
  { id: 8, type: 'update', text: '🎯 NIFTY PE Target 1 Hit (85)' },
  { id: 9, type: 'update', text: '🚀 NIFTY PE All Targets Hit (150). Boom! 💥' }
];

export default function TelegramPhoneMockup() {
  const [messages, setMessages] = useState<Message[]>([
    { ...ALL_MESSAGES[0], time: '09:31', id: 10001 },
    { ...ALL_MESSAGES[1], time: '09:36', id: 10002 }
  ]);
  const [messageIndex, setMessageIndex] = useState(2);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      
      setMessages(prev => {
        const nextMsg = { ...ALL_MESSAGES[messageIndex % ALL_MESSAGES.length], time: nowTime, id: Date.now() };
        const newArr = [...prev, nextMsg];
        if (newArr.length > 8) return newArr.slice(newArr.length - 8);
        return newArr;
      });
      
      setMessageIndex(prev => prev + 1);
    }, 3500);

    return () => clearInterval(timer);
  }, [messageIndex]);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <div className="relative w-[320px] h-[650px] mx-auto rounded-[3rem] border-[8px] border-[#1f2024] bg-black shadow-2xl overflow-hidden shadow-gold/20 flex flex-col transform md:rotate-[2deg] hover:rotate-0 transition-transform duration-700 ease-out">
      {/* Notch / Dynamic Island */}
      <div className="absolute top-0 inset-x-0 h-7 flex justify-center z-50">
        <div className="w-32 h-6 bg-black rounded-b-3xl"></div>
      </div>
      
      {/* iOS Status Bar */}
      <div className="h-12 w-full flex justify-between items-center px-6 pt-3 z-40 text-white pb-2 absolute top-0 left-0 right-0 bg-gradient-to-b from-[#182333]/90 to-transparent backdrop-blur-[2px]">
        <span className="text-[11px] font-semibold mt-1 block">9:41</span>
        <div className="flex items-center gap-1.5 mt-1">
          <Signal className="w-3.5 h-3.5" />
          <Wifi className="w-3.5 h-3.5" />
          <Battery className="w-4 h-4 ml-0.5" />
        </div>
      </div>

      {/* Telegram Header */}
      <div className="bg-[#182533] pt-12 pb-3 px-4 flex items-center gap-3 z-30 shadow-md">
        <div className="w-10 h-10 rounded-full border border-gold/30 bg-[#0A0A0B] flex items-center justify-center shrink-0 overflow-hidden">
          <Image 
            src="https://i.ibb.co/VYPsL1JQ/122151.png" 
            alt="The Capital Guru Monogram" 
            width={40} 
            height={40} 
            className="w-full h-full object-contain" 
            referrerPolicy="no-referrer" 
          />
        </div>
        <div className="flex-1">
          <h2 className="text-white font-bold text-sm leading-tight flex items-center gap-1">
            THE CAPITAL GURU 
            <span className="bg-gold/20 text-gold text-[8px] px-1 py-0.5 rounded uppercase tracking-widest font-bold">VIP</span>
          </h2>
          <p className="text-[#72879F] text-[11px]">4,821 members, 1,204 online</p>
        </div>
        <div className="p-1 hover:bg-[#203041] rounded-full text-white/80 transition cursor-pointer">
          <MoreVertical className="w-5 h-5" />
        </div>
      </div>

      {/* Chat Background */}
      <div 
        className="flex-1 relative bg-[#0e1621] overflow-hidden" 
        style={{
          backgroundImage: 'linear-gradient(rgba(24, 37, 51, 0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(24, 37, 51, 0.4) 1px, transparent 1px)',
          backgroundSize: '20px 20px'
        }}
      >
        <div 
          ref={containerRef}
          className="absolute inset-0 p-4 pb-20 overflow-y-auto scroll-smooth flex flex-col gap-3 scrollbar-hide"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          <AnimatePresence initial={false}>
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
                transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                className="w-full flex justify-start"
              >
                {msg.type === 'join' && (
                  <div className="w-full flex justify-center my-1 relative z-10">
                    <span className="bg-[#182533]/80 backdrop-blur text-[#72879F] text-[10px] px-3 py-1 rounded-full border border-white/5">
                      {msg.text}
                    </span>
                  </div>
                )}
                
                {msg.type === 'update' && (
                  <div className="bg-[#182533] p-2.5 rounded-2xl rounded-tl-sm max-w-[85%] border border-[#2b3a4a] relative shadow-lg">
                    <div className="text-[13px] text-white font-medium leading-snug">{msg.text}</div>
                    <div className="text-right text-[10px] text-[#72879F] mt-1">{msg.time}</div>
                  </div>
                )}
                
                {msg.type === 'signal' && (
                  <div className="bg-gradient-to-br from-[#182533] to-[#0A0A0B] p-3 rounded-2xl rounded-tl-sm max-w-[90%] border border-gold/30 shadow-lg relative group overflow-hidden">
                     {/* Gloss effect */}
                    <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gold/40 to-transparent"></div>
                    <div className="text-[11px] font-bold text-red mb-1 tracking-wider uppercase flex items-center gap-1">
                      {msg.title}
                    </div>
                    <div className="flex border-b border-white/10 pb-2 mb-2 gap-2 justify-between items-center">
                      <div className="text-[14px] font-bold text-white">{msg.instrument}</div>
                      <div className="text-[10px] bg-green/20 text-green px-1.5 py-0.5 rounded border border-green/30">BUY</div>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-[12px] mb-2">
                       <div>
                         <div className="text-[#72879F] text-[10px] mb-0.5 uppercase tracking-wider">Entry Target</div>
                         <div className="text-white font-mono font-medium">{msg.entry}</div>
                       </div>
                       <div>
                         <div className="text-[#72879F] text-[10px] mb-0.5 uppercase tracking-wider text-right">Stop Loss</div>
                         <div className="font-mono text-red font-medium text-right">{msg.sl}</div>
                       </div>
                    </div>
                    <div className="bg-[#0e1621] p-2 rounded flex flex-col gap-1 border border-white/5">
                      <div className="text-[10px] text-gold uppercase tracking-wider font-bold mb-0.5">Targets</div>
                      <div className="flex justify-between font-mono text-[11px] text-white">
                        <span>T1: {msg.targets?.[0]}</span>
                        <span>T2: {msg.targets?.[1]}</span>
                        <span>T3: {msg.targets?.[2]}</span>
                      </div>
                    </div>
                    <div className="text-right text-[10px] text-[#72879F] mt-2">{msg.time}</div>
                  </div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Input Bar overlay */}
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-[#182533] border-t border-[#2b3a4a] px-4 flex items-center justify-between z-20">
          <div className="text-[#72879F] bg-[#0e1621] px-4 py-2 rounded-full w-full text-xs text-center border border-white/5">
            Muted · Admins Only
          </div>
        </div>
      </div>
      <style dangerouslySetInnerHTML={{__html: `
        .scrollbar-hide::-webkit-scrollbar {
            display: none;
        }
      `}} />
    </div>
  );
}
