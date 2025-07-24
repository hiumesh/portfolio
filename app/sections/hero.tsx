import { Monoton } from "next/font/google";

const monoton = Monoton({
  variable: "--font-monoton",
  subsets: ["latin"],
  weight: "400",
});

export default function HeroSection() {
  return (
    <section>
      <div className="py-10 space-y-5">
        <h4 className="text-xl">Hi, I&apos;m</h4>
        <h1
          className={`${monoton.className} text-6xl font-extrabold uppercase`}
        >
          Umesh
          <br /> Chandra
          <br /> Dani
        </h1>
        <h2 className={`text-5xl font-bold`}>
          Full Stack <br /> Software Engineer
        </h2>
        <p className="text-lg">
          Senior Full Stack Engineer (MERN, Flutter) ⚙️ | AWS & DevOps 🚀 |
          <br /> AI Agent & Assistant Builder 🤖 | Machine Learning Enthusiast
          📊 <br /> | Distributed & Realtime Systems 📡 | Anime & Coffee Addict
          ☕
        </p>
      </div>
    </section>
  );
}
