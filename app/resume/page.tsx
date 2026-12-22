import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Resume from "@/components/Resume";
import { profile } from "@/lib/data";

export const metadata: Metadata = {
  title: "Resume | Santhosh",
  description: `Resume for ${profile.name}`,
};

export default function ResumePage() {
  return (
    <main>
      <header className="mast">
        <div className="wrap bar">
          <Link href="/" className="brand">
            <Image src="/favicon.svg?v=2" width={29} height={29} alt="" />
            {profile.name}
          </Link>
          <Link href="/" className="btn">
            ← Back home
          </Link>
        </div>
      </header>
      <Resume />
    </main>
  );
}
