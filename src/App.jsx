import React, { useState, useEffect } from 'react';
import { motion, useMotionValue, useTransform, useSpring, AnimatePresence } from 'framer-motion';
import DesignWork from './DesignWork';

const Portfolio = () => {
  // Navigation links
  const navLinks = ["ABOUT", "EXPERIENCE", "PROJECTS", "DESIGN", "CONTACT"];
  
  const fadeUp = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  // --- CAROUSEL LOGIC FOR SPEAKMATE ---
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  // Array of your exact image paths
  const speakmateImages = [
    "/Screenshot 2026-05-24 165426.png", 
    "/Screenshot 2026-05-24 165319.png", 
    "/Screenshot 2026-05-24 165339.png"  
  ];
  // Auto-slide effect
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prevIndex) => 
        prevIndex === speakmateImages.length - 1 ? 0 : prevIndex + 1
      );
    }, 3000); // Changes image every 3 seconds
    return () => clearInterval(timer);
  }, [speakmateImages.length]);

  // --- MOUSE TRACKING FOR 3D PARALLAX EFFECT ---
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springConfig = { damping: 25, stiffness: 150 };
  const smoothMouseX = useSpring(mouseX, springConfig);
  const smoothMouseY = useSpring(mouseY, springConfig);

  const avatarRotateX = useTransform(smoothMouseY, [-0.5, 0.5], [15, -15]); 
  const avatarRotateY = useTransform(smoothMouseX, [-0.5, 0.5], [-15, 15]); 
  const avatarTranslateX = useTransform(smoothMouseX, [-0.5, 0.5], [-30, 30]); 
  const avatarTranslateY = useTransform(smoothMouseY, [-0.5, 0.5], [-30, 30]); 
  const textTranslateX = useTransform(smoothMouseX, [-0.5, 0.5], [20, -20]);

  const handleMouseMove = (e) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    const x = clientX / innerWidth - 0.5;
    const y = clientY / innerHeight - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans overflow-x-hidden selection:bg-purple-600 selection:text-white">
      
      {/* NAVIGATION */}
      <nav className="w-full flex justify-between items-center p-6 md:px-12 fixed top-0 z-50 mix-blend-difference text-xs font-bold tracking-widest uppercase">
        <a href="#about" className="font-['Inter'] text-base tracking-normal">S KUSUM</a>
        <div className="hidden md:flex gap-8">
          {navLinks.map((link) => (
            <a key={link} href={`#${link.toLowerCase()}`} className="hover:text-purple-400 transition-colors">
              {link}
            </a>
          ))}
        </div>
        <button className="bg-purple-600 hover:bg-purple-500 text-white px-6 py-2 rounded-full transition-all hover:scale-105 text-sm">
          HIRE ME
        </button>
      </nav>

      {/* HERO SECTION WITH 3D PARALLAX */}
      <section 
        id="about" 
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative h-screen flex flex-col items-center justify-center overflow-hidden [perspective:1000px]"
      >
        <motion.h1 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          style={{ x: textTranslateX }}
          className="text-[16vw] font-[Anton] leading-none tracking-tight uppercase text-center text-white/95 z-0 whitespace-nowrap pointer-events-none"
        >
          HI, I'M S KUSUM
        </motion.h1>

        <motion.div 
          style={{ rotateX: avatarRotateX, rotateY: avatarRotateY, x: avatarTranslateX, y: avatarTranslateY }}
          className="absolute z-10 w-[300px] md:w-[450px] mt-10 md:mt-20 pointer-events-none"
        >
          <motion.div animate={{ y: [-10, 10, -10] }} transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }} className="w-full h-full relative">
            <div className="absolute inset-0 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
            <img src="/ai-girl-3d-icon-png-download-jpg-13867561.webp" alt="S Kusum Profile" className="relative w-full h-auto object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.8)]" />
          </motion.div>
        </motion.div>
        
        <p className="absolute bottom-10 text-sm font-medium tracking-widest uppercase text-gray-400 z-20 animate-bounce pointer-events-none">
          Scroll to explore
        </p>
      </section>

      {/* ABOUT ME SECTION */}
      <section className="relative py-32 px-6 md:px-20 flex flex-col items-center justify-center text-center max-w-5xl mx-auto">
        <motion.div animate={{ y: [-10, 10, -10], rotate: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 4 }} className="absolute left-0 md:left-10 top-20 text-6xl drop-shadow-2xl z-0 opacity-40 md:opacity-100">🌸</motion.div>
        <motion.div animate={{ y: [10, -10, 10], rotate: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 5 }} className="absolute right-0 md:right-10 bottom-20 text-6xl drop-shadow-2xl z-0 opacity-40 md:opacity-100">🧊</motion.div>

        <div className="relative z-10 bg-[#050505]/60 backdrop-blur-sm p-4 rounded-3xl">
          <motion.h2 variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-6xl md:text-[8vw] font-[Anton] uppercase tracking-wide mb-8 drop-shadow-lg">
            About Me
          </motion.h2>
          <motion.p variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-lg md:text-2xl text-gray-300 font-['Inter'] leading-relaxed max-w-3xl">
            With a foundation in full-stack development and an MSc in Artificial Intelligence & Machine Learning, I specialize in crafting intelligent systems and responsive digital experiences. I love bridging the gap between complex neural architectures and highly engaging, creative user interfaces. Let's build something extraordinary together!
          </motion.p>
        </div>
      </section>

      {/* EXPERIENCE SECTION */}
      <section id="experience" className="py-24 px-6 md:px-20 bg-[#0a0a0a]">
        <motion.h2 variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-6xl md:text-[6vw] font-[Anton] uppercase text-center mb-20">Experience</motion.h2>
        <div className="max-w-4xl mx-auto space-y-12">
           <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="flex flex-col md:flex-row gap-6 md:gap-12 items-start border-b border-white/10 pb-12">
            <h3 className="text-5xl md:text-7xl font-[Anton] text-purple-500">01</h3>
            <div>
              <h4 className="text-3xl font-bold uppercase tracking-tight mb-2">Web Developer Intern</h4>
              <p className="text-xl text-gray-400 mb-4">HAL (Hindustan Aerospace Limited)</p>
              <p className="text-gray-400 leading-relaxed font-['Inter']">Gained exposure to PLM networking and organizational cybersecurity measures while building and maintaining responsive internal web platforms.</p>
            </div>
          </motion.div>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="flex flex-col md:flex-row gap-6 md:gap-12 items-start border-b border-white/10 pb-12">
            <h3 className="text-5xl md:text-7xl font-[Anton] text-orange-500">02</h3>
            <div>
              <h4 className="text-3xl font-bold uppercase tracking-tight mb-2">Web Developer Intern</h4>
              <p className="text-xl text-gray-400 mb-4">Gauravgo Pvt Ltd</p>
              <p className="text-gray-400 leading-relaxed font-['Inter']">Managed end-to-end deployment workflows, including web hosting configuration, and optimized site performance through front-end feature implementation.</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section id="projects" className="py-32 px-6 md:px-20">
        <motion.h2 variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-6xl md:text-[6vw] font-[Anton] uppercase text-center mb-20">Projects</motion.h2>

        <div className="max-w-5xl mx-auto flex flex-col gap-10">
          
          {/* Project 1: SPEAKMATE (WITH CAROUSEL) */}
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="border-2 border-white/10 rounded-[2.5rem] p-6 md:p-8 bg-[#0a0a0a] group hover:border-white/30 transition-all duration-500">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
              <div className="flex items-center gap-6">
                <span className="text-5xl md:text-6xl font-[Anton] text-white/30 group-hover:text-orange-500 transition-colors">01</span>
                <div>
                  <h4 className="text-xs font-bold tracking-widest text-white/50 uppercase mb-1 font-['Inter']">Multimodal AI / NLP</h4>
                  <h3 className="text-2xl md:text-3xl font-bold uppercase tracking-tight">SpeakMate Coach</h3>
                </div>
              </div>
              <a 
                href="https://github.com/Kusum004/Multi-modal-ai-coach-.git" 
                target="_blank" 
                rel="noopener noreferrer"
                className="border border-white/30 rounded-full px-6 py-3 text-xs font-bold tracking-widest uppercase hover:bg-white hover:text-black transition-colors shrink-0"
              >
                Source Code
              </a>
            </div>
            
            {/* The Image Carousel Container */}
            <div className="w-full aspect-video md:aspect-[21/9] rounded-[1.5rem] overflow-hidden bg-white/5 relative">
              <AnimatePresence mode="wait">
                <motion.img 
                  key={currentImageIndex}
                  src={speakmateImages[currentImageIndex]} 
                  alt={`SpeakMate Interface ${currentImageIndex + 1}`}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                  className="absolute inset-0 w-full h-full object-cover object-top"
                />
              </AnimatePresence>
              
              {/* Carousel Indicators (The little dots at the bottom) */}
              <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 z-20">
                {speakmateImages.map((_, index) => (
                  <button 
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`w-2 h-2 rounded-full transition-all ${index === currentImageIndex ? 'bg-orange-500 w-6' : 'bg-white/50 hover:bg-white'}`}
                  />
                ))}
              </div>
            </div>
          </motion.div>

         {/* Project 2: AI AD RECOMMENDER */}
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="border-2 border-white/10 rounded-[2.5rem] p-6 md:p-8 bg-[#0a0a0a] group hover:border-white/30 transition-all duration-500">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
              <div className="flex items-center gap-6">
                <span className="text-5xl md:text-6xl font-[Anton] text-white/30 group-hover:text-blue-500 transition-colors">02</span>
                <div>
                  <h4 className="text-xs font-bold tracking-widest text-white/50 uppercase mb-1 font-['Inter']">Collaborative Filtering / LSTM</h4>
                  <h3 className="text-2xl md:text-3xl font-bold uppercase tracking-tight">AI Ad Recommender</h3>
                </div>
              </div>
              <a href="https://github.com/Kusum004/AI-AD-Recommender.git" target="_blank" rel="noopener noreferrer" className="border border-white/30 rounded-full px-6 py-3 text-xs font-bold tracking-widest uppercase hover:bg-white hover:text-black transition-colors shrink-0">
                Source Code
              </a>
            </div>
      
          </motion.div>

