/**
 * Brand settings. "SAAS2" is a placeholder: change the name here and it
 * updates the logo, page title and copy across the whole site.
 */
export const BRAND = {
  name: "SAAS2",
  tagline: "Find the next app worth building",
  description:
    "App Store intelligence for indie developers. Spot breakout iOS apps, track rankings and ratings over time, and find underserved niches before everyone else does.",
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
