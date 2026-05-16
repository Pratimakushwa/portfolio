import React, { useEffect, useRef, useState } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import gsap from 'gsap';

// Projects Data
const projectsData = [
  {
    id: 1,
    title: "Truee Luxury",
    description: "An ultra-premium e-commerce platform for high-end audio brands like Marshall, Sonos, and Devialet. Features smooth checkout flows and immersive product showcases.",
    tech: ["React.js", "Tailwind CSS", "Node.js", "MongoDB"],
    link: "https://ecommerce-jauo.vercel.app/", 
    github: "https://github.com/Pratimakushwa/", 
    color: "from-orange-500/20 to-red-500/5",
  },
  {
    id: 2,
    title: "AI Gurukul",
    description: "An innovative online platform for AI education. Designed interactive landing pages and comprehensive student dashboards for a seamless learning experience.",
    tech: ["React.js", "Tailwind CSS", "GSAP"],
    link: "https://aigurukl.com/",
    github: "https://github.com/Pratimakushwa/",
    color: "from-blue-500/20 to-cyan-500/5",
  },
  {
    id: 3,
    title: "Nitcon",
    description: "A premium, modern landing page for a creative digital agency. Built with a focus on buttery-smooth animations, high-fidelity layouts, and Awwwards-level design.",
    tech: ["React.js", "Tailwind CSS", "Framer Motion"],
    link: "",
    github: "https://github.com/Pratimakushwa/",
    color: "from-purple-500/20 to-pink-500/5",
  }
];

// Education & Experience Data
const educationData = [
  {
    id: 1,
    year: "Present",
    title: "Developer Intern",
    institution: "IT Company",
    description: "Working as a developer intern, gaining real-world industry experience. Building and optimizing modern web applications and collaborating on live tech projects."
  },
  {
    id: 2,
    year: "Present (8th Semester)",
    title: "B.Tech",
    institution: "Radharaman  Engineering College, Bhopal",
    description: "Pursuing my Bachelor of Technology degree. Focusing on advanced computer science concepts, full-stack development, and scalable software architecture."
  },
  {
    id: 3,
    year: "Schooling",
    title: "10th & 12th (Higher Secondary)",
    institution: "Higher Secondary School, Majhigawan, Rewa",
    description: "Built a strong foundation in academics with a focus on logic and science, which sparked my passion for technology and coding."
  }
];

