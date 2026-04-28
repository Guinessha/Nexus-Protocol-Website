'use client';
import { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Wallet, Coins, TrendingUp, Repeat, Shield, Landmark, RefreshCw, CheckCircle2, CircleDashed, Menu, X, ArrowRight } from 'lucide-react';
import ParticleBackground from '@/components/ParticleBackground';
import AnimatedCounter from '@/components/AnimatedCounter';
import DonutChart from '@/components/DonutChart';
import Link from 'next/link';

const FadeIn = ({ children, delay = 0, className = "" }: { children: React.ReactNode, delay?: number, className?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.6, delay, ease: "easeOut" }}
    className={className}
  >
    {children}
  </motion.div>
);

export default function Page() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const yOrb = useTransform(scrollY, [0, 1000], [0, 200]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = ['Protocol', 'Docs', 'Governance', 'Blog'];

  return (
    <div className="min-h-screen bg-nexus-bg text-nexus-white selection:bg-nexus-cyan selection:text-nexus-bg relative overflow-x-hidden">
      {/* 1. NAVBAR */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-nexus-bg/80 backdrop-blur-md border-b border-nexus-muted/20 py-4' : 'bg-transparent py-6'
      }`}>
        <div className="container mx-auto px-6 max-w-7xl flex items-center justify-between">
          <Link href="#" className="font-space text-2xl font-bold tracking-tighter text-nexus-cyan group">
            N<span className="text-nexus-white group-hover:text-nexus-violet transition-colors">Ξ</span>XUS
          </Link>
          
          <nav className="hidden md:flex items-center gap-8 text-[12px] uppercase tracking-[1px]">
            {navLinks.map((link) => (
              <Link key={link} href={`#${link.toLowerCase()}`} className="text-nexus-white/80 hover:text-nexus-cyan transition-colors duration-300">
                {link}
              </Link>
            ))}
          </nav>

          <Link href="#app" className="hidden md:inline-flex items-center justify-center px-[20px] py-[8px] border border-nexus-cyan text-nexus-cyan font-space text-[11px] uppercase tracking-wide rounded-[4px] hover:bg-nexus-cyan hover:text-nexus-bg transition-all duration-300">
            Launch App
          </Link>

          <button className="md:hidden text-nexus-white" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile menu */}
        {isMobileMenuOpen && (
          <div className="absolute top-full left-0 right-0 bg-nexus-bg border-b border-nexus-muted/20 p-6 flex flex-col gap-6 md:hidden">
            {navLinks.map((link) => (
              <Link key={link} href={`#${link.toLowerCase()}`} onClick={() => setIsMobileMenuOpen(false)} className="text-lg text-nexus-white uppercase tracking-wide">
                {link}
              </Link>
            ))}
            <Link href="#app" className="px-6 py-3 border border-nexus-cyan text-nexus-cyan text-center font-space rounded mt-4">
              Launch App
            </Link>
          </div>
        )}
      </header>

      {/* 2. HERO SECTION */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden min-h-screen flex flex-col items-center justify-center">
        <ParticleBackground />
        
        {/* Glowing Orb */}
        <motion.div 
          style={{ y: yOrb }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-nexus-cyan/20 blur-[120px] rounded-full pointer-events-none z-0" 
        />

        <div className="container mx-auto px-6 max-w-7xl relative z-10 text-center flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col items-center text-center"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-nexus-violet/30 bg-nexus-violet/10 text-nexus-violet text-xs font-space mb-8 uppercase tracking-widest">
              <span className="w-1.5 h-1.5 rounded-full bg-nexus-violet animate-pulse" />
              v2 Mainnet Live
            </div>
            
            <h1 className="font-space text-5xl md:text-[72px] font-extrabold leading-[0.9] mb-4 tracking-[-0.05em] text-center">
              Liquidity Without <span className="text-nexus-cyan">Limits.</span>
            </h1>
            
            <p className="text-[16px] leading-[1.5] text-nexus-muted max-w-2xl text-center mb-10">
              NΞXUS aggregates cross-chain liquidity across 12+ protocols — maximizing yield, minimizing slippage, trustlessly on Ethereum L2.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 w-full justify-center">
              <Link href="#app" className="w-full sm:w-auto px-[20px] py-[8px] bg-nexus-cyan text-nexus-bg border border-nexus-cyan text-[11px] font-bold uppercase rounded-[4px] hover:bg-nexus-cyan/90 transition-all font-space text-center flex items-center justify-center">
                Launch App →
              </Link>
              <Link href="#docs" className="w-full sm:w-auto px-[20px] py-[8px] border border-nexus-muted text-nexus-white text-[11px] uppercase rounded-[4px] hover:border-nexus-white transition-all font-space text-center">
                Read Whitepaper
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Live Stat Ticker */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="w-full mt-12 bg-nexus-bg/50 backdrop-blur-md overflow-x-auto"
        >
          <div className="container mx-auto px-6 max-w-7xl">
            <div className="flex items-center justify-center min-w-max py-3 border-y border-nexus-border gap-10 font-space">
              <div className="flex flex-col gap-1 items-center">
                <span className="text-nexus-muted uppercase text-[10px]">TVL Locked</span>
                <span className="text-nexus-cyan font-bold text-[20px]"><AnimatedCounter end={284.7} prefix="$" suffix="M" decimals={1} /></span>
              </div>
              <div className="flex flex-col gap-1 items-center">
                <span className="text-nexus-muted uppercase text-[10px]">Max APY</span>
                <span className="text-nexus-cyan font-bold text-[20px]"><AnimatedCounter end={94.2} suffix="%" decimals={1} /></span>
              </div>
              <div className="flex flex-col gap-1 items-center">
                <span className="text-nexus-muted uppercase text-[10px]">Chains</span>
                <span className="text-nexus-cyan font-bold text-[20px]"><AnimatedCounter end={12} duration={1} /></span>
              </div>
              <div className="flex flex-col gap-1 items-center">
                <span className="text-nexus-muted uppercase text-[10px]">Active Users</span>
                <span className="text-nexus-cyan font-bold text-[20px]"><AnimatedCounter end={187} suffix="K+" duration={2} /></span>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* 3. HOW IT WORKS */}
      <section className="py-24 relative z-10 bg-nexus-bg" id="protocol">
        <div className="container mx-auto px-6 max-w-7xl">
          <FadeIn>
             <div className="text-[11px] uppercase tracking-[2px] mb-8 text-nexus-muted flex w-full items-center gap-2 after:content-[''] after:h-px after:bg-nexus-border after:flex-1 font-space">
               The Protocol, Simplified
             </div>
          </FadeIn>
          
          <div className="flex flex-col md:flex-row items-stretch justify-between gap-4">
            {[
              { icon: Wallet, title: "Connect Wallet", desc: "No KYC, no friction. Connect and access cross-chain liquidity instantly." },
              { icon: Coins, title: "Deposit Liquidity", desc: "Supply assets into one of our omnichain vaults with a single click." },
              { icon: TrendingUp, title: "Earn Optimized Yield", desc: "Smart contracts auto-route to the highest yielding pools securely." }
            ].map((step, i) => (
              <FadeIn key={i} delay={i * 0.2} className="flex flex-col flex-1 p-6 rounded-[8px] bg-nexus-glass border border-nexus-border relative z-10 hover:border-nexus-cyan/50 transition-colors">
                <div className="flex items-center justify-between mb-4">
                  <step.icon className="w-6 h-6 text-nexus-white opacity-60" />
                  <div className="font-space text-nexus-cyan text-[10px] uppercase opacity-70">STEP 0{i+1}</div>
                </div>
                <h3 className="text-[14px] font-bold mb-2 font-space">{step.title}</h3>
                <p className="text-nexus-muted leading-[1.4] text-[11px]">{step.desc}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* 4. KEY FEATURES */}
      <section className="py-24 relative z-10">
        <div className="container mx-auto px-6 max-w-7xl">
          <FadeIn>
             <div className="text-[11px] uppercase tracking-[2px] mb-8 text-nexus-muted flex w-full items-center gap-2 after:content-[''] after:h-px after:bg-nexus-border after:flex-1 font-space">
               Key Protocol Features
             </div>
          </FadeIn>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { icon: Repeat, title: "Cross-Chain", desc: "Route through 12 chains automatically for best pricing." },
              { icon: Shield, title: "MEV Shield", desc: "NΞXUS shields every transaction from front-running bots." },
              { icon: Landmark, title: "DAO Gov", desc: "Protocol upgrades voted by $NXS holders in real-time." },
              { icon: RefreshCw, title: "Auto-Comp", desc: "Yields compound instantly. No manual claiming required." }
            ].map((feature, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="p-4 rounded-[8px] bg-nexus-glass border border-nexus-border relative overflow-hidden transition-all duration-300">
                  <feature.icon className="w-5 h-5 text-nexus-cyan mb-2" />
                  <h4 className="text-[14px] font-bold mb-1 text-nexus-cyan font-space">{feature.title}</h4>
                  <p className="text-nexus-muted leading-[1.4] text-[11px] font-sans">{feature.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* 5 & 6. TOKENOMICS AND ROADMAP SPLIT */}
      <section className="py-24 relative z-10" id="tokenomics">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Tokenomics */}
            <div className="flex flex-col">
              <FadeIn>
                <div className="text-[11px] uppercase tracking-[2px] mb-8 text-nexus-muted flex w-full items-center gap-2 after:content-[''] after:h-px after:bg-nexus-border after:flex-1 font-space">
                  $NXS Supply
                </div>
              </FadeIn>
              <FadeIn delay={0.1}>
                {/* Custom inline chart looking like sleek UI, or use DonutChart component heavily modified */}
                <div className="bg-nexus-glass border border-nexus-border rounded-[8px] p-4 flex flex-col items-center justify-center min-h-[160px]">
                   <DonutChart />
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {['GOVERNANCE', 'FEE SHARING', 'STAKING'].map((pill, i) => (
                    <span key={i} className="bg-nexus-glass border border-nexus-border text-[9px] px-3 py-1.5 rounded-full text-nexus-white font-space tracking-wide uppercase shadow-sm">
                      {pill}
                    </span>
                  ))}
                </div>
              </FadeIn>
            </div>

            {/* Roadmap */}
            <div className="flex flex-col">
              <FadeIn>
                <div className="text-[11px] uppercase tracking-[2px] mb-8 text-nexus-muted flex w-full items-center gap-2 after:content-[''] after:h-px after:bg-nexus-border after:flex-1 font-space">
                  Roadmap 2025
                </div>
              </FadeIn>
              
              <div className="flex flex-col gap-3 font-space">
                {[
                  { q: "Q1", desc: "Mainnet Launch", status: "completed" },
                  { q: "Q2", desc: "zkSync Integration", status: "completed" },
                  { q: "Q3", desc: "Mobile Bridge", status: "current" },
                  { q: "Q4", desc: "DAO Governance", status: "upcoming" },
                  { q: "Q1 2026", desc: "Institutional Liquidity Desk", status: "upcoming" },
                ].map((item, i) => (
                  <FadeIn key={i} delay={i * 0.1} className="flex items-center gap-4 p-3 text-[12px] rounded-[8px] hover:bg-nexus-glass border border-transparent hover:border-nexus-border transition-colors cursor-default">
                    <span className={`w-5 text-center ${item.status === 'completed' ? 'text-nexus-cyan font-bold' : item.status === 'current' ? 'text-nexus-cyan' : 'text-nexus-muted'}`}>
                      {item.status === 'completed' ? '✓' : item.status === 'current' ? '→' : '•'}
                    </span>
                    <span className={`font-bold min-w-[60px] ${item.status === 'upcoming' ? 'text-nexus-muted' : 'text-nexus-white'}`}>{item.q}</span>
                    <span className={item.status === 'upcoming' ? 'text-nexus-muted' : 'text-nexus-white'}>{item.desc}</span>
                  </FadeIn>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 7. CTA BANNER */}
      <section className="py-32 relative z-10 overflow-hidden border-t border-nexus-border">
        <div className="absolute inset-0 bg-nexus-bg z-0" />
        <div className="container mx-auto px-6 max-w-4xl relative z-10 text-center flex flex-col items-center">
          <FadeIn>
            <h2 className="font-space text-3xl md:text-[48px] font-extrabold mb-8 leading-[1.1]">Ready to put your liquidity to <span className="text-nexus-cyan">work?</span></h2>
            <Link href="#app" className="inline-flex items-center justify-center gap-3 px-[30px] py-[12px] bg-nexus-cyan text-nexus-bg font-space text-[12px] uppercase font-bold tracking-wide rounded-[4px] hover:bg-nexus-cyan/90 transition-all duration-300">
              Launch App →
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* 8. FOOTER */}
      <footer className="border-t border-nexus-border bg-nexus-bg py-8 relative z-10">
        <div className="container mx-auto px-6 max-w-7xl flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-wrap justify-center md:justify-start gap-6 font-space text-[12px] text-nexus-white opacity-60">
            {['ARBITRUM', 'CHAINLINK', 'UNISWAP', 'AAVE', 'CERTIK', 'OPENZEPPELIN'].map((partner, i) => (
              <span key={i} className="hover:text-nexus-cyan transition-colors cursor-default select-none">{partner}</span>
            ))}
          </div>
          <div className="text-nexus-muted font-space text-[10px] text-center md:text-right uppercase leading-relaxed">
            © 2025 NΞXUS PROTOCOL. OPEN SOURCE. PERMISSIONLESS.<br/>
            Not financial advice. Use at your own risk.
          </div>
        </div>
      </footer>

      {/* Tailwind specific custom animations mapped directly for Infinite Scroll */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes infinite-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .animate-infinite-scroll {
          animation: infinite-scroll 25s linear infinite;
        }
        .animate-pulse-glow {
          box-shadow: 0 0 15px -3px rgba(0, 245, 255, 0.4);
          animation: pulse-glow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 15px -3px rgba(0, 245, 255, 0.4); }
          50% { box-shadow: 0 0 25px 2px rgba(0, 245, 255, 0.6); }
        }
        .animate-spin-slow {
          animation: spin 3s linear infinite;
        }
      `}} />
    </div>
  );
}
