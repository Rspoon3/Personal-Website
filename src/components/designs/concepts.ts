export const concepts = [
  { id: "scenic", name: "Scenic Route", description: "A personal introduction with a few hand-picked apps and recent posts." },
  { id: "spotlight", name: "Spotlight", description: "An interactive showcase for exploring one app at a time." },
  { id: "journal", name: "The Journal", description: "The latest story leads, with apps and a blog archive close by." },
  { id: "library", name: "App Library", description: "Search and filter every project from a single screen." },
  { id: "playground", name: "Playground", description: "A short profile with three sections that expand on demand." },
  { id: "homescreen", name: "Home Screen", description: "An iPhone home screen with widgets, app folders and a dock." },
  { id: "terminal", name: "Terminal", description: "A command line where you type help, apps or writing to explore." },
  { id: "bento", name: "Bento", description: "Everything at a glance in a grid of colorful, mixed-size tiles." },
  { id: "typeset", name: "The Index", description: "Oversized type that reveals a preview as you point at each entry." },
  { id: "today", name: "Today", description: "App Store style cards with an app of the day and a bottom tab bar." },
  { id: "blueprint", name: "Blueprint", description: "An engineering drawing with a parts list, callouts and a revision log." },
  { id: "scrapbook", name: "Scrapbook", description: "A corkboard of polaroids and notes that you can drag around." },
  { id: "streaming", name: "Streaming", description: "Netflix-style rows of apps and stories with a featured hero." },
  { id: "messages", name: "Messages", description: "A chat where you ask questions and get answers as message bubbles." },
  { id: "desktop", name: "Desktop", description: "A classic Mac desktop with draggable windows and double-click icons." },
  { id: "workbench", name: "Workbench", description: "Explore my apps, writing and background through objects on a desk." },
  { id: "find", name: "Quick Find", description: "Search apps and articles together by name or topic." },
  { id: "transit", name: "Transit", description: "Follow a route from an app to the story behind it." },
  { id: "liner", name: "Liner Notes", description: "Flip a record sleeve between apps on side A and writing on side B." },
  { id: "inside", name: "Inside the Build", description: "Three illustrated case studies pair projects with engineering decisions." },
];

export function numberLabel(index: number) {
  return String(index + 1).padStart(2, "0");
}

const size = 5;
export const sets = Array.from({ length: Math.ceil(concepts.length / size) }, (_, index) => {
  const start = index * size;
  const items = concepts.slice(start, start + size);
  return {
    id: String(index + 1),
    label: `${numberLabel(start)}–${numberLabel(start + items.length - 1)}`,
    start,
    items,
  };
});
