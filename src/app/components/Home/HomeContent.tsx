import HomeHeader from "./HomeHeader";
import HomeProjects from "./HomeProjects";

export default function HomeContent() {
  return (
    <main className="mx-auto max-w-[840px] flex flex-col items-center justify-center gap-3 px-8 py-3 md:px-6 mt-16">
      <HomeHeader />
      <HomeProjects />
    </main>
  );
}
