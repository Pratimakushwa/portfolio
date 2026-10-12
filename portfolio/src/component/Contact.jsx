import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const sectionRef = useRef(null);
  const contentRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current,
        {
          opacity: 0,
          x: -70,
        },
        {
          opacity: 1,
          x: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
          },
        }
      );

      gsap.fromTo(
        imageRef.current,
        {
          opacity: 0,
          x: 90,
          rotateY: 15,
          scale: 0.94,
        },
        {
          opacity: 1,
          x: 0,
          rotateY: 0,
          scale: 1,
          duration: 1.1,
          ease: "power4.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="
        relative min-h-screen overflow-hidden
        bg-[#F7F4EE]
        px-6 py-8
        lg:flex lg:items-center
        lg:px-[7%]
      "
    >
      {/* Grid Background */}
      <div
        className="
          pointer-events-none absolute inset-0
          opacity-[0.035]
          [background-image:linear-gradient(#000_1px,transparent_1px),linear-gradient(90deg,#000_1px,transparent_1px)]
          [background-size:42px_42px]
        "
      />

      {/* Background Glows */}
      <div
        className="
          absolute -left-40 bottom-0
          h-[420px] w-[420px]
          rounded-full bg-orange-200/25
          blur-[110px]
        "
      />

      <div
        className="
          absolute -right-40 top-16
          h-[430px] w-[430px]
          rounded-full bg-violet-200/25
          blur-[120px]
        "
      />

      <div
        className="
          relative z-10 mx-auto grid
          w-full max-w-[1450px]
          items-center gap-16
          lg:grid-cols-[0.9fr_1.1fr]
          lg:gap-24
        "
      >
        {/* ================= LEFT ================= */}

        <div ref={contentRef}>
          <p
            className="
              mb-4 text-[11px]
              font-bold uppercase
              tracking-[0.28em]
              text-[#E88732]
            "
          >
            Get In Touch
          </p>

          <h2
            className="
              text-[58px] font-black
              leading-[0.9]
              tracking-[-0.055em]
              text-[#222]
              sm:text-[72px]
              xl:text-[82px]
            "
          >
            CONTACT ME
          </h2>

          <h3
            className="
              -mt-2 text-[48px]
              leading-none text-[#E88732]
              sm:text-[58px]
            "
            style={{
              fontFamily: "'Brush Script MT', 'Segoe Script', cursive",
              transform: "rotate(-3deg)",
            }}
          >
            Let&apos;s connect
          </h3>

          <p
            className="
              mt-9 max-w-[560px]
              text-[15px] leading-7
              text-[#706A64]
            "
          >
            Looking for a MERN Stack Developer for your next project?
            I&apos;d love to hear from you and discuss how we can create
            something useful, modern and impactful together.
          </p>

          {/* Contact Links */}

          <div className="mt-10 space-y-4">
            {/* GitHub */}
            <a
              href="https://github.com/Pratimakushwa/"
              target="_blank"
              rel="noreferrer"
              className="
                group flex max-w-[470px]
                items-center gap-5
                rounded-[20px]
                border border-[#DED8CF]
                bg-white/60
                p-4
                transition-all duration-300
                hover:-translate-y-1
                hover:border-[#E88732]/40
                hover:bg-white
                hover:shadow-lg
              "
            >
              <div
                className="
                  flex h-12 w-12
                  items-center justify-center
                  rounded-full
                  bg-[#222]
                  text-white
                  transition
                  group-hover:bg-[#E88732]
                "
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 .7a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.04c-3.34.73-4.04-1.42-4.04-1.42-.55-1.38-1.33-1.75-1.33-1.75-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.53.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.6-2.81 5.62-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.83.58A12 12 0 0 0 12 .7Z" />
                </svg>
              </div>

              <div>
                <p
                  className="
                    text-[9px] font-bold
                    uppercase tracking-[0.2em]
                    text-[#E88732]
                  "
                >
                  GitHub
                </p>

                <p className="mt-1 text-sm font-bold text-[#222]">
                  github.com/Pratimakushwa
                </p>
              </div>
            </a>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/pratima-kushwaha-9b0946323/"
              target="_blank"
              rel="noreferrer"
              className="
                group flex max-w-[470px]
                items-center gap-5
                rounded-[20px]
                border border-[#DED8CF]
                bg-white/60
                p-4
                transition-all duration-300
                hover:-translate-y-1
                hover:border-[#7163DD]/40
                hover:bg-white
                hover:shadow-lg
              "
            >
              <div
                className="
                  flex h-12 w-12
                  items-center justify-center
                  rounded-full bg-[#222]
                  text-white
                  transition
                  group-hover:bg-[#7163DD]
                "
              >
                <span className="text-lg font-black">in</span>
              </div>

              <div>
                <p
                  className="
                    text-[9px] font-bold
                    uppercase tracking-[0.2em]
                    text-[#7163DD]
                  "
                >
                  LinkedIn
                </p>

                <p className="mt-1 text-sm font-bold text-[#222]">
                  Pratima Kushwaha
                </p>
              </div>
            </a>

            {/* Email */}
            <a
              href="pratimakushwaha462@gmail.com"
              className="
                group flex max-w-[470px]
                items-center gap-5
                rounded-[20px]
                border border-[#DED8CF]
                bg-white/60
                p-4
                transition-all duration-300
                hover:-translate-y-1
                hover:border-[#E88732]/40
                hover:bg-white
                hover:shadow-lg
              "
            >
              <div
                className="
                  flex h-12 w-12
                  items-center justify-center
                  rounded-full bg-[#222]
                  text-white
                  transition
                  group-hover:bg-[#E88732]
                "
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m3 7 9 6 9-6" />
                </svg>
              </div>

              <div>
                <p
                  className="
                    text-[9px] font-bold
                    uppercase tracking-[0.2em]
                    text-[#E88732]
                  "
                >
                  Email
                </p>

                <p className="mt-1 text-sm font-bold text-[#222]">
                  pratimakushwaha462@gmail.com
                </p>
              </div>
            </a>
          </div>
        </div>

        {/* ================= RIGHT IMAGE ================= */}

        <div
          className="
            relative flex justify-center
            lg:justify-end
            [perspective:1400px]
          "
        >
          <div
            ref={imageRef}
            className="
              relative w-full
              max-w-[590px]
              overflow-hidden
              rounded-[34px]
              border border-[#DCD6CD]
              bg-white p-2
              shadow-[0_30px_90px_rgba(55,45,30,0.14)]
            "
          >
            <img
              src="/img.png"
              alt="Contact"
              className="
                h-[330px] w-full
                rounded-[27px]
                object-cover
                sm:h-[390px]
                lg:h-[430px]
              "
            />

            <div
              className="
                pointer-events-none
                absolute inset-2
                rounded-[27px]
                bg-gradient-to-t
                from-black/25
                via-transparent
                to-transparent
              "
            />

            {/* Orange Wave */}
            <div className="absolute right-7 top-7">
              <svg
                width="55"
                height="20"
                viewBox="0 0 55 20"
                fill="none"
              >
                <path
                  d="M1 11C8 11 8 2 15 2C22 2 22 18 29 18C36 18 36 2 43 2C49 2 49 15 54 15"
                  stroke="#E88732"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            {/* Floating small card */}
            <div
              className="
                absolute bottom-6 left-6
                rounded-2xl
                bg-white/90
                px-5 py-3
                backdrop-blur-xl
              "
            >
              <p
                className="
                  text-[8px] font-bold
                  uppercase tracking-[0.2em]
                  text-[#E88732]
                "
              >
                Available For
              </p>

              <p className="mt-1 text-xs font-bold text-[#222]">
                Web Development • MERN • UI
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div
        className="
          absolute bottom-5
          left-1/2
          -translate-x-1/2
          text-center
          text-[9px]
          tracking-[0.15em]
          text-[#AAA39B]
        "
      >
        © 2026 PRATIMA KUSHWAHA • PORTFOLIO
      </div>
    </section>
  );
};

export default Contact;