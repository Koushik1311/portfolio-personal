"use client";

import { ExperienceData } from "@/data/experience";

export default function Experience() {
  return (
    <section className="max-w-4xl mx-auto px-9 py-16">
      <h2>Experience</h2>
      <div className="relative border-l border-gray-300 dark:border-gray-700">
        {ExperienceData.map((exp, i) => (
          <div key={i} className="mb-10 ml-6 text-start">
            {/* Dot */}
            <span className="absolute -left-1.5 w-3 h-3 bg-leaf rounded-full border border-white dark:border-gray-900" />

            {/* Content */}
            <h3 className="text-lg font-semibold">{exp.title}</h3>
            <p className="text-sm text-muted-foreground">
              {exp.company} • {exp.startingDate}
            </p>
            <ul className="list-disc list-inside mt-2 text-sm text-gray-600 dark:text-gray-400">
              {exp.description.map((p, idx) => (
                <li key={idx}>{p}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
