import { Hero } from "@/components/sections/Hero";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { PhotoUpload } from "@/components/sections/PhotoUpload";
import { HealthQuiz } from "@/components/sections/HealthQuiz";

export default function Home() {
  return (
    <main>
      <Hero />
      <HowItWorks />
      <PhotoUpload />
      <HealthQuiz />
    </main>
  );
}
