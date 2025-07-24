// import Image from "next/image";
import HeroSection from "./sections/hero";
import Navbar from "@/components/navbar";

export default function Home() {
  return (
    <div className="">
      <header className="sticky top-0 z-50">
        <div className="mx-auto max-w-5xl">
          <Navbar />
        </div>
      </header>
      <main>
        <div className="mx-auto max-w-5xl">
          <HeroSection />
        </div>
      </main>
      <footer>Footer</footer>
    </div>
  );
}
