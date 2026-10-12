import React, { useEffect, useState } from "react";

/* =====================================================
   PROJECT DATA
===================================================== */
const projectsData = [
  {
    id: "01",
    title: "AI Gurukul",
    subtitle: "AI-FOCUSED EDUCATIONAL PLATFORM",
    description:
      "Developed a modern AI-focused e-learning platform with structured courses, interactive learning modules, student dashboards and dynamic content management.",
    features: [
      "Course & Student Management",
      "Interactive Learning Modules",
      "Dashboard & Progress Tracking",
    ],
    tech: ["React.js", "Tailwind CSS", "Node.js", "MongoDB"],
    link: "https://aigurukl.com/",

    frontImage: "/ai-1.png",
    backImage: "/ai-2.png",
  },

  {
    id: "02",
    title: "Truee Luxury",
    subtitle: "PREMIUM AUDIO E-COMMERCE PLATFORM",
    description:
      "Designed and developed a premium e-commerce platform for luxury audio products with modern product browsing, cart functionality and a smooth responsive shopping experience.",
    features: [
      "Luxury Product Showcase",
      "Shopping Cart & Checkout",
      "Order & Product Management",
    ],
    tech: ["React.js", "Tailwind CSS", "Node.js", "MongoDB"],
    link: "https://ecommerce-jaou.vercel.app/",

    frontImage: "/truee-1.png",
    backImage: "/truee-2.png",
  },

  {
    id: "03",
    title: "BookStore",
    subtitle: "MODERN E-COMMERCE WEBSITE",
    description:
      "Developed a responsive online bookstore with book listings, category filters, detailed product pages and an easy add-to-cart shopping experience.",
    features: [
      "Book & Product Listing",
      "Category Filters",
      "Add to Cart & Product Details",
    ],
    tech: ["HTML5", "CSS3", "JavaScript", "React.js"],
    link: "#",

    frontImage: "/bookstore-1.png",
    backImage: "/bookstore-2.png",
  },

  {
    id: "04",
    title: "LuxeStay",
    subtitle: "HOTEL BOOKING WEBSITE",
    description:
      "Built a responsive hotel booking website with user authentication, booking functionality and a clean mobile-friendly experience.",
    features: [
      "Hotel Search & Booking",
      "User Authentication",
      "Responsive Travel Experience",
    ],
    tech: ["HTML5", "CSS3", "JavaScript"],
    link: "#",

    frontImage: "/luxestay-1.png",
    backImage: "/luxestay-2.png",
  },
];

/* =====================================================
   AUTO FLIP IMAGE COMPONENT
===================================================== */

