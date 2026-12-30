import { ArrowLeft, Compass, FileText, Github, Mail } from "lucide-react";
import Link from "next/link";
import Card, { IconBadge } from "../components/bento/Card";
import ThemeToggle from "../components/bento/ThemeToggle";
import { data } from "../data/data";

const NotFound = () => {
  return (
    <main className="mx-auto flex min-h-screen max-w-[1192px] items-center justify-center px-4 py-12">
      <Card className="w-full max-w-lg border border-border p-6 sm:p-8">
        <ThemeToggle className="absolute right-4 top-4" />

        <div className="flex items-center gap-3">
          <IconBadge>
            <Compass className="h-5 w-5" />
          </IconBadge>
          <span className="inline-flex items-center gap-2 rounded-full bg-pill px-3 py-1 text-xs font-medium text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-rose-500" aria-hidden="true" />
            Error 404
          </span>
        </div>

        <h1 className="mt-6 text-3xl font-bold tracking-[-0.04em] text-foreground sm:text-4xl">
          Page not found
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
          The page you&apos;re looking for doesn&apos;t exist or may have been moved. You can head back home or check out my work below.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-[10px] bg-primary px-4 py-2.5 text-sm font-bold text-primary-foreground transition-opacity hover:opacity-85"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>

          <a
            href={data.socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-[10px] bg-pill px-3.5 py-2.5 text-sm font-medium text-foreground transition-opacity hover:opacity-80"
          >
            <Github className="h-4 w-4" />
            GitHub
          </a>

          <a
            href={data.resume.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-[10px] bg-pill px-3.5 py-2.5 text-sm font-medium text-foreground transition-opacity hover:opacity-80"
          >
            <FileText className="h-4 w-4" />
            Resume
          </a>

          <a
            href={`mailto:${data.email}`}
            className="inline-flex items-center gap-2 rounded-[10px] bg-pill px-3.5 py-2.5 text-sm font-medium text-foreground transition-opacity hover:opacity-80"
          >
            <Mail className="h-4 w-4" />
            Email
          </a>
        </div>
      </Card>
    </main>
  );
};

export default NotFound;
