import { useState } from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { BlurText } from './components/BlurText';
import { LoadingScreen } from './components/LoadingScreen';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>

      <div
        className="relative min-h-screen w-full overflow-hidden bg-black font-body"
        style={{ opacity: isLoading ? 0 : 1, transition: "opacity 0.5s ease-out" }}
      >
        {/* Background Video Layer */}
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            poster="/images/hero_bg.jpeg"
            className="h-full w-full object-cover"
          >
            <source
              src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260306_115329_5e00c9c5-4d69-49b7-94c3-9c31c60bb644.mp4"
              type="video/mp4"
            />
          </video>
          <div className="absolute inset-0 bg-black/5" />
        </div>

        {/* Content Layer */}
        <div className="relative z-10 flex min-h-screen flex-col">
          {/* Navbar */}
          <nav className="fixed left-0 right-0 top-4 z-50 px-8 lg:px-16 flex items-center justify-between">
            <div className="h-12 w-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center">
              {/* Logo placeholder */}
              <span className="text-white font-heading font-bold italic text-xl">S</span>
            </div>

            <div className="hidden lg:flex liquid-glass rounded-full items-center p-1.5">
              <a href="#" className="px-3 py-2 text-sm font-medium text-foreground/90 font-body transition-colors hover:text-white">Home</a>
              <a href="#" className="px-3 py-2 text-sm font-medium text-foreground/90 font-body transition-colors hover:text-white">Voyages</a>
              <a href="#" className="px-3 py-2 text-sm font-medium text-foreground/90 font-body transition-colors hover:text-white">Worlds</a>
              <a href="#" className="px-3 py-2 text-sm font-medium text-foreground/90 font-body transition-colors hover:text-white">Innovation</a>
              <a href="#" className="px-3 py-2 text-sm font-medium text-foreground/90 font-body transition-colors hover:text-white mr-1">Plan Launch</a>
              <button className="flex items-center gap-1.5 bg-white text-black rounded-full px-3.5 py-1.5 text-sm font-medium font-body transition-transform hover:scale-105">
                Claim a Spot <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>

            {/* Mobile menu spacer/trigger could go here */}
            <div className="lg:hidden h-12 w-12"></div>
          </nav>

          {/* Main Hero Content */}
          <main className="flex-1 flex flex-col items-center justify-center text-center px-4 pt-24">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="liquid-glass rounded-full p-1 mb-2 flex items-center"
            >
              <span className="bg-white text-black rounded-full px-3 py-1 text-xs font-semibold font-body mr-3">New</span>
              <span className="text-sm text-foreground/90 pr-3 font-body">Maiden Crewed Voyage to Mars Arrives 2026</span>
            </motion.div>

            <BlurText
              text="Venture Past Our Sky Across the Universe"
              className="text-6xl md:text-7xl lg:text-[5.5rem] font-heading italic text-foreground leading-[0.8] max-w-2xl justify-center tracking-[-4px]"
              delay={100}
              animateBy="words"
              direction="bottom"
            />

            <motion.p
              initial={{ filter: 'blur(10px)', opacity: 0, y: 20 }}
              animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="mt-1 text-sm md:text-base text-white max-w-2xl font-body font-light leading-tight"
            >
              Discover the universe in ways once unimaginable. Our pioneering vessels and breakthrough engineering bring deep-space exploration within reach—secure and extraordinary.
            </motion.p>

            <motion.div
              initial={{ filter: 'blur(10px)', opacity: 0, y: 20 }}
              animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.1 }}
              className="flex items-center gap-6 mt-4"
            >
              <button className="liquid-glass-strong rounded-full px-5 py-2.5 text-sm font-medium text-foreground font-body flex items-center gap-2 group transition-transform hover:scale-105">
                Start Your Voyage <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
              <button className="text-white text-sm font-medium font-body flex items-center gap-2 transition-colors hover:text-white/80 group">
                View Liftoff <Play className="h-4 w-4 fill-current transition-transform group-hover:scale-110" />
              </button>
            </motion.div>
          </main>

          {/* Partners Bar */}
          <footer className="flex flex-col items-center gap-4 pb-8">
            <div className="liquid-glass rounded-full px-3.5 py-1 text-xs font-medium text-white font-body">
              Collaborating with top aerospace pioneers globally
            </div>
            <div className="flex flex-wrap justify-center items-center gap-12 md:gap-16">
              {['Aeon', 'Vela', 'Apex', 'Orbit', 'Zeno'].map((partner) => (
                <span key={partner} className="text-2xl md:text-3xl font-heading italic text-white tracking-tight opacity-80 hover:opacity-100 transition-opacity">
                  {partner}
                </span>
              ))}
            </div>
          </footer>
        </div>
      </div>
    </>
  );
}

export default App;
