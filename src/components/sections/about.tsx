import Image from 'next/image';

export default function About() {
  return (
    <section id="about" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="space-y-4">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline bg-clip-text text-transparent bg-gradient-to-r from-primary to-blue-400">About Me</h2>
            <p className="max-w-[600px] text-muted-foreground md:text-lg/relaxed">
              I am a passionate and driven final-year B.Tech student at SRM University with a strong foundation in Artificial Intelligence and Machine Learning. My journey in technology has been marked by a relentless curiosity and a desire to solve real-world problems through innovative and impactful projects.
            </p>
            <p className="max-w-[600px] text-muted-foreground md:text-lg/relaxed">
              From developing sophisticated algorithms in research to competing in high-stakes hackathons, I have consistently pushed the boundaries of my knowledge and skills. I thrive in collaborative environments and am always eager to learn from and contribute to a team. My goal is to leverage my expertise to create intelligent systems that make a difference.
            </p>
          </div>
          <div className="flex items-center justify-center">
            <Image
              src="https://placehold.co/500x500.png"
              alt="Anup Keshav S"
              width={500}
              height={500}
              className="mx-auto aspect-square overflow-hidden rounded-xl object-cover"
              data-ai-hint="woman developer"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
