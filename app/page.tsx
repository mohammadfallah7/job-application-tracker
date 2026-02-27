import { Features, Hero, HeroImages } from "@/components/main";

const HomePage = () => {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <main className="flex-1">
        <Hero />
        <HeroImages />
        <Features />
      </main>
    </div>
  );
};

export default HomePage;
