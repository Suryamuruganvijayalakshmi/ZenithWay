import "./post.css";
import "./fonts-local.css";
/* eslint-disable */
import ErrandHero from "@/components/originkit/ui/hero-86/errand-hero-content";

export default function ErrandHeroSection() {
  return (
    // The section takes its height from its parent.
    <div className="h-dvh w-full">
      <ErrandHero />
    </div>
  );
}