function App() {
  const textRef = useRef(null);
  const cursorRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    // 1. Initialize AOS
    AOS.init({ duration: 1000, once: true, easing: 'ease-out-cubic' });

    // 2. Hero GSAP Animation
    gsap.fromTo(
      textRef.current.children,
      { y: 60, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, stagger: 0.2, ease: "power4.out", delay: 0.3 }
    );

    // 3. Custom Cursor Logic (Smooth Follow)
    const moveCursor = (e) => {
      gsap.to(cursorRef.current, {
        x: e.clientX - 16, // Center the cursor (32px width / 2)
        y: e.clientY - 16,
        duration: 0.3,
        ease: "power2.out"
      });
    };
    window.addEventListener("mousemove", moveCursor);

    // 4. Scroll Progress Bar Logic
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollTop;
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scroll = `${totalScroll / windowHeight}`;
      setScrollProgress(scroll);
    };
    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div className="bg-[#050505] text-white min-h-screen font-sans selection:bg-purple-500 selection:text-white overflow-hidden relative">
      
      {/* EFFECT 1: Scroll Progress Bar (Top) */}
      <div 
        className="fixed top-0 left-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 z-[9999] transition-all duration-75"
        style={{ width: `${scrollProgress * 100}%` }}
      ></div>

      {/* EFFECT 2: Custom Glowing Cursor (Only visible on desktop) */}
      <div 
        ref={cursorRef} 
        className="hidden md:block fixed top-0 left-0 w-8 h-8 border-2 border-purple-500/50 rounded-full pointer-events-none z-[9999] shadow-[0_0_15px_rgba(168,85,247,0.5)] backdrop-blur-sm bg-white/5"
      >
        <div className="absolute top-1/2 left-1/2 w-1.5 h-1.5 bg-white rounded-full transform -translate-x-1/2 -translate-y-1/2 shadow-[0_0_10px_white]"></div>
      </div>

      {/* ========== HERO SECTION (UPGRADED) ========== */}
      <section className="min-h-screen flex items-center justify-center relative">
        <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-purple-600/20 rounded-full filter blur-[120px] mix-blend-screen animate-pulse" style={{ animationDuration: '6s' }}></div>
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-blue-600/20 rounded-full filter blur-[120px] mix-blend-screen animate-pulse" style={{ animationDuration: '8s' }}></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px]"></div>

        <div ref={textRef} className="z-10 text-center px-4 flex flex-col items-center">
         

          <h1 className="text-6xl md:text-8xl lg:text-8xl font-extrabold tracking-tighter mb-6 text-transparent bg-clip-text bg-gradient-to-b from-white via-gray-200 to-gray-600 drop-shadow-[0_0_30px_rgba(255,255,255,0.1)]">
            Pratima<br />Kushwaha
          </h1>

          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mb-12 font-light leading-relaxed">
            Crafting ultra-premium, modern web experiences. <br className="hidden md:block" /> Bringing ideas to life with code and creativity.
          </p>

          <a href="#projects" className="group relative inline-flex items-center justify-center overflow-hidden rounded-full p-4 px-8 font-medium text-white border border-white/10 bg-[#0a0a0a] shadow-[0_0_30px_rgba(255,255,255,0.05)] transition-all hover:border-white/30 hover:shadow-[0_0_40px_rgba(168,85,247,0.4)] hover:scale-105 duration-300">
            <span className="relative z-10 tracking-wide">Explore Projects</span>
            <div className="absolute inset-0 flex h-full w-full justify-center [transform:skew(-12deg)_translateX(-150%)] group-hover:duration-1000 group-hover:[transform:skew(-12deg)_translateX(150%)]">
              <div className="relative h-full w-8 bg-white/20"></div>
            </div>
          </a>
        </div>
      </section>

      {/* ========== ABOUT ME SECTION ========== */}
      <section className="py-24 px-6 md:px-12 relative z-10 bg-[#0a0a0a]" id="about">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div data-aos="fade-right" className="relative group mx-auto lg:mx-0 max-w-sm w-full">
            <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-blue-600 rounded-3xl blur opacity-25 group-hover:opacity-75 transition duration-500"></div>
            <div className="relative rounded-3xl overflow-hidden aspect-[4/5] bg-gray-900 border border-gray-800">
               <img src="img.png" alt="Pratima Kushwaha" className="object-cover w-full h-full grayscale group-hover:grayscale-0 transition duration-700 ease-in-out transform group-hover:scale-105" />
            </div>
          </div>
          <div data-aos="fade-left">
            <h2 className="text-4xl md:text-5xl font-extrabold mb-6 tracking-tight">
              About <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-500">Me</span>
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-6 font-light">
              Hi, I'm Pratima. I'm a web developer focused on building scalable, ultra-premium frontend and full-stack applications. I love blending clean code with high-end, futuristic designs to build websites that don't just function, but feel luxurious.
            </p>
            <p className="text-gray-400 text-lg leading-relaxed mb-10 font-light">
              My expertise lies in the MERN stack—React.js, Node.js, and MongoDB—along with Tailwind CSS. I'm passionate about high-fidelity animations and interactive elements using tools like GSAP to create 'Awwwards-winning' web experiences.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
              <div className="p-4 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-sm">
                <h4 className="text-white font-bold text-xl mb-1">Frontend</h4>
                <p className="text-gray-500 text-xs uppercase tracking-widest">React & Tailwind</p>
              </div>
              <div className="p-4 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-sm">
                <h4 className="text-white font-bold text-xl mb-1">Backend</h4>
                <p className="text-gray-500 text-xs uppercase tracking-widest">Node & Mongo</p>
              </div>
              <div className="p-4 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-sm sm:col-span-1 col-span-2">
                <h4 className="text-white font-bold text-xl mb-1">Animations</h4>
                <p className="text-gray-500 text-xs uppercase tracking-widest">GSAP & Framer</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== EXPERIENCE SECTION ========== */}
      <section className="py-24 px-6 md:px-12 relative z-10 bg-[#050505]" id="experience">
        <div className="max-w-7xl mx-auto">
          <div data-aos="fade-up" className="mb-16 text-center md:text-left">
            <h2 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">
              My <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Journey</span>
            </h2>
            <div className="h-[1px] w-full max-w-2xl bg-gradient-to-r from-gray-800 to-transparent"></div>
          </div>
          <div className="max-w-3xl space-y-10">
            {educationData.map((item, index) => (
              <div key={item.id} data-aos="fade-up" data-aos-delay={index * 150} className="relative pl-8 md:pl-10 before:content-[''] before:absolute before:left-[-5px] before:top-2 before:w-3 before:h-3 before:bg-gradient-to-r before:from-purple-500 before:to-blue-500 before:rounded-full before:shadow-[0_0_10px_rgba(168,85,247,0.8)] border-l border-gray-800">
                <span className="text-purple-400 text-sm font-bold tracking-widest uppercase mb-2 block">{item.year}</span>
                <h4 className="text-2xl font-bold text-white mb-1">{item.title}</h4>
                <span className="text-gray-500 text-sm mb-4 block font-medium">{item.institution}</span>
                <p className="text-gray-400 text-base leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== PROJECTS SECTION ========== */}
      <section className="py-24 px-6 md:px-12 relative z-10 bg-[#0a0a0a]" id="projects">
        <div className="max-w-7xl mx-auto">
          <div data-aos="fade-up" className="mb-16">
            <h2 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">
              Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-200 to-gray-600">Work</span>
            </h2>
            <div className="h-[1px] w-full bg-gradient-to-r from-gray-800 to-transparent"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projectsData.map((project, index) => (
              <div key={project.id} data-aos="fade-up" data-aos-delay={index * 150} className="group relative p-[1px] rounded-3xl overflow-hidden bg-gradient-to-b from-gray-800 to-gray-900 hover:from-gray-600 hover:to-gray-800 transition-all duration-500">
                <div className="relative h-full bg-[#0a0a0a] rounded-[23px] p-8 flex flex-col overflow-hidden">
                  <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${project.color} blur-[50px] transition-all duration-500 group-hover:scale-150 group-hover:opacity-70 opacity-30`}></div>
                  <h3 className="text-2xl font-bold text-white mb-3 z-10 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-400 transition-all">{project.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed mb-6 z-10 flex-grow">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-8 z-10">
                    {project.tech.map((tech, i) => (
                      <span key={i} className="text-xs font-medium px-3 py-1 bg-white/5 border border-white/10 rounded-full text-gray-300">{tech}</span>
                    ))}
                  </div>
                  <div className="flex gap-4 z-10 mt-auto">
                    <a href={project.link} className="text-sm font-semibold text-white border-b border-transparent hover:border-white transition-all">Live Demo ↗</a>
                    <a href={project.github} className="text-sm font-medium text-gray-500 hover:text-white transition-all">GitHub</a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}

export default App;











// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <section id="center">
//         <div className="hero">
//           <img src={heroImg} className="base" width="170" height="179" alt="" />
//           <img src={reactLogo} className="framework" alt="React logo" />
//           <img src={viteLogo} className="vite" alt="Vite logo" />
//         </div>
//         <div>
//           <h1>Get started</h1>
//           <p>
//             Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
//           </p>
//         </div>
//         <button
//           type="button"
//           className="counter"
//           onClick={() => setCount((count) => count + 1)}
//         >
//           Count is {count}
//         </button>
//       </section>

//       <div className="ticks"></div>

//       <section id="next-steps">
//         <div id="docs">
//           <svg className="icon" role="presentation" aria-hidden="true">
//             <use href="/icons.svg#documentation-icon"></use>
//           </svg>
//           <h2>Documentation</h2>
//           <p>Your questions, answered</p>
//           <ul>
//             <li>
//               <a href="https://vite.dev/" target="_blank">
//                 <img className="logo" src={viteLogo} alt="" />
//                 Explore Vite
//               </a>
//             </li>
//             <li>
//               <a href="https://react.dev/" target="_blank">
//                 <img className="button-icon" src={reactLogo} alt="" />
//                 Learn more
//               </a>
//             </li>
//           </ul>
//         </div>
//         <div id="social">
//           <svg className="icon" role="presentation" aria-hidden="true">
//             <use href="/icons.svg#social-icon"></use>
//           </svg>
//           <h2>Connect with us</h2>
//           <p>Join the Vite community</p>
//           <ul>
//             <li>
//               <a href="https://github.com/vitejs/vite" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#github-icon"></use>
//                 </svg>
//                 GitHub
//               </a>
//             </li>
//             <li>
//               <a href="https://chat.vite.dev/" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#discord-icon"></use>
//                 </svg>
//                 Discord
//               </a>
//             </li>
//             <li>
//               <a href="https://x.com/vite_js" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#x-icon"></use>
//                 </svg>
//                 X.com
//               </a>
//             </li>
//             <li>
//               <a href="https://bsky.app/profile/vite.dev" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#bluesky-icon"></use>
//                 </svg>
//                 Bluesky
//               </a>
//             </li>
//           </ul>
//         </div>
//       </section>

//       <div className="ticks"></div>
//       <section id="spacer"></section>
//     </>
//   )
// }

// export default App
