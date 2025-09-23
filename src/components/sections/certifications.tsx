import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Award, ExternalLink } from 'lucide-react';
import Image from 'next/image';

const certifications = [
  {
    title: 'Machine Learning By Stanford AI',
    issuer: 'Coursera',
    image: 'https://picsum.photos/seed/coursera/150/150',
    credentialLink: '#',
    aiHint: 'Coursera logo',
  },
  {
    title: 'Basics Of Computer Networks',
    issuer: 'Great Learning',
    image: 'https://picsum.photos/seed/great-learning/150/150',
    credentialLink: '#',
    aiHint: 'network certificate',
  },
  {
    title: 'Natural Language Processing and Text-Mining',
    issuer: 'Simplilearn',
    image: 'https://picsum.photos/seed/simplilearn/150/150',
    credentialLink: '#',
    aiHint: 'NLP certificate',
  },
];

export default function Certifications() {
  return (
    <section id="certifications" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Certifications</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              My professional certifications and qualifications.
            </p>
          </div>
        </div>
        <div className="grid gap-8 mt-12 md:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, index) => (
            <Card key={index} className="flex flex-col items-center text-center p-6 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-primary/50 hover:bg-primary/10">
               <Image
                  src={cert.image}
                  alt={cert.title}
                  width={100}
                  height={100}
                  className="rounded-full mb-4"
                  data-ai-hint={cert.aiHint}
                />
              <CardHeader className="p-0 flex-grow">
                <CardTitle>{cert.title}</CardTitle>
                <CardDescription>{cert.issuer}</CardDescription>
              </CardHeader>
              <CardFooter className="mt-4 p-0">
                <Button asChild>
                  <Link href={cert.credentialLink} target="_blank">
                    <ExternalLink className="mr-2 h-4 w-4" /> View Credential
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
