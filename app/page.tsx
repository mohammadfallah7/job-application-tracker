import { Features, Hero, HeroImages } from "@/components/main";

const HomePage = () => {
  return (
    <div className="bg-background flex min-h-screen flex-col">
      <main className="flex-1">
        <Hero />
        <HeroImages />
        <Features />
      </main>
    </div>
  );
};

export default HomePage;
