import Image from 'next/image';

export default function About() {
  return (
    <section id="about" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="space-y-4">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline bg-clip-text text-transparent bg-gradient-to-r from-primary to-blue-400">About Me</h2>
            <p className="max-w-[600px] text-muted-foreground md:text-lg/relaxed">
              I’m a final-year B.Tech Computer Science and Engineering student at SRM University, specializing in Artificial Intelligence and Machine Learning. My academic and personal journey is fueled by a deep curiosity and a drive to engineer intelligent systems that create real-world impact.
            </p>
            <p className="max-w-[600px] text-muted-foreground md:text-lg/relaxed">
              With a strong foundation in machine learning, advanced learning algorithms, and full-stack development, I thrive at the intersection of theory and practical application. Whether it’s building end-to-end web applications, experimenting with cutting-edge AI models, or solving complex challenges in research and hackathons, I’m always eager to push boundaries.
            </p>
             <p className="max-w-[600px] text-muted-foreground md:text-lg/relaxed">
              I’m passionate about creating solutions that blend technical innovation with human-centered design. I enjoy collaborating in diverse teams, learning from others, and contributing meaningfully to projects that matter. My mission is to craft intelligent, scalable, and ethical technologies that shape the future for the better.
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
