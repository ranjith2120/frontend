'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles } from 'lucide-react';
import { NFTCard } from '@/components/nft-card';

export default function LandingPage() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#0A0E27]">
      {/* Animated Background */}
      <motion.div
        className="absolute inset-0 z-0"
        style={{ y }}
      >
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#6366F1]/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#8B5CF6]/20 rounded-full blur-3xl animate-pulse delay-1000" />
      </motion.div>
      
      {/* Navbar (Mock) */}
      <header className="relative z-20 flex items-center justify-between px-6 py-4 border-b border-white/10 backdrop-blur-md bg-[#0A0E27]/50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded bg-gradient-to-tr from-[#6366F1] to-[#EC4899] flex items-center justify-center font-bold text-white">L</div>
          <span className="text-xl font-bold tracking-tight text-white">Lumorae</span>
        </div>
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-white/70">
          <a href="#" className="hover:text-white transition-colors">Explore</a>
          <a href="#" className="hover:text-white transition-colors">Drops</a>
          <a href="#" className="hover:text-white transition-colors">Creators</a>
          <a href="#" className="hover:text-white transition-colors">Activity</a>
        </nav>
        <div className="flex gap-4 items-center">
          <Button variant="ghost" className="text-white hover:bg-white/10 hover:text-white">Sign In</Button>
          <Button className="bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] text-white hover:opacity-90">Connect Wallet</Button>
        </div>
      </header>

      {/* Hero Section */}
      <motion.div
        className="relative z-10 container mx-auto px-4 pt-32 pb-20"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="text-center max-w-4xl mx-auto">
          {/* Badge */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring' }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 mb-8"
          >
            <Sparkles className="w-4 h-4 text-[#6366F1]" />
            <span className="text-sm text-white/90">Multi-Category NFT Marketplace</span>
          </motion.div>
          
          {/* Main Heading */}
          <motion.h1
            className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 bg-gradient-to-r from-white via-white to-white/70 bg-clip-text text-transparent leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            Illuminate Your
            <br />
            <span className="bg-gradient-to-r from-[#6366F1] via-[#8B5CF6] to-[#EC4899] bg-clip-text text-transparent">
              Digital Creations
            </span>
          </motion.h1>
          
          {/* Subheading */}
          <motion.p
            className="text-lg md:text-xl text-white/60 mb-12 max-w-2xl mx-auto font-light leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            The ultimate inclusive NFT marketplace supporting art, music, videos, photography, e-books, game assets, and a revolutionary EMI payment system.
          </motion.p>
          
          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <Button
              size="lg"
              className="h-14 px-8 text-lg font-medium group bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] hover:opacity-90 shadow-[0_0_20px_rgba(99,102,241,0.4)] transition-all duration-300 rounded-full text-white border-0"
            >
              Start Creating
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            
            <Button
              size="lg"
              variant="outline"
              className="h-14 px-8 text-lg font-medium border-white/20 text-white hover:bg-white/10 rounded-full transition-all duration-300"
            >
              Explore Marketplace
            </Button>
          </motion.div>
          
          {/* Stats */}
          <motion.div
            className="grid grid-cols-3 gap-4 md:gap-8 mt-24 max-w-3xl mx-auto p-8 rounded-3xl bg-white/5 border border-white/5 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            {[
              { label: 'Creators Onboarded', value: '10K+' },
              { label: 'NFTs Minted', value: '100K+' },
              { label: 'Content Categories', value: '8+' }
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                className="text-center"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 1 + i * 0.1, type: 'spring' }}
              >
                <div className="text-3xl md:text-4xl font-black text-white mb-2">{stat.value}</div>
                <div className="text-xs md:text-sm font-medium text-white/50 uppercase tracking-wider">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.div>
      
      {/* Floating NFT Cards Overlay */}
      <FloatingCards />
    </div>
  );
}

function FloatingCards() {
  const cards = [
    { image: 'nft-1.webp', x: '5%', y: '15%', delay: 0, rotate: -6 },
    { image: 'nft-2.webp', x: '75%', y: '25%', delay: 0.5, rotate: 12 },
    { image: 'nft-3.webp', x: '10%', y: '65%', delay: 1, rotate: 6 },
    { image: 'nft-4.webp', x: '80%', y: '75%', delay: 1.5, rotate: -12 }
  ];
  
  return (
    <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden hidden lg:block">
      {cards.map((card, i) => (
        <motion.div
          key={i}
          className="absolute w-48 h-64 rounded-2xl overflow-hidden shadow-2xl opacity-50 border-4 border-white/10 bg-neutral-900"
          style={{ left: card.x, top: card.y, rotate: card.rotate }}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{
            opacity: 0.5,
            scale: 1,
            y: [0, -30, 0],
          }}
          transition={{
            delay: card.delay,
            y: {
              repeat: Infinity,
              duration: 6 + i,
              ease: 'easeInOut'
            },
            opacity: { duration: 1 },
            scale: { duration: 1 }
          }}
        >
          {/* We will load the images if they exist. Else fallback to gradient */}
          <div className="w-full h-full bg-gradient-to-br from-[#1E2749] to-[#3B4A6B] relative">
             <img src={`/${card.image}`} alt="NFT Preview" className="w-full h-full object-cover opacity-80" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
          </div>
        </motion.div>
      ))}
    </div>
  );
}