{/* Project 3: SPECTRACOLOR  */}
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="border-2 border-white/10 rounded-[2.5rem] p-6 md:p-8 bg-[#0a0a0a] group hover:border-white/30 transition-all duration-500">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
              <div className="flex items-center gap-6">
                <span className="text-5xl md:text-6xl font-[Anton] text-white/30 group-hover:text-purple-500 transition-colors">03</span>
                <div>
                  <h4 className="text-xs font-bold tracking-widest text-white/50 uppercase mb-1 font-['Inter']">AI / Computer Vision</h4>
                  <h3 className="text-2xl md:text-3xl font-bold uppercase tracking-tight">SpectraColor</h3>
                </div>
              </div>
              <button className="border border-white/30 rounded-full px-6 py-3 text-xs font-bold tracking-widest uppercase hover:bg-white hover:text-black transition-colors shrink-0">
                On Progress
              </button>
            </div>
            <div className="w-full aspect-video md:aspect-[21/9] rounded-[1.5rem] overflow-hidden bg-white/5">
              <img src="\360_F_101974188_JmL9UeRv9Vr5Xgy2mLYDy0p1cCKvixes.jpg" alt="SpectraColor" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" />
            </div>
          </motion.div>

        {/* DESIGN WORK (event posters) */}
        <DesignWork />

        {/* FUN MINI PROJECTS */}
      <section className="py-24 px-6 md:px-20">
        <h2 className="text-4xl md:text-5xl font-[Anton] uppercase text-center mb-16">Fun Snippets</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          
          {/* Project 1 */}
          <div className="border border-white/10 rounded-3xl p-6 bg-[#0a0a0a] hover:border-purple-500/50 transition-colors">
            <h3 className="text-xl font-bold mb-4">BeeStitch</h3>
            <p className="text-gray-400 mb-6 text-sm font-['Inter']">A fun, interactive web experiment.</p>
            <a href="https://velvety-bienenstitch-8a3285.netlify.app" target="_blank" rel="noopener noreferrer" className="text-purple-400 font-bold hover:underline">View Live →</a>
          </div>

          {/* Project 2 */}
          <div className="border border-white/10 rounded-3xl p-6 bg-[#0a0a0a] hover:border-purple-500/50 transition-colors">
            <h3 className="text-xl font-bold mb-4">Chappie Robot</h3>
            <p className="text-gray-400 mb-6 text-sm font-['Inter']">A playful robot interface experiment.</p>
            <a href="https://chappierobot.netlify.app" target="_blank" rel="noopener noreferrer" className="text-purple-400 font-bold hover:underline">View Live →</a>
          </div>

          {/* Project 3 */}
          <div className="border border-white/10 rounded-3xl p-6 bg-[#0a0a0a] hover:border-purple-500/50 transition-colors">
            <h3 className="text-xl font-bold mb-4">Travel Journal</h3>
            <p className="text-gray-400 mb-6 text-sm font-['Inter']">A classic React-based travel log app.</p>
            <a href="https://travel-journal-using-cra.netlify.app" target="_blank" rel="noopener noreferrer" className="text-purple-400 font-bold hover:underline">View Live →</a>
          </div>

        </div>
      </section>

      {/* DEEP LEARNING PRACTICE LOG */}
      <section className="py-24 px-6 md:px-20 bg-[#050505]">
        <div className="max-w-4xl mx-auto border border-purple-500/30 rounded-[2.5rem] p-10 bg-purple-900/5 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="text-4xl font-[Anton] uppercase mb-4">Deep Learning Practice</h2>
            <p className="text-gray-300 font-['Inter'] mb-6">Continuous practice log of neural network architectures, optimization techniques, and tensor manipulations.</p>
            <a href="https://github.com/Kusum004/Deep-Learning" target="_blank" className="bg-purple-600 hover:bg-purple-500 px-8 py-3 rounded-full font-bold transition-transform hover:scale-105 inline-block">
              View GitHub Practice Log
            </a>
          </div>
          <div className="text-[100px]">🧠</div>
        </div>
      </section>


          
          {/* CONTACT SECTION */}
      <section id="contact" className="py-32 px-6 md:px-20 border-t border-white/10">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row gap-16 items-center">
          
          {/* Left Side: Bold CTA */}
          <div className="flex-1">
            <h2 className="text-6xl md:text-[6vw] font-[Anton] uppercase leading-none mb-6">
              Let's <br/> Collaborate
            </h2>
            <p className="text-gray-400 text-lg font-['Inter'] mb-8">
              Got a project in mind or just want to chat about AI research? My inbox is always open.
            </p>
            <a href="mailto:kusumgajare2004@gmail.com" className="text-2xl md:text-3xl font-bold hover:text-purple-400 transition-colors underline decoration-purple-600 underline-offset-8">
              kusumgajare2004@gmail.com
            </a>
          </div>

          {/* Right Side: Simple Contact Info / Socials */}
          <div className="flex-1 w-full space-y-8">
            <div className="flex flex-col gap-4">
              <h4 className="text-xs font-bold tracking-widest uppercase text-white/50">Social</h4>
              <div className="flex gap-6">
                <a href="https://github.com/Kusum004" target="_blank" className="text-xl hover:text-purple-400">GitHub</a>
                <a href="https://www.linkedin.com/in/s-kusum-9a0296219" target="_blank" className="text-xl hover:text-purple-400">LinkedIn</a>
              </div>
            </div>
            
            <div className="flex flex-col gap-4">
              <h4 className="text-xs font-bold tracking-widest uppercase text-white/50">Location</h4>
              <p className="text-xl">Bengaluru, Karnataka, India</p>
            </div>
          </div>
        </div>
      </section>
        </div>
      </section>

    </div>
    
  );
};

export default Portfolio;