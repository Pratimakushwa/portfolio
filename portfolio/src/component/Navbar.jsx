import React from "react";

const Navbar = () => {
  const links = [
    ["HOME", "home"],
    ["ABOUT", "about"],
    ["TECH STACK", "skills"],
    ["EXPERIENCE", "experience"],
    ["PROJECTS", "projects"],
    ["CONTACT", "contact"],
  ];

  return (
    <header className="absolute left-0 top-0 z-50 w-full px-7 pt-7 md:px-12">
      <div className="mx-auto flex max-w-[1600px] items-center justify-between">

        {/* Small creative logo */}
        <a href="#home" className="flex items-center gap-3">
          <span className="h-2.5 w-2.5 rounded-full bg-[#F49A24]" />

          <svg
            width="65"
            height="20"
            viewBox="0 0 65 20"
            fill="none"
          >
            <path
              d="M1 11C8 11 8 2 15 2C22 2 22 18 29 18C36 18 36 2 43 2C50 2 50 16 57 16C60 16 62 13 64 10"
              stroke="#F49A24"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </svg>
        </a>

        {/* Navbar */}
        <nav
          className="
            hidden md:flex
            items-center gap-9
            rounded-full
            border border-[#D9D5CF]
            bg-white/60
            px-8 py-4
            backdrop-blur-xl
          "
        >
          {links.map(([label, id]) => (
            <a
              key={id}
              href={`#${id}`}
              className="
                text-[10px]
                font-semibold
                tracking-[0.16em]
                text-[#69645E]
                transition
                hover:text-[#F49A24]
              "
            >
              {label}
            </a>
          ))}
        </nav>

      </div>
    </header>
  );
};

export default Navbar;