import { HeroAnimated, FeaturedProjectsAnimated } from "@/components/sections/HeroAnimated";
import { HomeServices, HomeStats, HomeCTA } from "@/components/sections/HomeSections";

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <HeroAnimated />
      <FeaturedProjectsAnimated />
      <HomeServices />
      <HomeStats />
      <HomeCTA />
    </main>
  );
}
