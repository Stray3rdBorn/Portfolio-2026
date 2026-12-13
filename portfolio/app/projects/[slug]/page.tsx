import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { publishedProjects } from "@/lib/data";

export const instant = false;
interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return publishedProjects.map((project) => ({
    slug: project.slug,
  }));
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = publishedProjects.find((p) => p.slug === slug);

  if (!project) notFound();

  const captions: Record<string, string[]> = {
    decadome: [
      "Gameplay: surviving waves in the arena",
      "Live leaderboard: scores ranked from Redis",
    ],
    campfire: [
      "Rooms page: create or join by ID, edit or delete rooms",
      "Chat room: real time messages over WebSockets",
    ],
    "lua-project": [
      "Gameplay: jumping over the enemy, 1 point per jump",
      "Game over: instant restart loop",
    ],
    "portfolio-2026": [
      "Home page in light mode with red accent",
      "Projects page in dark mode with turquoise accent",
    ],
    SentinelCX: [
      "Analyst page: login",
      "Analyst page: view cases, give feedback, and see the score",
    ],
    "nudge-wireless-trackpad": [
      "Console: the PC side showing the QR code, connected phones & the entire menu",
      "Pairing: scanning the QR code from console sends you here",
      "Remote: the trackpad screen on the phone",
      "Prompt: confirmation pop up, shown for revoke, disconnect as well",
      "Disconnect: page redirecting users to reconnect if connection dropped",
    ],
  };

  return (
    <Section className="pt-32">
      <Link
        href="/projects"
        className="text-sm font-semibold text-accent hover:underline mb-8 inline-block"
      >
        ← Back to Projects
      </Link>

      <h1 className="font-serif text-4xl md:text-5xl font-medium">
        {project.title}
      </h1>
      <p className="mt-4 text-muted">{project.year}</p>

      <div className="mt-10 max-w-5xl space-y-6 text-lg text-muted leading-relaxed text-justify">
        {project.longDescription.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>

      {project.images &&
        project.images.length > 0 &&
        project.slug !== "nudge-wireless-trackpad" && (
          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl">
            {project.images.map((img, index) => {
              const caption = captions[project.slug]?.[index] ?? "";
              return (
                <div key={img} className="flex flex-col">
                  <div className="rounded-2xl border border-border overflow-hidden bg-surface">
                    <Image
                      src={img}
                      alt={`${project.title} screenshot ${index + 1}`}
                      width={1600}
                      height={900}
                      className="w-full h-auto"
                      priority={index === 0}
                    />
                  </div>
                  {caption && (
                    <p className="mt-2 text-sm text-muted text-center">
                      {caption}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        )}
      {/* Nudge only: wide console image on top, four tall phone screenshots in a 2 by 2 grid below */}
      {project.slug === "nudge-wireless-trackpad" &&
        project.images &&
        project.images.length > 0 && (
          <div className="mt-16 max-w-5xl">
            {/* Console image in its own full width row, with its caption */}
            <div className="flex flex-col">
              <div className="rounded-2xl border border-border overflow-hidden bg-surface">
                <Image
                  src={project.images[0]}
                  alt={`${project.title} screenshot 1`}
                  width={1600}
                  height={900}
                  className="w-full h-auto"
                  priority
                />
              </div>
              {captions[project.slug]?.[0] && (
                <p className="mt-2 text-sm text-muted text-center">
                  {captions[project.slug][0]}
                </p>
              )}
            </div>

            {/* Remaining four images in two columns, each with its caption below */}
            <div className="mt-6 mx-auto grid max-w-xl grid-cols-2 gap-6">
              {project.images.slice(1).map((img, index) => {
                const caption = captions[project.slug]?.[index + 1] ?? "";
                return (
                  <div key={img} className="flex flex-col">
                    <div className="relative aspect-[1/2] rounded-2xl border border-border overflow-hidden bg-surface">
                      <Image
                        src={img}
                        alt={`${project.title} screenshot ${index + 2}`}
                        fill
                        sizes="(min-width: 768px) 288px, 50vw"
                        className="object-contain"
                      />
                    </div>
                    {caption && (
                      <p className="mt-2 text-sm text-muted text-center">
                        {caption}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      <div className="mt-16 flex flex-wrap gap-4">
        {project.liveUrl && (
          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
            <Button variant="primary">
              {project.liveLabel ?? "View Site"}
            </Button>
          </a>
        )}
        {project.githubUrl && (
          <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
            <Button variant="ghost">View Source Code</Button>
          </a>
        )}
      </div>
    </Section>
  );
}
