import React from 'react';

const projectsData = [
  {
    id: 1,
    title: "Truee Luxury",
    description: "An ultra-premium e-commerce platform for high-end audio brands like Marshall, Sonos, and Devialet. Features smooth checkout flows and immersive product showcases.",
    tech: ["React.js", "Tailwind CSS", "Node.js", "MongoDB"],
    link: "#", // Yahan apna live link dal dena
    github: "#", // Yahan github link
    color: "from-orange-500/20 to-red-500/5",
  },
  {
    id: 2,
    title: "AI Gurukul",
    description: "An innovative online platform for AI education. Designed interactive landing pages and comprehensive student dashboards for a seamless learning experience.",
    tech: ["React.js", "Tailwind CSS", "GSAP"],
    link: "#",
    github: "#",
    color: "from-blue-500/20 to-cyan-500/5",
  },
  {
    id: 3,
    title: "Siteflow.in",
    description: "A premium, modern landing page for a creative digital agency. Built with a focus on buttery-smooth animations, high-fidelity layouts, and Awwwards-level design.",
    tech: ["React.js", "Tailwind CSS", "Framer Motion"],
    link: "#",
    github: "#",
    color: "from-purple-500/20 to-pink-500/5",
  }
];

const Projects = () => {
  return (
    <section className="py-24 px-6 md:px-12 relative z-10" id="projects">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Heading */}
        <div data-aos="fade-up" className="mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">
            Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-200 to-gray-600">Work</span>
          </h2>
          <div className="h-[1px] w-full bg-gradient-to-r from-gray-800 to-transparent"></div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectsData.map((project, index) => (
            <div 
              key={project.id} 
              data-aos="fade-up" 
              data-aos-delay={index * 150} // Har card thodi der baad aayega
              className="group relative p-[1px] rounded-3xl overflow-hidden bg-gradient-to-b from-gray-800 to-gray-900 hover:from-gray-600 hover:to-gray-800 transition-all duration-500"
            >
              <div className="relative h-full bg-[#0a0a0a] rounded-[23px] p-8 flex flex-col overflow-hidden">
                
                {/* Background Glow inside Card */}
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${project.color} blur-[50px] transition-all duration-500 group-hover:scale-150 group-hover:opacity-70 opacity-30`}></div>

                {/* Project Content */}
                <h3 className="text-2xl font-bold text-white mb-3 z-10 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-400 transition-all">
                  {project.title}
                </h3>
                
                <p className="text-gray-400 text-sm leading-relaxed mb-6 z-10 flex-grow">
                  {project.description}
                </p>

                {/* Tech Stack Tags */}
                <div className="flex flex-wrap gap-2 mb-8 z-10">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="text-xs font-medium px-3 py-1 bg-white/5 border border-white/10 rounded-full text-gray-300">
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Buttons */}
                <div className="flex gap-4 z-10 mt-auto">
                  <a href={project.link} className="text-sm font-semibold text-white border-b border-transparent hover:border-white transition-all">
                    Live Demo ↗
                  </a>
                  <a href={project.github} className="text-sm font-medium text-gray-500 hover:text-white transition-all">
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Projects;