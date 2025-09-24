import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Download } from 'lucide-react';
import Link from 'next/link';

export default function Experience() {
  return (
    <section id="experience" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">My Experience</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              A detailed look at my professional background and education.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-start gap-8 py-12">
          <Accordion type="single" collapsible className="w-full space-y-4">
            <Card className="bg-secondary/50">
              <AccordionItem value="item-1" className="border-b-0">
                <AccordionTrigger className="text-xl font-headline p-6 hover:no-underline">Education</AccordionTrigger>
                <AccordionContent>
                  <div className="grid gap-1 px-6 pb-6">
                    <h3 className="font-semibold">SRM University</h3>
                    <p className="text-sm text-muted-foreground">Bachelor of Technology in Computer Science | 2020 - 2024</p>
                    <p>Specialization in Artificial Intelligence and Machine Learning. Graduated with Distinction.</p>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Card>
            <Card className="bg-secondary/50">
              <AccordionItem value="item-2" className="border-b-0">
                <AccordionTrigger className="text-xl font-headline p-6 hover:no-underline">Work Experience</AccordionTrigger>
                <AccordionContent>
                  <div className="grid gap-4 px-6 pb-6">
                    <div>
                      <h3 className="font-semibold">AI Research Intern - Innovate AI</h3>
                      <p className="text-sm text-muted-foreground">Summer 2023</p>
                      <ul className="list-disc pl-5 mt-2 text-muted-foreground">
                        <li>Worked on developing and implementing novel deep learning models for natural language understanding tasks.</li>
                        <li>Contributed to a research paper on transfer learning that was accepted to a top-tier conference.</li>
                        <li>Collaborated with senior researchers to design and conduct experiments.</li>
                      </ul>
                    </div>
                    <div>
                      <h3 className="font-semibold">Machine Learning Intern - Data Insights Corp.</h3>
                      <p className="text-sm text-muted-foreground">Summer 2022</p>
                      <ul className="list-disc pl-5 mt-2 text-muted-foreground">
                        <li>Developed a predictive model to forecast customer churn, resulting in a 10% reduction in churn rate.</li>
                        <li>Cleaned and preprocessed large datasets to prepare them for modeling.</li>
                      </ul>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Card>
            <Card className="bg-secondary/50">
               <AccordionItem value="item-3" className="border-b-0">
                <AccordionTrigger className="text-xl font-headline p-6 hover:no-underline">Hackathons</AccordionTrigger>
                <AccordionContent>
                   <div className="grid gap-4 px-6 pb-6">
                    <div>
                      <h3 className="font-semibold">Winner - HackAI 2023</h3>
                      <p className="text-sm text-muted-foreground">Developed an AI-powered solution for early-stage crop disease detection.</p>
                    </div>
                     <div>
                      <h3 className="font-semibold">Finalist - CodeFest 2022</h3>
                      <p className="text-sm text-muted-foreground">Built a real-time sign language translation app using computer vision.</p>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Card>
          </Accordion>
          <div className="text-center mt-8">
            <Button asChild size="lg">
              <Link href="https://drive.google.com/file/d/1_mp6WPjK2UlKsxmtCiwS94geeOpr6fKt/view?usp=sharing" target="_blank">
                <Download className="mr-2 h-4 w-4" />
                Download Resume
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
