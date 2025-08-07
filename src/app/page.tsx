import Header from '@/components/layout/header';
import Introduction from '@/components/sections/introduction';
import About from '@/components/sections/about';
import Skills from '@/components/sections/skills';
import Projects from '@/components/sections/projects';
import Research from '@/components/sections/research';
import Certifications from '@/components/sections/certifications';
import Experience from '@/components/sections/experience';
import Contact from '@/components/sections/contact';
import Footer from '@/components/layout/footer';
import AiTool from '@/components/sections/ai-tool';

export default function Home() {
  return (
    <div className="flex flex-col min-h-dvh bg-background text-foreground">
      <Header />
      <main className="flex-1">
        <Introduction />
        <About />
        <Skills />
        <Projects />
        <Research />
        <Certifications />
        <Experience />
        <AiTool />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
