import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

export default function FooterSection({
  linkedInUrl = "https://www.linkedin.com/in/umesh-chandra-dani-35b044253/",
  githubUrl = "https://github.com/hiumesh",
  codeRepoUrl = "https://github.com/hiumesh/portfolio",
}: {
  linkedInUrl?: string;
  githubUrl?: string;
  codeRepoUrl?: string;
}) {
  return (
    <footer className="relative border-t">
      <div className="absolute inset-0 z-[-1] size-full bg-[image:repeating-linear-gradient(315deg,_var(--pattern-fg)_0,_var(--pattern-fg)_1px,_transparent_0,_transparent_50%)] bg-[size:10px_10px]" />
      <div className="max-w-5xl mx-auto py-10 px-10 lg:px-0 space-y-4 flex flex-col md:flex-row items-start justify-between">
        <div className="space-y-2">
          <h2 className="text-2xl font-bold">
            <span className="font-normal">2025</span> Umesh Chandra{" "}
            <span className="text-primary">Dani</span>
          </h2>
          <p className="text-base">
            This portfolio was build with{" "}
            <Link
              href="https://nextjs.org/"
              className="inline-flex items-end group"
            >
              Next.js@15
              <ArrowUpRight
                strokeWidth={1.4}
                className="size-4 group-hover:rotate-45"
              />
            </Link>
          </p>
          <p>
            View source{" "}
            <Link href={codeRepoUrl} className="inline-flex items-end group">
              code
              <ArrowUpRight
                strokeWidth={1.4}
                className="size-4 group-hover:rotate-45"
              />
            </Link>
          </p>
        </div>
        <div className="flex gap-4">
          <Link
            href={linkedInUrl}
            className="text-lg font-medium flex items-center gap-1 hover:text-primary"
          >
            LinkedIn <ArrowUpRight strokeWidth={1.4} />
          </Link>
          <Link
            href={githubUrl}
            className="text-lg font-medium flex items-center gap-1 hover:text-primary"
          >
            Github
            <ArrowUpRight strokeWidth={1.4} />
          </Link>
        </div>
      </div>
    </footer>
  );
}
