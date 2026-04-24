import Hero from "../components/Hero";
import TropicalExperience from "../components/TropicalExperience";
import FeaturedMenu from "../components/FeaturedMenu";

export default function Home() {
  return (
    <div className="w-full">
      <Hero />
      <TropicalExperience />
      <FeaturedMenu />
    </div>
  );
}
