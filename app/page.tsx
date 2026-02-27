import { Hero, HeroImages } from "@/components/main";

const HomePage = () => {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <main className="flex-1">
        {/* Hero section */}
        <Hero />
        <HeroImages />
      </main>
    </div>
  );
};

export default HomePage;
