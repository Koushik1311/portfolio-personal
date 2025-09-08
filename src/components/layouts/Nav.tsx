"use client";

import { cn } from "@/lib/utils";
import {
  House,
  FolderGit2,
  Briefcase,
  CodeXml,
  BookOpenText,
  Mail,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  {
    label: "Home",
    link: "/",
    icon: House,
  },
  {
    label: "Projects",
    link: "/projects",
    icon: FolderGit2,
  },
  {
    label: "Experience",
    link: "/experience",
    icon: Briefcase,
  },
  {
    label: "Skills",
    link: "/skills",
    icon: CodeXml,
  },
  {
    label: "About",
    link: "/about",
    icon: BookOpenText,
  },
  {
    label: "Contact",
    link: "/contact",
    icon: Mail,
  },
];

export default function Nav() {
  const pathname = usePathname();

  return (
    <div className="fixed top-6 left-1/2 -translate-x-1/2 px-4 z-50">
      <nav className="bg-white/3 backdrop-blur-xl border dark:border-white/10 rounded-full p-2 flex items-center justify-center gap-2">
        {navLinks.map((link) => (
          <Link
            key={link.label}
            href={link.link}
            className={cn(
              "w-12 h-12 rounded-full p-3 flex items-center justify-center hover:bg-white/10 transition-colors",
              pathname === link.link ? "border" : null
            )}
          >
            <link.icon size={24} />
          </Link>
        ))}
      </nav>
    </div>
  );
}
