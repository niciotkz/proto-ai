import { createFileRoute } from "@tanstack/react-router";
import { RoadmapWorkspace } from "@/components/roadmap/workspace";
import { lmsStrings } from "@/lms/strings";

export const Route = createFileRoute("/roadmap")({
  staticData: { chrome: "bare" },
  head: ({ match }) => {
    const m = lmsStrings[match.context.locale].roadmap.meta;
    return {
      meta: [
        { title: m.title },
        { name: "description", content: m.description },
        { property: "og:title", content: m.ogTitle },
        { property: "og:description", content: m.ogDescription },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: RoadmapWorkspace,
});
