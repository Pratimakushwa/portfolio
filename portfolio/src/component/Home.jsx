import React, { useEffect, useRef } from "react";
import gsap from "gsap";

const Home = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const creativeRef = useRef(null);
  const leftLabelRef = useRef(null);
  const rightLabelRef = useRef(null);
  const previewRef = useRef(null);
  const floatingRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: {
          ease: "power3.out",
        },
      });

      tl.from(leftLabelRef.current, {
        opacity: 0,
        x: -40,
        duration: 0.6,
      })

        .from(
          rightLabelRef.current,
          {
            opacity: 0,
            x: 40,
            duration: 0.6,
          },
          "-=0.5"
        )

        .from(
          titleRef.current,
          {
            opacity: 0,
            scale: 0.9,
            y: 30,
            duration: 1,
          },
          "-=0.35"
        )

        .from(
          creativeRef.current,
          {
            opacity: 0,
            y: 60,
            rotate: -15,
            duration: 0.9,
          },
          "-=0.55"
        )

        .from(
          previewRef.current,
          {
            opacity: 0,
            x: 80,
            rotate: 5,
            duration: 0.8,
          },
          "-=0.5"
        )

        .from(
          floatingRef.current,
          {
            opacity: 0,
            scale: 0.5,
            y: 20,
            stagger: 0.12,
            duration: 0.5,
          },
          "-=0.5"
        );

      // Floating animation
      floatingRef.current.forEach((item, index) => {
        if (!item) return;

        gsap.to(item, {
          y: index % 2 === 0 ? -10 : 10,
          duration: 2 + index * 0.25,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      });

      // Creative text subtle movement
      gsap.to(creativeRef.current, {
        y: -7,
        duration: 2.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="
        relative
        min-h-screen
        overflow-hidden
        bg-[#F7F4EE]
        px-6
        sm:px-8
        md:px-12
      "
    >
      {/* =========================================
          BACKGROUND
      ========================================= */}

      <div
        className="
          absolute inset-0
          bg-[radial-gradient(circle_at_78%_35%,rgba(113,99,221,0.11),transparent_27%),radial-gradient(circle_at_17%_75%,rgba(232,135,50,0.13),transparent_30%)]
        "
      />

      {/* Grid */}
      <div
        className="
          pointer-events-none
          absolute inset-0
          opacity-[0.035]
          [background-image:linear-gradient(#000_1px,transparent_1px),linear-gradient(90deg,#000_1px,transparent_1px)]
          [background-size:42px_42px]
        "
      />

      {/* Giant faded circles */}
      <div
        className="
          absolute
          -left-32
          top-[30%]
          h-[330px]
          w-[330px]
          rounded-full
          border
          border-[#E88732]/10
        "
      />

      <div
        className="
          absolute
          -right-28
          top-[18%]
          h-[380px]
          w-[380px]
          rounded-full
          border
          border-[#7163DD]/10
        "
      />

      {/* =========================================
          CONTENT WRAPPER
      ========================================= */}

      <div
        className="
          relative
          mx-auto
          min-h-screen
          max-w-[1600px]
        "
      >
        {/* =========================================
            SMALL TOP LABELS
        ========================================= */}

        <div
          ref={leftLabelRef}
          className="
            absolute
            left-[5%]
            top-[28%]
            hidden
            md:block
          "
        >
          <p
            className="
              text-[10px]
              font-bold
              tracking-[0.22em]
              text-[#77716B]
            "
          >
            MERN STACK DEVELOPER
          </p>

          <div className="mt-2 h-[1px] w-16 bg-[#E88732]" />
        </div>

        <div
          ref={rightLabelRef}
          className="
            absolute
            right-[6%]
            top-[28%]
            hidden
            text-right
            md:block
          "
        >
          <p
            className="
              text-[10px]
              font-bold
              tracking-[0.22em]
              text-[#77716B]
            "
          >
            PRATIMA KUSHWAHA
          </p>

          <div className="ml-auto mt-2 h-[1px] w-16 bg-[#7163DD]" />
        </div>

        {/* =========================================
            MAIN PORTFOLIO TEXT
        ========================================= */}

        <div
          ref={titleRef}
          className="
            absolute
            left-1/2
            top-[44%]
            -translate-x-1/2
            -translate-y-1/2

            whitespace-nowrap

            text-[21vw]
            font-black
            leading-none
            tracking-[-0.075em]

            text-transparent

            md:text-[14vw]

            [-webkit-text-stroke:2px_#D2CBC1]
          "
        >
          PORTFOLIO
        </div>

        {/* =========================================
            CREATIVE TEXT
        ========================================= */}

        <div
          ref={creativeRef}
          className="
            absolute
            left-[49%]
            top-[49%]

            rotate-[-7deg]

            text-[17vw]
            leading-none

            text-[#E88732]

            drop-shadow-[0_8px_20px_rgba(232,135,50,0.12)]

            md:text-[8vw]
          "
          style={{
            fontFamily: "'Brush Script MT', 'Segoe Script', cursive",
          }}
        >
          Creative
        </div>

        {/* =========================================
            LEFT INTRO CARD
        ========================================= */}

        <div
          className="
            absolute
            bottom-[8%]
            left-[2%]

            max-w-[350px]
          "
        >
          <p
            className="
              text-[10px]
              font-bold
              tracking-[0.2em]
              text-[#E88732]
            "
          >
            FRONTEND • UI • DEVELOPMENT
          </p>

          <h2
            className="
              mt-4
              text-[22px]
              font-black
              leading-tight
              tracking-[-0.03em]
              text-[#25221F]
            "
          >
            Building thoughtful
            <span className="block text-[#7163DD]">
              digital experiences.
            </span>
          </h2>

          <p
            className="
              mt-3
              max-w-[310px]
              text-[13px]
              leading-6
              text-[#79726B]
            "
          >
            Modern interfaces, responsive layouts and clean development
            focused on real user experiences.
          </p>

          {/* Buttons */}
          <div className="mt-5 flex gap-3">
            <a
              href="#projects"
              className="
                rounded-full
                bg-[#222]
                px-5
                py-2.5

                text-[10px]
                font-bold
                uppercase
                tracking-[0.12em]

                text-white

                transition-all
                duration-300

                hover:-translate-y-1
                hover:bg-[#E88732]
              "
            >
              View Work
            </a>

            <a
              href="#about"
              className="
                rounded-full
                border
                border-[#D8D1C8]

                bg-white/70

                px-5
                py-2.5

                text-[10px]
                font-bold
                uppercase
                tracking-[0.12em]

                text-[#222]

                transition-all
                duration-300

                hover:-translate-y-1
                hover:border-[#E88732]
                hover:text-[#E88732]
              "
            >
              About Me
            </a>
          </div>

          {/* Social */}
          <div
            className="
              mt-5
              flex
              gap-5

              text-[10px]
              font-semibold

              text-[#8A837C]
            "
          >
            <a href="" className="hover:text-[#E88732]">
              GitHub ↗
            </a>

            <a href="https://www.linkedin.com/in/pratima-kushwaha-9b0946323/" className="hover:text-[#E88732]">
              LinkedIn ↗
            </a>

            <a href="pratimakushwaha462@gmail" className="hover:text-[#E88732]">
              Email ↗
            </a>
          </div>
        </div>

        {/* =========================================
            PROJECT PREVIEW CARD
        ========================================= */}

        <div
          ref={previewRef}
          className="
            absolute
            bottom-[7%]
            right-[2%]

            hidden
            w-[310px]

            overflow-hidden

            rounded-[24px]

            border
            border-[#DCD7D0]

            bg-white/90

            shadow-[0_30px_80px_rgba(38,30,20,0.14)]

            backdrop-blur-xl

            lg:block
          "
        >
          {/* Browser top */}
          <div
            className="
              flex
              h-9
              items-center
              gap-1.5

              border-b
              border-[#EEE9E3]

              bg-[#F5F2ED]

              px-4
            "
          >
            <span className="h-2 w-2 rounded-full bg-red-400" />
            <span className="h-2 w-2 rounded-full bg-amber-400" />
            <span className="h-2 w-2 rounded-full bg-green-500" />

            <span
              className="
                ml-auto
                text-[7px]
                font-bold
                tracking-[0.15em]
                text-[#AAA39A]
              "
            >
              FEATURED
            </span>
          </div>

          <div className="p-5">
            <div
              className="
                flex
                items-center
                justify-between
              "
            >
              <div>
                <p
                  className="
                    text-[8px]
                    font-bold
                    tracking-[0.2em]
                    text-[#E88732]
                  "
                >
                  FEATURED PROJECT
                </p>

                <h3
                  className="
                    mt-1
                    text-xl
                    font-black
                    text-[#24211E]
                  "
                >
                  AI Gurukul
                </h3>
              </div>

              <span
                className="
                  flex
                  h-9
                  w-9
                  items-center
                  justify-center

                  rounded-full

                  bg-[#7163DD]/10

                  text-[#7163DD]
                "
              >
                ↗
              </span>
            </div>

            <p
              className="
                mt-3
                text-[10px]
                leading-5
                text-[#8A837C]
              "
            >
              AI-focused learning platform with interactive student
              experiences.
            </p>

            {/* Mini stats */}
            <div
              className="
                mt-5
                grid
                grid-cols-3
                gap-2
              "
            >
              <div
                className="
                  rounded-xl
                  bg-[#F7F4EE]
                  p-3
                  text-center
                "
              >
                <p className="text-sm font-black text-[#222]">
                  50+
                </p>

                <p className="mt-1 text-[7px] text-[#8A837C]">
                  Courses
                </p>
              </div>

              <div
                className="
                  rounded-xl
                  bg-[#F7F4EE]
                  p-3
                  text-center
                "
              >
                <p className="text-sm font-black text-[#222]">
                  10K+
                </p>

                <p className="mt-1 text-[7px] text-[#8A837C]">
                  Students
                </p>
              </div>

              <div
                className="
                  rounded-xl
                  bg-[#F7F4EE]
                  p-3
                  text-center
                "
              >
                <p className="text-sm font-black text-[#222]">
                  4.8
                </p>

                <p className="mt-1 text-[7px] text-[#8A837C]">
                  Rating
                </p>
              </div>
            </div>

            {/* Tech */}
            <div className="mt-4 flex gap-2">
              {["React", "Tailwind", "Node"].map((item) => (
                <span
                  key={item}
                  className="
                    rounded-full

                    bg-[#F5F1EA]

                    px-2.5
                    py-1

                    text-[8px]
                    font-semibold

                    text-[#68615A]
                  "
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* =========================================
            FLOATING TECH BADGES
        ========================================= */}

        <div
          ref={(el) => (floatingRef.current[0] = el)}
          className="
            absolute
            left-[7%]
            top-[47%]

            hidden

            rounded-2xl
            border
            border-[#DED8CF]

            bg-white/80

            px-4
            py-3

            shadow-lg
            backdrop-blur-xl

            lg:block
          "
        >
          <p className="text-[9px] font-bold text-[#7163DD]">
            React.js
          </p>
        </div>

        <div
          ref={(el) => (floatingRef.current[1] = el)}
          className="
            absolute
            right-[10%]
            top-[41%]

            hidden

            rounded-2xl
            border
            border-[#DED8CF]

            bg-white/80

            px-4
            py-3

            shadow-lg
            backdrop-blur-xl

            lg:block
          "
        >
          <p className="text-[9px] font-bold text-[#E88732]">
            Tailwind
          </p>
        </div>

        <div
          ref={(el) => (floatingRef.current[2] = el)}
          className="
            absolute
            right-[28%]
            top-[67%]

            hidden

            rounded-2xl
            border
            border-[#DED8CF]

            bg-white/80

            px-4
            py-3

            shadow-lg
            backdrop-blur-xl

            xl:block
          "
        >
          <p className="text-[9px] font-bold text-[#222]">
            MongoDB
          </p>
        </div>

        {/* =========================================
            SMALL SIDE TEXT
        ========================================= */}

        <div
          className="
            absolute
            left-0
            top-1/2

            hidden
            -translate-y-1/2

            rotate-[-90deg]

            text-[8px]
            font-bold

            tracking-[0.25em]

            text-[#B3ACA4]

            xl:block
          "
        >
          DESIGN • CODE • CREATE
        </div>

        {/* =========================================
            SCROLL INDICATOR
        ========================================= */}

        <a
          href="#about"
          className="
            absolute
            bottom-7
            left-1/2

            -translate-x-1/2

            flex
            flex-col
            items-center
            gap-2

            text-[8px]
            font-bold

            tracking-[0.25em]

            text-[#8A837C]
          "
        >
          <span>SCROLL</span>

          <span
            className="
              animate-bounce
              text-[#E88732]
            "
          >
            ↓
          </span>
        </a>
      </div>
    </section>
  );
};

export default Home;