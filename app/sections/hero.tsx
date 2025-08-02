import ExternalLink from "@/components/external-link";
import { Download } from "lucide-react";
import { Monoton } from "next/font/google";
import Link from "next/link";

const monoton = Monoton({
  variable: "--font-monoton",
  subsets: ["latin"],
  weight: "400",
});

const defaultProfile = {
  name: "Umesh Chandra Dani",
  designation: "Full Stack Software Engineer",
  intro_text:
    "Senior Full Stack Engineer (MERN, Flutter) ⚙️ | AWS & DevOps 🚀 |\nAI Agent & Assistant Builder 🤖 | Machine Learning Enthusiast 📊 |\nDistributed & Realtime Systems 📡 | Anime & Coffee Addict☕",
  social_links: [
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/umesh-chandra-dani-35b044253/",
    },
    {
      name: "Github",
      url: "https://github.com/hiumesh",
    },
    {
      name: "Email",
      label: "E-mail me",
      url: "mailto:daniumeshchandra.se@gmail.com",
    },
  ],
  resume_url:
    "https://umesh-local-development.s3.ap-south-1.amazonaws.com/public/umesh-chandra-dani-cv.pdf",
};

export default function HeroSection({
  profile = defaultProfile,
}: {
  profile?: typeof defaultProfile;
}) {
  return (
    <section id="hero" className="relative scroll-mt-0 overflow-hidden">
      {/* <div className="absolute top-0 z-[-2] h-screen w-screen bg-white bg-[]"></div> */}
      <div className="absolute -z-10 inset-0 h-full w-full bg-[radial-gradient(100%_50%_at_50%_0%,rgba(0,163,255,0.13)_0,rgba(0,163,255,0)_50%,rgba(0,163,255,0)_100%),linear-gradient(to_right,#73737320_1px,transparent_1px),linear-gradient(to_bottom,#73737320_1px,transparent_1px)] bg-[size:100%_100%,20px_20px,20px_20px]" />
      <div className="absolute bottom-0 left-[-20%] right-0 top-[-10%] h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle_farthest-side,rgba(255,0,182,.15),rgba(255,255,255,0))]"></div>
      <div className="absolute bottom-0 right-[-20%] top-[-10%] h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle_farthest-side,rgba(255,0,182,.15),rgba(255,255,255,0))]"></div>

      <div className="py-10 px-10 md:px-0 md:pl-20 space-y-5 max-w-5xl mx-auto">
        <h4 className="text-xl">Hi, I&apos;m</h4>
        <h1
          className={`${monoton.className} text-5xl md:text-6xl font-extrabold uppercase`}
        >
          Umesh
          <br /> Chandra <span className="hidden md:inline">&nbsp;&nbsp;</span>
          Dani
        </h1>
        <h2 className={`text-5xl font-bold`}>
          Full <span className="text-primary">Stack</span> Software <br />
          Engineer
        </h2>
        <p className="text-lg max-w-xl sm:whitespace-pre">
          {profile.intro_text}
        </p>
        <div className="mt-2 flex items-center gap-4 font-accent lowercase md:gap-8 md:text-lg">
          {profile.social_links.map((link) => (
            <ExternalLink
              key={link.name}
              href={link.url}
              title={link.name}
              icon
            >
              <span>{link?.label || link.name}</span>
            </ExternalLink>
          ))}
          {/* <ExternalLink href="#" title={"LinkedIn"} icon>
            <span>LinkedIn</span>
          </ExternalLink>

          <ExternalLink href="#" title={"GitHub"} icon>
            <span>GitHub</span>
          </ExternalLink>

          <ExternalLink href="#" title={"Email"} icon>
            <span>E-mail me</span>
          </ExternalLink> */}
        </div>
        <Link
          href={profile.resume_url}
          className="py-2 px-4 inline-flex items-center justify-center gap-2 rounded-full bg-primary text-white"
        >
          <Download className="size-4" /> Get Resume
        </Link>
      </div>
    </section>
  );
}