const ProjectImage = ({ project, index }) => {
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    /*
      Har project thoda alag time se start hoga,
      isliye sab ek saath flip nahi lagenge.
    */

    const startDelay = setTimeout(() => {
      setFlipped(true);
    }, 2500 + index * 500);

    const interval = setInterval(() => {
      setFlipped((prev) => !prev);
    }, 4500);

    return () => {
      clearTimeout(startDelay);
      clearInterval(interval);
    };
  }, [index]);

  return (
    <div className="flex justify-center [perspective:1400px]">
      <div
        className="
          h-[290px]
          w-full
          max-w-[610px]
          sm:h-[340px]
          lg:h-[390px]
        "
      >
        <div
          className={`
            relative
            h-full
            w-full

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
          {/* ================= FRONT IMAGE ================= */}

          <div
            className="
              absolute
              inset-0

              overflow-hidden
              rounded-[30px]

              border
              border-[#DCD6CD]

              bg-white
              p-2

              shadow-[0_30px_80px_rgba(50,40,25,0.13)]

              [backface-visibility:hidden]
            "
          >
            {/* Browser Top Bar */}

            <div
              className="
                absolute
                left-2
                right-2
                top-2
                z-20

                flex
                h-9
                items-center

                rounded-t-[23px]

                border-b
                border-black/5

                bg-white/90
                px-4

                backdrop-blur
              "
            >
              <div className="flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-green-500" />
              </div>

              <p
                className="
                  absolute
                  left-1/2
                  -translate-x-1/2

                  whitespace-nowrap

                  text-[8px]
                  font-bold
                  uppercase
                  tracking-[0.18em]

                  text-neutral-400
                "
              >
                {project.title}
              </p>
            </div>

            <img
              src={project.frontImage}
              alt={`${project.title} front preview`}
              className="
                h-full
                w-full
                rounded-[23px]
                object-cover
                pt-8
              "
            />

            {/* Orange design */}

            <div className="absolute bottom-5 right-5">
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

          {/* ================= BACK IMAGE ================= */}

          <div
            className="
              absolute
              inset-0

              overflow-hidden
              rounded-[30px]

              border
              border-[#DCD6CD]

              bg-white
              p-2

              shadow-[0_30px_80px_rgba(50,40,25,0.13)]

              [backface-visibility:hidden]
              [transform:rotateY(180deg)]
            "
          >
            {/* Browser Top Bar */}

            <div
              className="
                absolute
                left-2
                right-2
                top-2
                z-20

                flex
                h-9
                items-center

                rounded-t-[23px]

                border-b
                border-black/5

                bg-white/90
                px-4

                backdrop-blur
              "
            >
              <div className="flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-green-500" />
              </div>

              <p
                className="
                  absolute
                  left-1/2
                  -translate-x-1/2

                  whitespace-nowrap

                  text-[8px]
                  font-bold
                  uppercase
                  tracking-[0.18em]

                  text-neutral-400
                "
              >
                {project.title} Preview
              </p>
            </div>

            <img
              src={project.backImage}
              alt={`${project.title} back preview`}
              className="
                h-full
                w-full
                rounded-[23px]
                object-cover
                pt-8
              "
            />

            {/* Small label */}

            <div
              className="
                absolute
                bottom-5
                left-5

                rounded-full

                bg-white/90
                px-4
                py-2

                text-[9px]
                font-bold
                uppercase
                tracking-[0.16em]

                text-[#222]

                backdrop-blur
              "
            >
              Project Preview
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* =====================================================
   PROJECTS
===================================================== */

const Projects = () => {
  return (
    <section
      id="projects"
      className="
        relative
        overflow-hidden

        bg-[#F7F4EE]

        px-6
        py-8

        lg:px-[7%]
      "
    >
      {/* GRID BACKGROUND */}

      <div
        className="
          pointer-events-none
          absolute
          inset-0

          opacity-[0.035]

          [background-image:linear-gradient(#000_1px,transparent_1px),linear-gradient(90deg,#000_1px,transparent_1px)]

          [background-size:42px_42px]
        "
      />

      {/* ORANGE GLOW */}

      <div
        className="
          pointer-events-none
          absolute

          -left-40
          top-[10%]

          h-[420px]
          w-[420px]

          rounded-full

          bg-orange-200/25

          blur-[120px]
        "
      />

      {/* PURPLE GLOW */}

      <div
        className="
          pointer-events-none
          absolute

          -right-40
          top-[45%]

          h-[450px]
          w-[450px]

          rounded-full

          bg-violet-200/25

          blur-[120px]
        "
      />

      <div className="relative z-10 mx-auto max-w-[1450px]">
        {/* =================================================
            MAIN HEADING
        ================================================= */}

        <div className="mb-24 text-center">
          <p
            className="
              mb-3

              text-[11px]
              font-bold
              uppercase
              tracking-[0.3em]

              text-[#E88732]
            "
          >
            Selected Work
          </p>

          <h2
            className="
              text-[56px]
              font-black

              leading-[0.9]
              tracking-[-0.055em]

              text-[#222]

              sm:text-[75px]
            "
          >
            MY PROJECTS
          </h2>

          <h3
            className="
              -mt-2

              text-[48px]
              leading-none

              text-[#E88732]

              sm:text-[56px]
            "
            style={{
              fontFamily:
                "'Brush Script MT', 'Segoe Script', cursive",
              transform: "rotate(-3deg)",
            }}
          >
            Creative Work
          </h3>
        </div>

        {/* =================================================
            PROJECT LIST
        ================================================= */}

        <div className="space-y-36">
          {projectsData.map((project, index) => {
            /*
              PROJECT 01 = TEXT LEFT / IMAGE RIGHT
              PROJECT 02 = IMAGE LEFT / TEXT RIGHT
              PROJECT 03 = TEXT LEFT / IMAGE RIGHT
              PROJECT 04 = IMAGE LEFT / TEXT RIGHT
            */

            const imageLeft = index % 2 !== 0;

            return (
              <article
                key={project.id}
                className="
                  grid
                  items-center

                  gap-14

                  lg:grid-cols-2
                  lg:gap-20
                "
              >
                {/* =========================================
                    IMAGE SIDE
                ========================================= */}

                <div
                  className={
                    imageLeft
                      ? "lg:order-1"
                      : "lg:order-2"
                  }
                >
                  <ProjectImage
                    project={project}
                    index={index}
                  />
                </div>

                {/* =========================================
                    CONTENT SIDE
                ========================================= */}

                <div
                  className={
                    imageLeft
                      ? "lg:order-2"
                      : "lg:order-1"
                  }
                >
                  <p
                    className="
                      text-[10px]
                      font-bold
                      uppercase
                      tracking-[0.26em]

                      text-[#E88732]
                    "
                  >
                    Featured Project
                  </p>

                  {/* PROJECT NUMBER */}

                  <h2
                    className="
                      mt-3

                      text-[52px]
                      font-black

                      leading-[0.9]
                      tracking-[-0.055em]

                      text-[#222]

                      sm:text-[66px]
                      xl:text-[72px]
                    "
                  >
                    PROJECT {project.id}
                  </h2>

                  {/* PROJECT NAME */}

                  <h3
                    className="
                      -mt-1

                      text-[42px]
                      leading-none

                      text-[#E88732]

                      sm:text-[52px]
                    "
                    style={{
                      fontFamily:
                        "'Brush Script MT', 'Segoe Script', cursive",

                      transform: "rotate(-3deg)",
                    }}
                  >
                    {project.title}
                  </h3>

                  {/* DESCRIPTION */}

                  <p
                    className="
                      mt-9

                      max-w-[570px]

                      text-[14px]
                      leading-7

                      text-[#706A64]
                    "
                  >
                    {project.description}
                  </p>

                  {/* SUB TITLE */}

                  <h4
                    className="
                      mt-7

                      text-[12px]
                      font-black

                      uppercase
                      tracking-[0.14em]

                      text-[#222]
                    "
                  >
                    {project.subtitle}
                  </h4>

                  {/* FEATURES */}

                  <div className="mt-5 space-y-3">
                    {project.features.map((feature) => (
                      <div
                        key={feature}
                        className="
                          flex
                          items-center
                          gap-4

                          text-[14px]

                          text-[#5F5A55]
                        "
                      >
                        <span
                          className="
                            h-2
                            w-2

                            flex-none

                            rounded-full

                            bg-[#E88732]
                          "
                        />

                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* TECH STACK */}

                  <div className="mt-7 flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="
                          rounded-full

                          border
                          border-[#DED8CF]

                          bg-white/70

                          px-3
                          py-1.5

                          text-[10px]
                          font-semibold

                          text-[#6D6761]
                        "
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* LIVE BUTTON */}

                  {project.link !== "#" ? (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      className="
                        group

                        mt-8
                        inline-flex

                        items-center
                        gap-3

                        rounded-full

                        border
                        border-[#CCC5BB]

                        px-7
                        py-3.5

                        text-[11px]
                        font-black

                        uppercase
                        tracking-[0.14em]

                        text-[#222]

                        transition-all
                        duration-300

                        hover:border-[#222]
                        hover:bg-[#222]
                        hover:text-white
                      "
                    >
                      View Live Project

                      <span
                        className="
                          transition-transform
                          duration-300

                          group-hover:translate-x-1
                          group-hover:-translate-y-1
                        "
                      >
                        ↗
                      </span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      className="
                        mt-8
                        inline-flex

                        cursor-default

                        items-center
                        gap-3

                        rounded-full

                        border
                        border-[#D8D1C8]

                        px-7
                        py-3.5

                        text-[11px]
                        font-black

                        uppercase
                        tracking-[0.14em]

                        text-[#9A938B]
                      "
                    >
                      Project Preview
                    </button>
                  )}

                  {/* ORANGE WAVE */}

                  <div className="mt-9">
                    <svg
                      width="55"
                      height="20"
                      viewBox="0 0 55 20"
                      fill="none"
                    >
                      <path
                        d="M1 11C8 11 8 2 15 2C22 2 22 18 29 18C36 18 36 2 43 2C49 2 49 15 54 15"
                        stroke="#E88732"
                        strokeWidth="2.3"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;