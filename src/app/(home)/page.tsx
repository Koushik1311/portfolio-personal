import LatestWork from "@/components/sectiones/LatestWork";
import { playfair } from "@/lib/utils";

export default function HomePage() {
  return (
    <main className="text-center pb-10">
      {/* Hero Section */}
      <section className="h-screen flex flex-col items-center justify-center gap-4">
        <div>
          <div className={`${playfair.className} text-4xl lg:text-7xl`}>
            <h1 className="dark:text-gray-500 text-gray-600 mb-1">
              I&apos;m Koushik
            </h1>
            <h2 className="">Full Stack Developer.</h2>
          </div>
          <p className="mt-6 text-xl lg:text-2xl text-gray-600 dark:text-gray-500">
            India-based software maker for real-world problems.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <button className="bg-[#CAE8BD] text-gray-900 text-base px-9 py-4 rounded-2xl font-medium cursor-pointer">
              See work
            </button>
            <button className="bg-gray-800 text-white px-9 py-4 rounded-2xl font-medium cursor-pointer">
              Contact
            </button>
          </div>
        </div>
      </section>

      {/* Latest Work Section */}
      <LatestWork />

      {/* Experience Section */}

      {/* Skills Section */}

      {/* Contact Section */}
    </main>
  );
}
