import React, { useEffect, useState } from "react";

const About = () => {
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    // Har 4 second me automatic flip
    const interval = setInterval(() => {
      setFlipped((prev) => !prev);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="about"
      className="
        relative min-h-screen overflow-hidden
        bg-[#F7F4EE]
        px-6 py-8
        lg:flex lg:items-center
        lg:px-[7%]
      "
    >
      {/* Background Grid */}
      <div
        className="
          pointer-events-none absolute inset-0 opacity-[0.035]
          [background-image:linear-gradient(#000_1px,transparent_1px),linear-gradient(90deg,#000_1px,transparent_1px)]
          [background-size:42px_42px]
        "
      />

      {/* Orange Glow */}
      <div
        className="
          pointer-events-none absolute
          -left-40 bottom-0
          h-[400px] w-[400px]
          rounded-full
          bg-orange-200/30
          blur-[110px]
        "
      />

      {/* Purple Glow */}
      <div
        className="
          pointer-events-none absolute
          -right-40 top-20
          h-[450px] w-[450px]
          rounded-full
          bg-violet-200/25
          blur-[120px]
        "
      />

      <div
        className="
          relative z-10 mx-auto grid
          w-full max-w-[1450px]
          items-center gap-16
          lg:grid-cols-[0.95fr_1.05fr]
          lg:gap-24
        "
      >
        {/* ================= LEFT ================= */}

        <div>
          <p
            className="
              mb-5 text-[11px] font-bold
              uppercase tracking-[0.28em]
              text-[#E88732]
            "
          >
            About Me
          </p>

          <h2
            className="
              text-[58px] font-black
              leading-[0.88]
              tracking-[-0.055em]
              text-[#202020]
              sm:text-[72px]
              xl:text-[84px]
            "
          >
            HELLO, I'M
          </h2>

          <h3
            className="
              -mt-1 text-[48px]
              leading-none text-[#E88732]
              sm:text-[58px]
              xl:text-[68px]
            "
            style={{
              fontFamily: "'Brush Script MT', 'Segoe Script', cursive",
              transform: "rotate(-4deg)",
            }}
          >
            Pratima Kushwaha
          </h3>

          <div
            className="
              mt-10 max-w-[550px]
              text-[15px] leading-8
              text-[#6D6761]
            "
          >
            <p>
              I am a passionate{" "}
              <span className="font-bold text-[#222]">
                MERN Stack Developer
              </span>{" "}
              and creative problem solver. I enjoy building modern,
              responsive and user-friendly web applications.
            </p>

            <p className="mt-3">
              I work with{" "}
              <span className="font-semibold text-[#222]">
                React.js, JavaScript, Tailwind CSS, Node.js,
                Express.js and MongoDB
              </span>
              , turning ideas into clean and meaningful digital experiences.
            </p>
          </div>

          {/* Dots */}
          <div className="mt-9 flex items-center gap-4">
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

        {/* ================= RIGHT ================= */}

        <div className="flex justify-center lg:justify-end">
          <div
            className="
              h-[330px] w-full
              max-w-[530px]
              sm:h-[360px]
              lg:h-[380px]
              [perspective:1400px]
            "
          >
            {/* FLIP CONTAINER */}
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
              {/* ==================================
                  FRONT — TUMHARI CURRENT IMAGE
              ================================== */}

              <div
                className="
                  absolute inset-0
                  overflow-hidden
                  rounded-[30px]
                  border border-[#DCD6CD]
                  bg-white
                  p-2
                  shadow-[0_30px_80px_rgba(50,40,25,0.14)]
                  [backface-visibility:hidden]
                "
              >
                <img
                  src="/img.png"
                  alt="Coding workspace"
                  className="
                    h-full w-full
                    rounded-[24px]
                    object-cover
                  "
                />

                {/* orange decoration */}
                <div className="absolute right-6 top-6 flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#E88732]" />

                  <svg
                    width="45"
                    height="17"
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

              {/* ==================================
                  BACK — GIRL DEVELOPER IMAGE
              ================================== */}

              <div
                className="
                  absolute inset-0
                  overflow-hidden
                  rounded-[30px]
                  border border-[#DCD6CD]
                  bg-white
                  p-2
                  shadow-[0_30px_80px_rgba(50,40,25,0.14)]
                  [backface-visibility:hidden]
                  [transform:rotateY(180deg)]
                "
              >
                <img
                  src="/code.png"
                  alt="Girl Developer"
                  className="
                    h-full w-full
                    rounded-[24px]
                    object-cover
                  "
                />

                {/* soft overlay */}
                <div
                  className="
                    pointer-events-none
                    absolute inset-2
                    rounded-[24px]
                    bg-gradient-to-t
                    from-black/20
                    via-transparent
                    to-transparent
                  "
                />

                <div
                  className="
                    absolute bottom-5 left-5
                    rounded-full
                    bg-white/90
                    px-4 py-2
                    text-[10px]
                    font-bold
                    uppercase
                    tracking-[0.15em]
                    text-[#222]
                    backdrop-blur-md
                  "
                >
                  Creative Developer
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;