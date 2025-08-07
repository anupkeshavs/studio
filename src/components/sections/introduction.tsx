import { Button } from '@/components/ui/button';
import { ArrowDown, MessageCircle, FileText } from 'lucide-react';
import Link from 'next/link';

export default function Introduction() {
  return (
    <section id="introduction" className="w-full pt-24 md:pt-32 lg:pt-48 pb-12 md:pb-24 lg:pb-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center space-y-6 text-center">
          <div className="space-y-4">
            <h1 className="text-5xl font-bold tracking-tighter sm:text-7xl xl:text-8xl/none bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-600">
              Pooja J
            </h1>
            <p className="max-w-[700px] text-foreground/80 md:text-xl font-medium">
              AI Innovator | Creative Technologist | Real-World Problem Solver
            </p>
            <p className="max-w-[700px] text-muted-foreground md:text-lg">
              Final-year B.Tech student at SRM University, passionate about applying AI and ML to solve real-world challenges. Proven experience in research, hackathons, and impactful projects.
            </p>
          </div>
          <div className="flex flex-col gap-4 min-[400px]:flex-row">
            <Button asChild size="lg" className="bg-primary/80 hover:bg-primary">
                <Link href="#contact">Let's Collaborate</Link>
            </Button>
            <Button asChild variant="secondary" size="lg">
              <Link href="#ai-tool">
                <MessageCircle className="mr-2 h-4 w-4" /> Chat with my AI
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="#experience">
                <FileText className="mr-2 h-4 w-4" /> View My Resume
              </Link>
            </Button>
          </div>
          <Link href="#about">
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
                <ArrowDown className="h-6 w-6 text-muted-foreground" />
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
