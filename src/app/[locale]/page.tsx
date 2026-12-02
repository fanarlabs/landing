import { Nav } from "@/components/sections/nav";
import { Hero } from "@/components/sections/hero";
import { Story } from "@/components/sections/story";
import { Work } from "@/components/sections/work";
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/sections/footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <Work />
        <Story />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
