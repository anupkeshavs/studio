import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ArrowDown } from 'lucide-react';
import Link from 'next/link';

export default function Introduction() {
  return (
    <section id="introduction" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
          <div className="flex flex-col justify-center space-y-4">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none font-headline">
                Hi, I&apos;m Alex Doe
              </h1>
              <p className="max-w-[600px] text-muted-foreground md:text-xl">
                I&apos;m a passionate engineering graduate with a knack for building innovative solutions. I specialize in full-stack development and I&apos;m always excited to learn new technologies.
              </p>
            </div>
            <div className="flex flex-col gap-2 min-[400px]:flex-row">
              <Button asChild size="lg">
                <Link href="#contact">Contact Me</Link>
              </Button>
              <Button asChild variant="secondary" size="lg">
                <Link href="#projects">
                  View My Work <ArrowDown className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
          <Image
            src="https://placehold.co/600x600.png"
            alt="Alex Doe"
            width={600}
            height={600}
            className="mx-auto aspect-square overflow-hidden rounded-full object-cover sm:w-full"
            data-ai-hint="professional portrait"
          />
        </div>
      </div>
    </section>
  );
}
