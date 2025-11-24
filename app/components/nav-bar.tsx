
import { NAV_LINKS, NAV_SYSTEM_ICONS } from "./constants";
import Image from "next/image";
import { DateTime } from "./date-time";
import { Suspense } from "react";

const NavBar = ({}) => {

  return (
    <nav className="flex relative justify-between items-center bg-transparent z-50 p-2 backdrop-blur-3xl select-none">
      <div className="flex gap-6 items-center">
        <Image
          src="/images/logo.svg"
          alt="logo"
          width={14}
          height={14}
          className="invert h-4 w-4"
        />
        <span className="text-sm font-bold text-white/70">
          Wilber&apos;s Portfolio
        </span>
        <ul className="flex gap-4">
          {NAV_LINKS.map((link) => (
            <li key={link.id}>
              <span className="text-sm font-medium text-white/70">
                {link.name}
              </span>
            </li>
          ))}
        </ul>
      </div>
      <div className="w-[200px] h-full bg-black rounded-b-xl absolute top-0 right-[50%] translate-x-[50%]">
        {/* MacOs Notch */}
      </div>
      <div className="flex items-center gap-4">
        <ul className="flex gap-4">
          {NAV_SYSTEM_ICONS.map((icon) => (
            <li key={icon.id}>
              <Image
                src={icon.icon}
                alt={icon.icon}
                width={18}
                height={18}
                className="invert h-4 w-4"
              />
            </li>
          ))}
        </ul>
        <Suspense fallback={<div>...</div>}>
          <DateTime />
        </Suspense>
      </div>
    </nav>
  );
};

export default NavBar;
