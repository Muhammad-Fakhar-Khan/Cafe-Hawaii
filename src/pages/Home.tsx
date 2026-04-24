import Hero from "../components/Hero";
import TropicalExperience from "../components/TropicalExperience";
import DishesSlider from "../components/DishesSlider";

export default function Home() {
  return (
    <div className="w-full">
      <Hero />
      <TropicalExperience />
      <DishesSlider />
    </div>
  );
}
