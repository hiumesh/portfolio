const data = [
  {
    id: 1,
    name: "Panchavaktra Advisory LLP (Startup)",
    location: "Gurugram, Haryana, India",
    logo: "/pv-logo.png",
    role: "Project Lead",
    period: "07/2024-Present",
    description: [
      "Led the design and development of multiple SaaS applications using MERN Stack, along with some of their mobile counterparts in Flutter, focused on scalability, client-specific customization, and successful production deployment, with several applications actively serving end-users.",
      "Designed and implemented scalable APIs and background workers for managing first- and third-party integration, verifying payments and heavy and large file processes using Node.js, Python, SQS, Lambda, and other AWS cloud technologies that serve thousands of requests daily. Enhanced system performance by designing efficient database schemas, implementing indexing, optimizing queries, and introducing caching strategies — resulting in a 20% improvement in data retrieval efficiency.",
      "Built a real-time distributed system leveraging WebSockets and Server Sent Events (SSE) to enable instant data transmission and event updates, reducing data latency by 30% and significantly improving the overall user experience.",
      "Developed an AI-powered assistant using the LangGraph framework, capable of querying databases via natural language, filling forms through an interactive UI, and providing actionable insights — boosting client productivity and saving operational time. Also built an invoice processing OCR and reconciliation agent.",
      "Led the development of several products E2E, from identifying system requirements and partner dependencies to workload balancing, software implementation, engineering, testing, and configuring metrics, alarms, monitors, and dashboards.",
      "Enriched system metrics by integrating the platforms with telemetry; facilitated in-depth logging by correlating APIs with vector contexts.",
      "Continuous Integration/Deployment Pipeline Integration, pull requests, code reviews, load/stress testing, unit/integration/e2e testing.",
    ],
  },
  {
    id: 2,
    name: "Panchavaktra Advisory LLP (Startup)",
    location: "Gurugram, Haryana, India",
    logo: "/pv-logo.png",
    role: "Full Stack Engineer",
    period: "07/2023-06/2024",
    description: [
      "Implemented SaaS applications from scratch using Next.js, Express.js, Python, Node, PostgresDB, and AWS.",
      "Dockerizing the microservices using Docker and deploying them to AWS ECS and Cloudfront.",
      "As per the tool and client requirements, implemented complex workflows, integrations, and UI designs. On the backend, developed efficient database models, optimized queries, and implemented robust error handling for high performance and fault tolerance.",
      "Managed cloud architecture, deployment processes, and CI/CD pipelines. Developed test and build scripts for each microservice and resolved production issues quickly and efficiently.",
    ],
  },
  {
    id: 3,
    name: "Panchavaktra Advisory LLP (Startup)",
    location: "Gurugram, Haryana, India",
    logo: "/pv-logo.png",
    role: "Full Stack Engineer Internship",
    period: "01/2022-06/2022",
    description: [
      "Worked on multiple SaaS projects and independently developed the application from scratch.",
      "Contributed to both frontend development using Next.js and backend development using Node.js with the Express framework.",
      "Implemented token-based authentication with refresh tokens to ensure secure and seamless user sessions, incorporating RBAC, SSO, and Google authentication.",
    ],
  },
];

export default function WorkExperienceSection() {
  return (
    <section className="scroll-mt-20" id="experience">
      <div className="py-10 px-10 lg:px-0 space-y-8">
        <div className="">
          <div className="flex flex-col lg:flex-row items-start justify-stretch gap-10">
            <div className="lg:sticky md:text-center lg:text-left top-24 space-y-6 self-start w-full lg:max-w-sm">
              {/* <div>
              <h3 className="text-muted-foreground">Skill Used</h3>
              <div className="flex flex-wrap">
                {skills.map((skill, index) => (
                <p key={index} className="text-lg p-2">
                  {skill}
                </p>
                ))}
              </div>
              </div> */}
              <div>
                <h4 className="text-lg text-green-500">• Experience</h4>
                <h1 className="text-3xl font-medium">
                  2+ Years of Building
                  <br /> Scalable Systems in Startup
                </h1>
              </div>
              <p className="text-muted-foreground md:max-w-sm lg:max-w-max mx-auto">
                Full Stack Engineer with 2 years of startup experience building
                scalable web and mobile apps using the MERN stack, real-time
                systems, and AI assistants — from backend architecture to
                production deployment.
              </p>
            </div>
            <ul className="relative space-y-16 md:mx-auto">
              <div className="absolute left-0 w-0.5   top-10 h-full bg-secondary-foreground/20" />
              {data.map((exp) => (
                <li key={exp.id} className="relative pl-8">
                  <div className="absolute box-content border-4 border-white size-4 rounded-full bg-primary top-10 left-[1px] -translate-x-1/2" />
                  <div className="space-y-0 max-w-lg">
                    <h4 className="text-muted-foreground">{exp.period}</h4>
                    <div className="flex gap-4 items-center mb-4">
                      {/* <div className="relative w-14 h-14">
                        <Image
                          src="/pv-logo.png"
                          alt="Pv Logo"
                          fill
                          className="object-contain"
                        />
                      </div> */}
                      <div>
                        <h2 className="text-2xl font-normal">{exp.name}</h2>
                        <p className="text-xl text-primary">{exp.role}</p>
                      </div>
                    </div>

                    <ul className="list-[square] pl-5">
                      {exp.description.map((item, index) => (
                        <li key={index}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div></div>
        </div>
      </div>
    </section>
  );
}
