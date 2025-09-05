"use client";

import { playfair } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";

export default function LatestWork() {
  return (
    <section className="max-w-4xl mx-auto px-9">
      <div className="flex items-center justify-between">
        <h2 className={`${playfair.className} text-2xl lg:text-3xl`}>
          Latest Work
        </h2>
        <div className="flex-1 border-t-2 border-gray-300 mx-4" />
        <Link
          href={"/projects"}
          className="hover:text-gray-800 transition-colors font-medium"
        >
          See all
        </Link>
      </div>

      <div className="grid grid-cols-2 mt-6">
        <Link href={"/projects/diarist"}>
          <div className="text-start">
            <div className="border rounded-md">
              <Image
                src="/diarist.png"
                alt="Diarist"
                width={500}
                height={500}
                priority={true}
                quality={100}
                className="rounded-md"
              />
            </div>
            {/* Tags */}
            <div className="flex items-center gap-2 flex-wrap mt-4">
              <div className="bg-[#CAE8BD] text-gray-900 text-xs px-3 py-0.5 rounded-full font-medium">
                Published
              </div>
              <div className="bg-[#CAE8BD] text-gray-900 text-xs px-3 py-0.5 rounded-full font-medium">
                Product Hunt Day rank: #8
              </div>
            </div>
            {/* Project title */}
            <h3 className={`${playfair.className} text-xl font-normal mt-1`}>
              Diarist
            </h3>
            {/* short description */}
            <p className="text-base font-normal text-gray-600">
              Personal digital diary
            </p>
          </div>
        </Link>
      </div>
    </section>
  );
}
