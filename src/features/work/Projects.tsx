import { Stack } from "@mantine/core";
import { ProjectCard } from "@/components";
import { getPosts } from "@/lib/mdx";

interface ProjectsProps {
  range?: [number, number?];
  exclude?: string[];
}

export function Projects({ range, exclude }: ProjectsProps) {
  let allProjects = getPosts(["src", "content", "work"]);

  if (exclude && exclude.length > 0) {
    allProjects = allProjects.filter((post) => !exclude.includes(post.slug));
  }

  const sortedProjects = allProjects.sort((a, b) => {
    return new Date(b.metadata.publishedAt).getTime() - new Date(a.metadata.publishedAt).getTime();
  });

  const displayedProjects = range
    ? sortedProjects.slice(range[0] - 1, range[1] ?? sortedProjects.length)
    : sortedProjects;

  return (
    <Stack gap="xl" mb="40" px={{ base: "xs", sm: "lg" }}>
      {displayedProjects.map((post, index) => (
        <ProjectCard
          priority={index < 2}
          key={post.slug}
          href={`/work/${post.slug}`}
          images={post.metadata.images}
          title={post.metadata.title}
          description={post.metadata.summary}
          content={post.content}
          avatars={post.metadata.team?.map((member) => ({ src: member.avatar, "aria-label": `Photo of ${member.name}` })) || []}
          link={post.metadata.link || ""}
          tag={post.metadata.tag || ""}
          tags={post.metadata.tags}
        />
      ))}
    </Stack>
  );
}
