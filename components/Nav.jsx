"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
    {name: "home", path: "/"},
    {name: "services", path: "/services"},
    {name: "resume", path: "/resume"},
    {name: "work", path: "/work"},
    {name: "contact", path: "/contact"},
];

const Nav = () => {
    const pathname = usePathname();
  return (
    <nav className="flex gap-8">
        {links.map((link, index) => {
            return <Link
  href={link.path}
  key={index}
  style={{
    color: link.path === pathname ? "#00ff99" : "#ffffff",
    borderBottom: link.path === pathname ? "2px solid #00ff99" : "2px solid transparent",
    transition: "color 0.3s ease, border-bottom 0.3s ease",
    paddingBottom: "2px",
  }}
  className="hover:text-[#00ff99] hover:border-[#00ff99]"
>
  {link.name}
</Link>








        })}
    </nav>
  )
}

export default Nav
