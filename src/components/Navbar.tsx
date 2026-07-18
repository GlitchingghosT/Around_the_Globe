import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { IoMoonOutline } from "react-icons/io5";
import { IoMdSunny } from "react-icons/io";

const Navbar: React.FC = () => {
  // isDark tracks whetherdark mode is currently active
  const [isDark, setIsDark] = useState<boolean>(false);

  // When isDark changes, add or remove the "dark" class on the <html> element
  // Tailwind dark mode reads this class to apply dark: style

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDark]);
  return (
    <nav className="shadow-lg bg-[#ffffff] dark:bg-[#2B3945] text-[#111517] sticky z-20">
      <div className="max-w-360 flex items-center justify-between mx-auto px-6 py-5 md:px-16 ">
        <Link
          to="/"
          className="text-lg text-[#111517] dark:text-[#ffffff] md:text-2xl font-extrabold no-underline"
        >
          Where in the world?
        </Link>
        <button
          type="button"
          aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
          onClick={() => {
            setIsDark(!isDark);
          }}
          className="flex items-center gap-2 cursor-pointer bg-transparent border-none text-[#111517] dark:text-[#ffffff] text-sm font-semibold"
        >
          {isDark ? <IoMdSunny aria-hidden="true" /> : <IoMoonOutline aria-hidden="true" />}
          {isDark ? "Light Mode" : "Dark Mode"}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
