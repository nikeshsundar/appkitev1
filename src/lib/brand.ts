/**
 * Brand settings. "SAAS2" is a placeholder: change the name here and it
 * updates the logo, page title and copy across the whole site.
 */
const NAME = "SAAS2";

export const BRAND = {
  name: NAME,
  tagline: "Find the next app worth building",
  /** Shown in search results and share previews: keep it under ~155 characters. */
  description:
    "Spot breakout iOS apps early, track App Store rankings and ratings over time, and find underserved niches. App Store intelligence for indie developers.",
  /** The <title> of the home page: keep it under ~60 characters, main keywords first. */
  seoTitle: `${NAME} — App Store intelligence for indie iOS developers`,
};

/**
 * Launch video shown front and center in the hero.
 * Drop your file into `web/public/` with this name (MP4, H.264 works everywhere).
 * Until the file exists, the hero shows an animated product preview instead.
 * `poster` is optional: a still image shown before the video loads.
 */
export const LAUNCH_VIDEO = {
  src: "/launch-video.mp4",
  poster: "" as string,
  /** Shown on the play button */
  label: "Watch the launch video",
  duration: "1:12",
};
