import Header from '@/components/layout/header';
import Introduction from '@/components/sections/introduction';
import Projects from '@/components/sections/projects';
import Resume from '@/components/sections/resume';
import AiTool from '@/components/sections/ai-tool';
import Contact from '@/components/sections/contact';
import Footer from '@/components/layout/footer';

export default function Home() {
  return (
    <div className="flex flex-col min-h-dvh bg-background text-foreground">
      <Header />
      <main className="flex-1">
        <Introduction />
        <Projects />
        <Resume />
        <AiTool />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
