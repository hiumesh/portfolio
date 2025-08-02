import TagCodeBlock from "@/components/tag-code-block";
import { OBJECT_BASE_URL } from "@/lib/config";
import { cn } from "@/lib/utils";
import Image from "next/image";

const defaultSkills = {
  "l&f": [
    {
      name: "JavaScript",
      slug: "javascript.svg",
    },
    {
      name: "TypeScript",
      slug: "typescript.svg",
    },
    {
      name: "Node",
      slug: "nodejs.svg",
    },
    {
      name: "Python",
      slug: "python.svg",
    },
    {
      name: "Go",
      slug: "golang.svg",
      background: true,
    },
    {
      name: "Express",
      slug: "expressjs.svg",
      background: true,
    },
    {
      name: "FastAPI",
      slug: "fastapi.svg",
    },
    {
      name: "Flutter",
      slug: "flutter.svg",
    },
    {
      name: "Nest.js",
      slug: "nestjs.svg",
    },
    {
      name: "Next.js",
      slug: "nextjs_icon_dark.svg",
    },
    {
      name: "React.js",
      slug: "react_dark.svg",
    },
    {
      name: "LangChain & LangGraph",
    },
  ],
  "c&d": [
    {
      name: "AWS",
      slug: "aws_light.svg",
      background: true,
    },
    {
      name: "Docker",
      slug: "docker.svg",
    },
    {
      name: "CI/CD",
    },
    {
      name: "Redis",
      slug: "redis.svg",
    },
    {
      name: "PostgreSQL",
      slug: "postgresql.svg",
    },
    {
      name: "MongoDB",
      slug: "mongodb.svg",
    },
    {
      name: "Git",
      slug: "git.svg",
    },

    {
      name: "Linux",
      slug: "linux.svg",
    },
    {
      name: "Kubernetes",
      slug: "kubernetes.svg",
    },
    {
      name: "Supabase",
      slug: "supabase.svg",
    },
    {
      name: "Firebase",
      slug: "firebase.svg",
    },
  ],
  others: [
    {
      name: "Microservices",
    },
    {
      name: "System Design",
    },
    {
      name: "Cloud Architect",
    },
    {
      name: "Distributed & Realtime Systems",
    },
    {
      name: "Database Modeling",
    },
    {
      name: "REST",
    },
    {
      name: "Frontend",
    },
    {
      name: "Backend",
    },
    {
      name: "English",
    },
    {
      name: "Hindi",
    },
  ],
};

export default function AboutSection({
  skills = defaultSkills,
}: {
  skills?: typeof defaultSkills;
}) {
  return (
    <section id="about" className="scroll-mt-20 px-10 lg:px-0">
      <TagCodeBlock label="Details" status="availableNow" className="text-2xl">
        <div className="flex flex-col gap-2">
          <h2 className="text-xl">
            I&apos;m a Full-Stack Developer | Real-Time Systems | AI Assistant
            Builder
          </h2>

          <p className="text-muted-foreground">
            With 2 years of hands-on experience, I specialize in crafting
            scalable, high-performance web applications using the MERN stack,
            integrated with real-time systems, AI-powered assistants, and DevOps
            workflows. From building SaaS platforms and mobile apps to
            developing intelligent agents with LangGraph, my work bridges
            practical engineering with innovation. Whether it’s optimizing
            database performance, integrations, or visualizing and processing
            2GB+ datasets in real-time, I bring a product-first mindset and a
            passion for solving real-world problems with clean code and smart
            systems.
          </p>
        </div>

        <div className="relative w-full pt-12">
          <TagCodeBlock label="TechStack" expanded={true} className="text-2xl">
            <div className="space-y-5">
              <div className="space-y-2">
                <h3 className="text-lg text-muted-foreground">
                  Languages & Frameworks:
                </h3>
                <SkillsList skills={skills["l&f"]} />
              </div>
              <div className="space-y-2">
                <h3 className="text-lg text-muted-foreground">
                  Cloud & DevOps:
                </h3>
                <SkillsList skills={skills["c&d"]} />
              </div>
              <div className="space-y-2">
                <h3 className="text-lg text-muted-foreground">Others:</h3>
                <SkillsList skills={skills.others} />
              </div>
            </div>
          </TagCodeBlock>
        </div>
      </TagCodeBlock>
    </section>
  );
}

function SkillsList({
  skills,
}: {
  skills: {
    name: string;
    slug?: string;
    background?: boolean;
  }[];
}) {
  return (
    <ul className="flex gap-2 flex-wrap">
      {skills.map((skill) => (
        <li
          key={skill.name}
          className={cn(
            "flex gap-1 items-center border rounded-full px-3 py-1"
            // skill.background && "bg-white text-black"
          )}
        >
          {skill.slug ? (
            <div
              className={cn(
                "relative size-6 rounded-full",
                skill.background && "bg-white"
              )}
            >
              <Image
                key={skill.name}
                src={`${OBJECT_BASE_URL}/skills/${skill.slug}`}
                alt={skill.name}
                fill
                className="object-contain p-1"
              />
            </div>
          ) : null}

          {skill.name}
        </li>
      ))}
    </ul>
  );
}
