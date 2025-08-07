import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Download } from 'lucide-react';
import Link from 'next/link';

export default function Resume() {
  return (
    <section id="resume" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">My Resume</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              A detailed look at my professional background, skills, and education.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-start gap-8 py-12">
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger className="text-xl font-headline">Education</AccordionTrigger>
              <AccordionContent>
                <div className="grid gap-1">
                  <h3 className="font-semibold">University of Technology</h3>
                  <p className="text-sm text-muted-foreground">Bachelor of Science in Computer Engineering | 2020 - 2024</p>
                  <p>Graduated with Honors. Relevant coursework: Data Structures, Algorithms, Software Engineering, Database Systems.</p>
                </div>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger className="text-xl font-headline">Work Experience</AccordionTrigger>
              <AccordionContent>
                <div className="grid gap-4">
                  <div>
                    <h3 className="font-semibold">Tech Solutions Inc. - Software Engineer Intern</h3>
                    <p className="text-sm text-muted-foreground">Summer 2023</p>
                    <ul className="list-disc pl-5 mt-2 text-muted-foreground">
                      <li>Developed and maintained features for a large-scale web application using React and Node.js.</li>
                      <li>Collaborated with a team of developers in an Agile environment.</li>
                      <li>Improved application performance by 15% through code optimization.</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold">Innovate Labs - Junior Developer Intern</h3>
                    <p className="text-sm text-muted-foreground">Summer 2022</p>
                    <ul className="list-disc pl-5 mt-2 text-muted-foreground">
                      <li>Assisted in the development of a mobile application using React Native.</li>
                      <li>Wrote unit tests to ensure code quality and reliability.</li>
                    </ul>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger className="text-xl font-headline">Skills</AccordionTrigger>
              <AccordionContent>
                <ul className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <li>JavaScript (ES6+)</li>
                  <li>TypeScript</li>
                  <li>React / Next.js</li>
                  <li>Node.js / Express</li>
                  <li>Python</li>
                  <li>SQL / PostgreSQL</li>
                  <li>MongoDB</li>
                  <li>Docker / Kubernetes</li>
                  <li>Git / GitHub</li>
                  <li>CI/CD</li>
                  <li>Agile Methodologies</li>
                  <li>Cloud (AWS/GCP)</li>
                </ul>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
          <div className="text-center mt-8">
            <Button asChild size="lg">
              <Link href="/resume.pdf" target="_blank">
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
