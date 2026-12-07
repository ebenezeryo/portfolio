import type { Metadata } from "next";
import Experience from "@/components/sections/Experience";

export const metadata: Metadata = {
  title: "Experience",
};

export default function ExperiencePage() {
  return (
    <main>
      <div className="pt-20">
        <Experience />
      </div>
    </main>
  );
}
