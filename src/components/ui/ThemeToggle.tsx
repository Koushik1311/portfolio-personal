"use client";

import { useTheme } from "next-themes";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Monitor, Moon, Sun } from "lucide-react";

const themes = [
  { name: "light", icon: <Sun className="h-5 w-5" /> },
  { name: "dark", icon: <Moon className="h-5 w-5" /> },
  { name: "system", icon: <Monitor className="h-5 w-5" /> },
];

export default function ThemeToggle() {
  const { theme, setTheme, systemTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  // pick icon based on applied theme
  const currentTheme = theme === "system" ? systemTheme : theme;
  const active = themes.find((t) => t.name === currentTheme);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <motion.div
        initial={false}
        animate={{
          width: isOpen ? "auto" : "2.5rem",
          height: isOpen ? "10rem" : "2.5rem",
        }}
        transition={{
          duration: 0.4,
          ease: [0.4, 0, 0.2, 1],
          type: "spring",
          stiffness: 300,
          damping: 30,
        }}
        className="overflow-hidden rounded-2xl dark:bg-white/10 backdrop-blur-md shadow-lg"
      >
        <AnimatePresence>
          {isOpen ? (
            <motion.div
              key="expanded"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="flex flex-col p-2 space-y-2"
            >
              {themes.map((t) => (
                <motion.button
                  key={t.name}
                  onClick={() => {
                    setTheme(t.name);
                    setIsOpen(false);
                  }}
                  className={`flex items-center justify-center p-2 rounded-xl transition-colors hover:bg-white/20`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.1 }}
                >
                  {t.icon}
                </motion.button>
              ))}
            </motion.div>
          ) : (
            <motion.button
              key="collapsed"
              onClick={() => setIsOpen(true)}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="flex items-center justify-center p-2 w-full h-full"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {active?.icon}
            </motion.button>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
