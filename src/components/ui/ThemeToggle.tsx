"use client";

import { useTheme } from "next-themes";
import { useState } from "react";

export default function ThemeToggle() {
  const { setTheme } = useTheme();
  const [toggle, setToggle] = useState(false);
  return (
    <div className="relative">
      <button onClick={() => setToggle(!toggle)}>Theme</button>
      {toggle && (
        <div>
          <button
            onClick={() => {
              setTheme("light");
              setToggle(false);
            }}
          >
            Light
          </button>
          <button
            onClick={() => {
              setTheme("dark");
              setToggle(false);
            }}
          >
            Dark
          </button>
        </div>
      )}
    </div>
  );
}
