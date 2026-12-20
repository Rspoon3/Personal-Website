import apps from "../../json/apps.json";
import social from "../../json/footer_icons.json";

export const email = social.find(({ name }) => name === "envelope-fill")!.href;
export const links = social.map(link => ({
  ...link,
  label: ({ github: "GitHub", mastodon: "Mastodon", "twitter-x": "X", linkedin: "LinkedIn", "envelope-fill": "Email" })[link.name],
}));

const categories: Record<string, string[]> = {
  Fitness: ["Sync Stairs", "Fit Card", "Momentum", "Sync Spin", "Body Insights", "Nutrition Injection"],
  Tools: ["Time Cast", "Photo Ranker", "Car Identifier: AI Scanner", "Shotbot", "Apple Card", "The App Lottery"],
  Play: ["Hot Takes", "Plate-O", "Prime Not Prime", "Cinematic"],
  Education: ["Study Sets", "Math Flash"],
  Work: ["Fetch", "EZMaxRequest", "EZMaxMobile", "NYAB Field Service"],
};
export const filters = Object.keys(categories);

// Short labels for the compact directory. Keep the actual destinations in apps.json.
const labels: Record<string, string> = {
  "Nutrition Injection": "Nutrition estimates on restaurant menus",
  "Sync Stairs": "Live stats for your stair climber",
  "Fit Card": "Share your workouts as cards",
  Momentum: "Personalized workout feedback",
  "Time Cast": "A shared stopwatch for teams",
  "Photo Ranker": "Pick your best shots side by side",
  "Hot Takes": "Rate pop culture with a swipe",
  "Car Identifier: AI Scanner": "Identify a car from a photo",
  "Sync Spin": "Track your indoor rides",
  "Plate-O": "The license plate road trip game",
  "Prime Not Prime": "Test your mental math",
  Shotbot: "Add device frames to screenshots",
  Fetch: "Turn receipts into rewards",
  "Study Sets": "Create and practice flashcards",
  EZMaxRequest: "Submit and track work requests",
  EZMaxMobile: "Manage Maximo work on the go",
  Cinematic: "Discover films and save favorites",
  "NYAB Field Service": "Document service visits",
  "Body Insights": "Explore your Apple Health data",
  "Apple Card": "An interactive Wallet prototype",
  "Math Flash": "Practice arithmetic with flashcards",
};

const icons = import.meta.glob<{ default: ImageMetadata }>(
  ["../../images/**/*[iI]con*.png", "../../images/app-lottery/appIcon.svg"],
  { eager: true },
);

const banners = import.meta.glob<{ default: ImageMetadata }>(
  "../../images/*/{device_promo_banner,promo_banner,promo,lightPhoneBanner,light_phone_banner,Promo_Landscape}.png",
  { eager: true },
);

const lottery = {
  title: "The App Lottery",
  slug: "/app-lottery",
  icon: "/images/app-lottery/appIcon.svg",
  tagline: "Discover a new iOS app every Sunday",
  shortDescription: "Weekly indie app discovery for iOS developers",
};

export const projects = [...apps, lottery].map(app => {
  // Some older projects have a missing icon or reuse Apple Card's placeholder.
  const path = app.icon
    .replace(/^.*\/images\//, "../../images/")
    .replace("primeNotPrime", "prime-not-prime")
    .replace("hot-takes/appIcon.png", "hot-takes/appIconLight.png");
  const placeholder = app.title !== "Apple Card" && path.includes("apple card/");
  const banner = (app as { heroImage?: string }).heroImage?.replace(/^\.\.\/images\//, "../../images/");
  return {
    ...app,
    icon: placeholder ? undefined : icons[path]?.default,
    /** The app's promo banner (3:2, with its name and tagline built in). */
    hero: banner ? banners[banner]?.default : undefined,
    label: labels[app.title] ?? app.tagline,
    category: filters.find(category => categories[category].includes(app.title)) ?? "Other",
  };
});

export type Project = (typeof projects)[number];

export function project(title: string) {
  const match = projects.find(app => app.title === title);
  if (!match) throw new Error(`Unknown project: ${title}`);
  return match;
}
