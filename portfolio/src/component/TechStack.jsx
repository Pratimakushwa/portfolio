import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const TechStack = () => {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const itemsRef = useRef([]);

  const techData = [
    {
      no: "01",
      title: "Frontend Engineering",
      text: "React.js, JavaScript, Tailwind CSS, HTML5, CSS3, responsive UI development.",
    },
    {
      no: "02",
      title: "Backend Development",
      text: "Node.js, Express.js, REST APIs and scalable backend application development.",
    },
    {
      no: "03",
      title: "Database Design",
      text: "MongoDB, MySQL, data modeling, queries and application database integration.",
    },
    {
      no: "04",
      title: "Tools & Deployment",
      text: "Git, GitHub, Postman, Vite, VS Code, Vercel and modern development workflows.",
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headingRef.current,
        {
          opacity: 0,
          y: 50,
          scale: 0.95,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
          },
        }
      );

      gsap.fromTo(
        itemsRef.current,
        {
          opacity: 0,
          y: 45,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 60%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="
        relative min-h-screen overflow-hidden
        bg-[#F7F4EE]
        px-6 py-8
        lg:flex lg:items-center
        lg:px-[7%]
      "
    >
      {/* Grid */}
      <div
        className="
          pointer-events-none absolute inset-0
          opacity-[0.035]
          [background-image:linear-gradient(#000_1px,transparent_1px),linear-gradient(90deg,#000_1px,transparent_1px)]
          [background-size:42px_42px]
        "
      />

      {/* Soft glows */}
      <div className="absolute -left-40 top-20 h-[400px] w-[400px] rounded-full bg-orange-200/25 blur-[110px]" />

      <div className="absolute -right-40 bottom-10 h-[430px] w-[430px] rounded-full bg-violet-200/25 blur-[120px]" />

      <div className="relative z-10 mx-auto w-full max-w-[1350px]">

        {/* Heading */}
        <div
          ref={headingRef}
          className="mb-20 text-center"
        >
          <p
            className="
              mb-2 text-[11px] font-bold
              uppercase tracking-[0.28em]
              text-[#E88732]
            "
          >
            My Expertise
          </p>

          <h2
            className="
              text-[55px] font-black
              leading-[0.9]
              tracking-[-0.055em]
              text-[#222]
              sm:text-[72px]
              lg:text-[84px]
            "
          >
            TECH STACK
          </h2>

          <h3
            className="
              -mt-2 text-[48px]
              leading-none
              text-[#E88732]
              sm:text-[58px]
            "
            style={{
              fontFamily: "'Brush Script MT', 'Segoe Script', cursive",
              transform: "rotate(-3deg)",
            }}
          >
            Expertise
          </h3>
        </div>

        {/* Tech Grid */}
        <div className="grid gap-x-20 gap-y-14 lg:grid-cols-2">
          {techData.map((item, index) => (
            <div
              key={item.no}
              ref={(el) => (itemsRef.current[index] = el)}
              className="
                group flex gap-6
                rounded-[28px]
                border border-transparent
                p-5
                transition-all duration-500
                hover:-translate-y-2
                hover:border-[#E88732]/20
                hover:bg-white/70
                hover:shadow-[0_20px_60px_rgba(60,45,25,0.08)]
              "
            >
              {/* Number */}
              <div
                className="
                  min-w-[78px]
                  text-[64px] font-black
                  leading-none
                  text-transparent
                  transition duration-500
                  [-webkit-text-stroke:1.5px_#CBC4BA]
                  group-hover:[-webkit-text-stroke:1.5px_#E88732]
                "
              >
                {item.no}
              </div>

              {/* Content */}
              <div className="pt-1">
                <h3
                  className="
                    text-[22px] font-black
                    tracking-[-0.025em]
                    text-[#24211E]
                    transition duration-300
                    group-hover:text-[#E88732]
                  "
                >
                  {item.title}
                </h3>

                <p
                  className="
                    mt-3 max-w-[470px]
                    text-[14px] leading-7
                    text-[#77716B]
                  "
                >
                  {item.text}
                </p>

                {/* orange line */}
                <div
                  className="
                    mt-5 h-[2px] w-0
                    bg-[#E88732]
                    transition-all duration-500
                    group-hover:w-20
                  "
                />
              </div>
            </div>
          ))}
        </div>

        {/* Bottom decoration */}
        <div className="mt-20 flex justify-center">
          <div className="flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-[#E88732]" />

            <svg
              width="52"
              height="18"
              viewBox="0 0 52 18"
              fill="none"
            >
              <path
                d="M1 10C7 10 7 2 13 2C19 2 19 16 25 16C31 16 31 2 37 2C43 2 43 13 51 13"
                stroke="#E88732"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechStack;