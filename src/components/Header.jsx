

import { useState } from "react";

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-white fixed top-0 left-0 w-full z-50 shadow-md">
      <div className="flex items-center justify-between px-5 md:px-10 py-4">
        
        {/* LOGO */}
        <a
          href="#"
          className="text-[28px] md:text-[35px] font-bold text-[#DB7093]"
        >
          Portfolio
        </a>

        {/* DESKTOP MENU */}
        <ul className="hidden lg:flex gap-10 text-[20px]">
          <li><a href="#home" className="hover:text-[#DB7093] text-[#494848] ">Home</a></li>
          <li><a href="#projects" className="hover:text-[#DB7093] text-[#494848]">Projects</a></li>
          <li><a href="#about" className="hover:text-[#DB7093] text-[#494848]">About</a></li>
          <li><a href="#skills" className="hover:text-[#DB7093] text-[#494848]">Skills</a></li>
          <li><a href="#education" className="hover:text-[#DB7093] text-[#494848]">Education</a></li>
          <li><a href="#contact" className="hover:text-[#DB7093] text-[#494848]">Contact</a></li>
        </ul>

        {/* HAMBURGER */}
        <div
          className="lg:hidden cursor-pointer"
          onClick={() => setOpen(!open)}
        >
          <div className="h-1 w-6 bg-black mb-1"></div>
          <div className="h-1 w-6 bg-black mb-1"></div>
          <div className="h-1 w-6 bg-black"></div>
        </div>
      </div>

      {/* MOBILE + TABLET MENU */}
      {open && (
        <ul className="lg:hidden bg-red-200 shadow-md px-5 py-6 space-y-4 text-center text-[22px] ">
          <li><a onClick={() => setOpen(false)} href="#home" className="block text-[#494848] hover:text-[#DB7093]">Home</a></li>
          <li><a onClick={() => setOpen(false)} href="#projects" className="block text-[#494848] hover:text-[#DB7093]">Projects</a></li>
          <li><a onClick={() => setOpen(false)} href="#about" className="block text-[#494848] hover:text-[#DB7093]">About</a></li>
          <li><a onClick={() => setOpen(false)} href="#skills" className="block text-[#494848] hover:text-[#DB7093]">Skills</a></li>
          <li><a onClick={() => setOpen(false)} href="#education" className="block text-[#494848] hover:text-[#DB7093]">Education</a></li>
          <li><a onClick={() => setOpen(false)} href="#contact" className="block text-[#494848] hover:text-[#DB7093]">Contact</a></li>
        </ul>
      )}
    </nav>
  );
}

export default Navbar;
