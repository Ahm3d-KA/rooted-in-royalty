import { Hero } from "@/components/sections/Hero";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { PhotoUpload } from "@/components/sections/PhotoUpload";

export default function Home() {
  return (
    <main>
      <Hero />
      <HowItWorks />
      <PhotoUpload />
    </main>
  );
}
