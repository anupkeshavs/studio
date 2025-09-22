import { Button } from '@/components/ui/button';
import { ArrowDown, MessageCircle, FileText } from 'lucide-react';
import Link from 'next/link';

export default function Introduction() {
  return (
    <section id="introduction" className="w-full pt-24 md:pt-32 lg:pt-48 pb-12 md:pb-24 lg:pb-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center space-y-6 text-center">
          <div className="space-y-4">
            <h1 className="text-5xl font-bold tracking-tighter sm:text-7xl xl:text-8xl/none bg-clip-text text-transparent bg-gradient-to-r from-primary to-blue-400 font-display">
              Anup Keshav S
            </h1>
            <p className="max-w-[700px] text-foreground/80 md:text-xl font-display font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-blue-400">
              CS Undergrad | AI/ML Specialist | Real-World Problem Solver
            </p>
            <p className="max-w-[700px] text-muted-foreground md:text-lg font-display">
              Final-year B.Tech Computer Science and Engineering student at SRM University, specializing in AI and ML. Passionate about crafting intelligent, scalable solutions through code and innovation. Experienced in machine learning, full-stack development, and real-world problem solving.
            </p>
          </div>
          <div className="flex flex-col gap-4 min-[400px]:flex-row">
            <Button asChild size="lg">
              <Link href="#contact">
                <MessageCircle className="mr-2 h-4 w-4" /> Let's Collaborate
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="https://drive.google.com/file/d/1_mp6WPjK2UlKsxmtCiwS94geeOpr6fKt/view?usp=sharing" target="_blank">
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
