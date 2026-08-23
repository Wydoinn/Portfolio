import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Resume from "@/components/Resume";
import { profile } from "@/lib/data";

export const metadata: Metadata = {
  title: "Santhosh - Portfolio",
  description: `Resume for ${profile.name}`,
};

export default function ResumePage() {
  return (
    <main>
      <Nav />
      <div className="pt-14">
        <Resume />
      </div>
    </main>
  );
}
