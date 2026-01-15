import Hero from "@/components/Hero";
import About from "@/components/About";
import CaseStudies from "@/components/CaseStudies";
import Writing from "@/components/Writing";
import Hobbies from "@/components/Hobbies";
import Contact from "@/components/Contact";
import Navigation from "@/components/Navigation";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      <About />
      <CaseStudies />
      <Writing />
      <Hobbies />
      <Contact />
    </main>
  );
}
