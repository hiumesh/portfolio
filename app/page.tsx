// import Image from "next/image";
import AboutSection from "./sections/about";
import HeroSection from "./sections/hero";
import Navbar from "@/components/navbar";
import WorkExperienceSection from "./sections/work-experience";
import ContactSection from "./sections/contact";
import SolutionsSection from "./sections/solutions";
import FooterSection from "./sections/footer";

export default function Home() {
  return (
    <div>
      {/* <div className="relative h-full w-full bg-slate-950">
        <div className="absolute bottom-0 left-[-20%] right-0 top-[-10%] h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle_farthest-side,rgba(255,0,182,.15),rgba(255,255,255,0))]"></div>
        <div className="absolute bottom-0 right-[-20%] top-[-10%] h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle_farthest-side,rgba(255,0,182,.15),rgba(255,255,255,0))]"></div>
      </div> */}
      <header className="sticky top-0 z-50 bg-background/80 border-b">
        <div className="mx-auto max-w-5xl">
          <Navbar />
        </div>
      </header>
      <main>
        <HeroSection />

        <div className="mx-auto max-w-5xl">
          <AboutSection />

          <WorkExperienceSection />
          <SolutionsSection />
          <ContactSection />
        </div>
      </main>
      <FooterSection />
    </div>
  );
}
