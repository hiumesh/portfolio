import {
  AppWindow,
  Bot,
  Database,
  LayoutDashboard,
  Rocket,
  Webhook,
} from "lucide-react";
import Link from "next/link";
import { JSX } from "react";

type IconKey =
  | "app_window"
  | "database"
  | "webhook"
  | "rocket"
  | "bot"
  | "default";

type Solution = {
  icon: IconKey;
  title: string;
  description: string;
};

const defaultSolutions: Solution[] = [
  {
    icon: "app_window",
    title: "Web & App Development",
    description:
      "I craft responsive and scalable web and mobile applications tailored to your business needs using React, Next.js, and Flutter.",
  },
  {
    icon: "database",
    title: "Database Architecture",
    description:
      "I design clean, optimized databases using PostgreSQL and Redis to ensure fast performance, seamless data handling, and long-term scalability.",
  },
  {
    icon: "webhook",
    title: "Custom API Solutions",
    description:
      "I develop secure, efficient APIs and integrations that connect your systems smoothly with third-party services and internal tools.",
  },
  {
    icon: "rocket",
    title: "Performance Engineering",
    description:
      "I fine-tune systems for speed and reliability through smart caching, query optimization, and real-time data streaming strategies.",
  },
  {
    icon: "bot",
    title: "AI-Powered Automation",
    description:
      "I build AI assistants and automation agents that streamline tasks like data entry, document processing, and decision support—boosting productivity.",
  },
];

const iconMap: Record<IconKey, JSX.Element> = {
  app_window: <AppWindow />,
  database: <Database />,
  webhook: <Webhook />,
  rocket: <Rocket />,
  bot: <Bot />,
  default: <LayoutDashboard />,
};

export default function SolutionsSection({
  solutions = defaultSolutions,
}: {
  solutions?: Solution[];
}) {
  return (
    <section id="solutions">
      <div className="py-10 px-10 lg:px-0 space-y-8">
        <div className="text-center">
          <h4 className="text-lg text-green-500">What do I offer</h4>
          <h1 className="text-5xl font-medium text-muted-foreground">
            <span className="text-foreground">Designing Solutions</span>{" "}
            Customized to Meet
            <br /> Your Requirements
          </h1>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {solutions.map((solution, index) => (
            <div key={index} className="space-y-4 p-4 border rounded-2xl">
              <div className="text-primary">
                {iconMap[solution.icon] || iconMap["default"]}
              </div>
              <h1 className="text-2xl font-medium">{solution.title}</h1>
              <p className="text-muted-foreground">{solution.description}</p>
            </div>
          ))}
        </div>
        <p className="text-center">
          Excited to take on new projects and collaborates,
          <br /> lets chat about your ideas.{" "}
          <Link href="#contact" className="text-green-400">
            Reach Out
          </Link>
        </p>
      </div>
    </section>
  );
}
