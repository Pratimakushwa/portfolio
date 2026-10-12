import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Experience = () => {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const itemsRef = useRef([]);

  const [flipped, setFlipped] = useState(false);

  // AUTO FLIP
  useEffect(() => {
    const interval = setInterval(() => {
      setFlipped((prev) => !prev);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  // PAGE ANIMATION
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headingRef.current,
        {
          opacity: 0,
          y: 50,
        },
        {
          opacity: 1,
          y: 0,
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
          x: 60,
        },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          stagger: 0.2,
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

  const experiences = [
    {
      role: "Full Stack Developer",
      company: "HIGHLINE EDUCARE INDIA PVT LTD",
      description:
        "Developing responsive web applications, dashboards and scalable interfaces using React.js, Node.js, APIs and modern frontend technologies.",
    },
    {
      role: "MERN Stack Developer",
      company: "PROJECT & FREELANCE WORK",
      description:
        "Building full-stack applications, admin panels, REST API integrations and responsive user interfaces using the MERN stack.",
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="
        relative min-h-screen overflow-hidden
        bg-[#F7F4EE]
        px-6 py-8
        lg:flex lg:items-center
        lg:px-[7%]
      "
    >
      {/* GRID */}
      <div
        className="
          pointer-events-none absolute inset-0
          opacity-[0.035]
          [background-image:linear-gradient(#000_1px,transparent_1px),linear-gradient(90deg,#000_1px,transparent_1px)]
          [background-size:42px_42px]
        "
      />

      {/* GLOWS */}
      <div className="absolute -left-40 bottom-0 h-[420px] w-[420px] rounded-full bg-orange-200/25 blur-[110px]" />

      <div className="absolute -right-40 top-20 h-[430px] w-[430px] rounded-full bg-violet-200/25 blur-[120px]" />

      <div
        className="
          relative z-10 mx-auto grid
          w-full max-w-[1450px]
          items-center gap-16
          lg:grid-cols-2
          lg:gap-20
        "
      >
        {/* ================= LEFT FLIP IMAGE ================= */}

        <div className="flex justify-center [perspective:1400px]">
          <div
            className="
              h-[320px] w-full
              max-w-[570px]
              sm:h-[380px]
              lg:h-[430px]
            "
          >
            <div
              className={`
                relative h-full w-full
                transition-transform
                duration-[1200ms]
                ease-in-out
                [transform-style:preserve-3d]

                ${
                  flipped
                    ? "[transform:rotateY(180deg)]"
                    : "[transform:rotateY(0deg)]"
                }
              `}
            >
              {/* FRONT IMAGE */}
              <div
                className="
                  absolute inset-0
                  overflow-hidden
                  rounded-[32px]
                  border border-[#DCD6CD]
                  bg-white
                  p-2
                  shadow-[0_30px_80px_rgba(50,40,25,0.14)]
                  [backface-visibility:hidden]
                "
              >
                <img
                  src="/work2.png"
                  alt="Developer workspace"
                  className="
                    h-full w-full
                    rounded-[25px]
                    object-cover
                  "
                />

                <div className="absolute right-6 top-6">
                  <svg
                    width="48"
                    height="18"
                    viewBox="0 0 50 18"
                    fill="none"
                  >
                    <path
                      d="M1 10C7 10 7 2 13 2C19 2 19 16 25 16C31 16 31 2 37 2C43 2 43 13 49 13"
                      stroke="#E88732"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              </div>

              {/* BACK IMAGE */}
              <div
                className="
                  absolute inset-0
                  overflow-hidden
                  rounded-[32px]
                  border border-[#DCD6CD]
                  bg-white
                  p-2
                  shadow-[0_30px_80px_rgba(50,40,25,0.14)]
                  [backface-visibility:hidden]
                  [transform:rotateY(180deg)]
                "
              >
                <img
                  src="/work1.png"
                  alt="Coding workspace"
                  className="
                    h-full w-full
                    rounded-[25px]
                    object-cover
                  "
                />

                <div
                  className="
                    absolute bottom-6 left-6
                    rounded-full
                    bg-white/90
                    px-4 py-2
                    text-[10px]
                    font-bold uppercase
                    tracking-[0.15em]
                    text-[#222]
                    backdrop-blur-md
                  "
                >
                  Development Workspace
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ================= RIGHT ================= */}

        <div>
          <div ref={headingRef} className="mb-12">
            <p
              className="
                mb-3 text-[11px]
                font-bold uppercase
                tracking-[0.28em]
                text-[#E88732]
              "
            >
              My Journey
            </p>

            <h2
              className="
                text-[55px] font-black
                leading-[0.9]
                tracking-[-0.055em]
                text-[#222]
                sm:text-[68px]
                xl:text-[78px]
              "
            >
              WORK HISTORY
            </h2>

            <h3
              className="
                -mt-2 text-[46px]
                leading-none text-[#E88732]
                sm:text-[56px]
              "
              style={{
                fontFamily: "'Brush Script MT', 'Segoe Script', cursive",
                transform: "rotate(-3deg)",
              }}
            >
              Experience
            </h3>
          </div>

          {/* TIMELINE */}
          <div className="relative ml-2">
            <div className="absolute bottom-5 left-[7px] top-3 w-[1px] bg-[#D8D1C8]" />

            <div className="space-y-8">
              {experiences.map((item, index) => (
                <div
                  key={index}
                  ref={(el) => (itemsRef.current[index] = el)}
                  className="group relative pl-10"
                >
                  <span
                    className={`
                      absolute left-0 top-2
                      h-[15px] w-[15px]
                      rounded-full
                      border-[3px] border-[#F7F4EE]
                      ${
                        index === 0
                          ? "bg-[#E88732]"
                          : "bg-[#BBB4AC]"
                      }
                      transition duration-300
                      group-hover:bg-[#E88732]
                    `}
                  />

                  <div
                    className="
                      rounded-[24px]
                      border border-transparent
                      p-5
                      transition-all duration-500
                      hover:-translate-y-1
                      hover:border-[#E88732]/20
                      hover:bg-white/70
                      hover:shadow-[0_18px_50px_rgba(60,45,25,0.08)]
                    "
                  >
                    <h4 className="text-[22px] font-black text-[#222]">
                      {item.role}
                    </h4>

                    <p
                      className="
                        mt-2 text-[11px]
                        font-bold uppercase
                        tracking-[0.18em]
                        text-[#E88732]
                      "
                    >
                      {item.company}
                    </p>

                    <p
                      className="
                        mt-4 max-w-[560px]
                        text-[14px] leading-7
                        text-[#77716B]
                      "
                    >
                      {item.description}
                    </p>

                    <div
                      className="
                        mt-4 h-[2px] w-0
                        bg-[#E88732]
                        transition-all duration-500
                        group-hover:w-20
                      "
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* FLIP INDICATOR DOTS */}
          <div className="mt-9 flex gap-3">
            <span
              className={`h-3 w-3 rounded-full transition-all duration-500 ${
                !flipped
                  ? "bg-[#E88732]"
                  : "border-2 border-[#E88732]"
              }`}
            />

            <span
              className={`h-3 w-3 rounded-full transition-all duration-500 ${
                flipped
                  ? "bg-[#E88732]"
                  : "border-2 border-[#E88732]"
              }`}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;