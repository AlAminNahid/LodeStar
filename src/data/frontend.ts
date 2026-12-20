import type { Roadmap } from "@/types/roadmap";

export const frontend: Roadmap = {
  slug: "frontend",
  title: "Frontend Engineering",
  description:
    "Everything that runs in the browser. It starts with HTML for structure and CSS for style.",
  icon: "window",
  status: "live",
  sections: [
    {
      id: "topics",
      name: "Topics",
      kind: "topics",
      groups: [
        {
          id: "html",
          title: "HTML",
          items: [
            {
              id: "what-is-html-and-how-a-web-page-works",
              title: "What is HTML and how a web page works",
            },
            { id: "text-content", title: "Text content" },
            { id: "links-and-images", title: "Links and images" },
            { id: "lists", title: "Lists" },
            { id: "tables", title: "Tables" },
            { id: "forms-and-inputs", title: "Forms and inputs" },
            {
              id: "audio-video-and-embeds",
              title: "Audio, video and embeds",
            },
            { id: "page-layout", title: "Page layout" },
            { id: "semantic-html", title: "Semantic HTML" },
            { id: "accessibility-basics", title: "Accessibility basics" },
            { id: "metadata-and-seo", title: "Metadata and SEO" },
            { id: "modern-html", title: "Modern HTML" },
          ],
        },
        {
          id: "css",
          title: "CSS",
          items: [
            {
              id: "what-is-css-and-how-to-add-it",
              title: "What is CSS and how to add it",
            },
            { id: "selectors", title: "Selectors" },
            {
              id: "cascade-inheritance-and-specificity",
              title: "Cascade, inheritance and specificity",
            },
            { id: "colours-and-backgrounds", title: "Colours and backgrounds" },
            { id: "text-and-fonts", title: "Text and fonts" },
            { id: "the-box-model", title: "The box model" },
            { id: "css-units", title: "CSS units" },
            { id: "display", title: "Display" },
            { id: "positioning", title: "Positioning" },
            { id: "flexbox", title: "Flexbox" },
            { id: "css-grid", title: "CSS Grid" },
            {
              id: "responsive-design-and-media-queries",
              title: "Responsive design and media queries",
            },
            {
              id: "pseudo-classes-and-pseudo-elements",
              title: "Pseudo-classes and pseudo-elements",
            },
            {
              id: "transitions-and-transforms",
              title: "Transitions and transforms",
            },
            { id: "animations", title: "Animations" },
            { id: "css-variables", title: "CSS variables" },
            { id: "modern-css", title: "Modern CSS" },
          ],
        },
      ],
    },
  ],
};
