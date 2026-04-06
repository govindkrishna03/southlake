"use client";
import { Cal_Sans} from "next/font/google"; // Ensure this is used or removed if not needed
import { Terminal } from "@/components/ui/terminal";
const calSans = Cal_Sans({
  subsets: ["latin"],
  weight: "400",
});
export default function HeroSection() {
  return (
    <section className={`${calSans.className} h-screen flex items-center px-6 md:px-12 lg:px-20 justify-center tracking-wide`}>
      
      <div className="grid md:grid-cols-2 gap-12 items-center w-full py-20 lg:py-0 ">
        
        {/* LEFT */}
        <div className="mt-20 md:mt-0 text-center md:text-left">
          <h1 className="text-4xl md:text-6xl font-semibold leading-tight">
            Engineering secure and scalable digital systems.
          </h1>

          <p className="mt-6 text-[var(--foreground)] opacity-70 max-w-lg text-2xl mx-auto md:mx-0">
            Built with reliability, accountability, and long-term trust.
          </p>

          <div className="mt-10 flex gap-4 justify-center md:justify-start">

            <button className="px-6 py-3 rounded-lg bg-[var(--foreground)] text-[var(--background)]">
              Connect with us
            </button>
          </div>
        </div>

        {/* RIGHT - Terminal now visible on all devices */}
        <div className="flex justify-center md:justify-end mt-12 md:mt-0 w-full">
          <div className="w-full max-w-md md:max-w-none">
            <Terminal
              username="southlake"
              typingSpeed={40}
              commands={[
                "initialize system",
                "load security modules",
                "deploy scalable architecture",
                "start southlake",
              ]}
              outputs={{
                0: ["✔ system initialized"],
                1: ["✔ encryption layer active", "✔ IAM configured"],
                2: ["✔ cloud nodes ready", "✔ load balancer active"],
                3: ["✔ southlake running"],
              }}
            />
          </div>
        </div>
              
      </div>

    </section>
  );
}