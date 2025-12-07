import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Download, GraduationCap, School } from 'lucide-react';
import Link from 'next/link';

const educationHistory = [
  {
    institution: 'SRM Institute of Science and Technology, Chennai',
    degree: 'B.Tech CSE with specialization in AI/ML',
    years: '2022 - 2026',
    description: 'CGPA : 9.45 - Exploring the field of AI/ML through research, projects, and hands-on practice, with a strong interest in building practical solutions.',
    icon: <GraduationCap className="h-5 w-5 text-primary-foreground" />
  },
  {
    institution: 'The Schram Academy, Chennai',
    degree: 'Senior Secondary (CBSE)',
    years: '2021 - 2022',
    description: 'Focused on Physics, Chemistry, Mathematics, and Computer Science, building a strong foundation in analytical and technical skills.',
    icon: <School className="h-5 w-5 text-primary-foreground" />
  }
];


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
            <Card className="bg-secondary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/50">
              <AccordionItem value="item-1" className="border-b-0">
                <AccordionTrigger className="text-xl font-headline font-bold p-6 hover:no-underline">Education</AccordionTrigger>
                <AccordionContent>
                  <div className="p-6">
                    <div className="relative pl-8">
                      <div className="absolute left-0 top-0 h-full w-0.5 bg-border translate-x-4"></div>
                      {educationHistory.map((edu, index) => (
                         <div key={index} className="relative flex items-start gap-4 mb-10 ml-4">
                           <div className="absolute left-0 top-1 w-8 h-8 bg-primary rounded-full flex items-center justify-center translate-x-0 ring-4 ring-background">
                            {edu.icon}
                          </div>
                           <div className="pl-8 flex-grow">
                            <h3 className="font-bold text-lg">{edu.institution}</h3>
                            <p className="text-primary font-semibold">{edu.degree}</p>
                            <p className="text-sm text-muted-foreground mb-2">{edu.years}</p>
                            <p className="text-muted-foreground">{edu.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Card>
            <Card className="bg-secondary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/50">
              <AccordionItem value="item-2" className="border-b-0">
                <AccordionTrigger className="text-xl font-headline font-bold p-6 hover:no-underline">Internship Experience</AccordionTrigger>
                <AccordionContent>
                  <div className="grid gap-4 px-6 pb-6">
                    <div>
                      <h3 className="font-semibold">Data Analytics Intern - Cholayil Private Limited</h3>
                      <p className="text-sm text-muted-foreground">August 2025 - September 2025</p>
                      <ul className="list-disc pl-5 mt-2 text-muted-foreground">
                        <li>Developed interactive Power BI dashboards with filters and drill-through reports, enhancing usability for 100+ users and enabling real-time data updates from embedded databases.</li>
                        <li>Consolidated and analyzed 1M+ rows of data from multiple sources, automating reporting workflows to reduce reporting time by 40% and improve decision-making speed.</li>
                      </ul>
                    </div>
                    <div>
                      <h3 className="font-semibold">Salesforce Analyst - InfoCareer Private Limited</h3>
                      <p className="text-sm text-muted-foreground">June 2024 - July 2024</p>
                      <ul className="list-disc pl-5 mt-2 text-muted-foreground">
                        <li>Managed 100+ customer records in Salesforce CRM, achieving 98% data accuracy and improving workflow efficiency by 15% through enhanced lead management and reporting processes.</li>
                        <li>Collaborated with cross-functional teams to enhance client relationship management and ensure seamless implementation of system updates and knowledge sharing initiatives.</li>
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
