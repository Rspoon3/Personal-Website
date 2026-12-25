import apps from "../json/apps.json";
import social from "../json/footer_icons.json";

export const email = social.find(({ name }) => name === "envelope-fill")!.href;
export const links = social.map(link => ({
  ...link,
  label: ({ github: "GitHub", mastodon: "Mastodon", "twitter-x": "X", linkedin: "LinkedIn", "envelope-fill": "Email" })[link.name],
}));

// Short labels for the compact directory. Keep the actual destinations in apps.json.
const labels: Record<string, string> = {
  "Bank Bonus": "Track bank account sign-up bonuses",
  "Nutrition Injection": "Nutrition estimates on restaurant menus",
  "Sync Stairs": "Live stats for your stair climber",
  "Fit Card": "Share your workouts as cards",
  Momentum: "Personalized workout feedback",
  "Time Cast": "A shared stopwatch for teams",
  "Photo Ranker": "Rank photos and clean up your library",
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
  "Math Flash": "Practice mental math at your own pace",
};

const banners = import.meta.glob<{ default: ImageMetadata }>(
  "../images/*/{device_promo_banner,promo_banner,promo,lightPhoneBanner,light_phone_banner,Promo_Landscape}.png",
  { eager: true },
);

export const projects = apps.map(app => ({
  ...app,
  hero: banners[app.heroImage].default,
  label: labels[app.title] ?? app.tagline,
}));
