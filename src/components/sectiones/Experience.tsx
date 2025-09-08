"use client";

import { ExperienceData } from "@/data/experience";
import { playfair } from "@/lib/utils";
import { ArrowRight, MoveRight } from "lucide-react";
import Link from "next/link";

export default function Experience() {
  return (
    <section className="max-w-4xl mx-auto px-9 mt-28">
      <div className="flex items-center justify-between">
        <h2 className={`${playfair.className} text-2xl lg:text-3xl`}>
          Experience
        </h2>
        <div className="flex-1 border-t-2 border-gray-300 mx-4" />
        <Link
          href={"/projects"}
          className="hover:text-gray-800 transition-colors font-medium"
        >
          See all
        </Link>
      </div>

      <ul className="text-start mt-6">
        {ExperienceData.map((exp, i) => (
          <li key={i}>
            <Link href={`/experience/${exp.id}`} className="group">
              <div className="py-8 flex items-center justify-between">
                <div className="">
                  <h3 className={`${playfair.className} text-xl`}>
                    {exp.title}
                  </h3>
                  <p>
                    {exp.startingDate} - {exp.endingDate}
                  </p>
                </div>
                <div className="w-12 h-12 rounded-full border border-gray-300 flex items-center justify-center">
                  <ArrowRight className="transform transition-transform duration-300 group-hover:-rotate-45" />
                </div>
              </div>
            </Link>
            <div className="border-t-1 border-gray-300" />
          </li>
        ))}
      </ul>
    </section>
  );
}
