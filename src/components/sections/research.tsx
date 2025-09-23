import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { FileText, Link as LinkIcon } from 'lucide-react';

const researchPapers = [
  {
    title: 'DeepFake detection using Convolutional Neural Networks (CNNs)',
    journal: 'Presented at SRM Institute of Science and Technology, 2024',
    description: 'Presented a hybrid deepfake detection framework combining CNNs, GANs, RNNs with LSTMs, and multimodal learning to enhance accuracy, stability, and adaptability against evolving manipulation techniques.',
    tags: ['GANs', 'Image Generation', 'Computer Vision', 'Generative Models', 'Multimodal Learning', 'RNN with LSTM Units', 'CNNs'],
    paperLink: 'https://drive.google.com/file/d/14Ds0bkgR_jwc2uaWxjsV5i5MlFNAxmyA/view?usp=sharing',
  },
  {
    title: 'Student Expense Tracker using Power BI',
    journal: 'Presented at SRM Institute of Science and Technology, 2024',
    description: 'Developed a Student Expense Tracker that leverages Python-based analytics and Power BI dashboards to forecast spending, provide budget alerts, and promote financial awareness among students.',
    tags: ['Python', 'Numpy', 'Pandas', 'Microsoft Power BI', 'BeautifulSoup', 'Matplotlib'],
    paperLink: 'https://drive.google.com/file/d/1B1-4HgakDD-nRfLm8O7pKzgxdXBE9Jt4/view?usp=sharing',
  },
];

export default function Research() {
  return (
    <section id="research" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Research & Publications</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              My contributions to the field of AI and Machine Learning.
            </p>
          </div>
        </div>
        <div className="grid gap-8 mt-12 md:grid-cols-1 lg:grid-cols-2 lg:max-w-6xl lg:mx-auto">
          {researchPapers.map((paper, index) => (
            <Card key={index} className="flex flex-col bg-secondary/50 border-border/60 shadow-lg rounded-xl overflow-hidden group transition-all duration-300 hover:border-primary/60 hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-2">
              <CardHeader>
                <CardTitle>{paper.title}</CardTitle>
                <CardDescription>{paper.journal}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-muted-foreground mb-4">{paper.description}</p>
                <div className="flex flex-wrap gap-2">
                  {paper.tags.map((tag) => (
                    <Badge key={tag} variant="outline" className="bg-primary/10 text-primary/90 border border-primary/20 text-xs font-medium">{tag}</Badge>
                  ))}
                </div>
              </CardContent>
              <CardFooter>
                <Button asChild variant="default">
                  <Link href={paper.paperLink} target="_blank">
                    <FileText className="mr-2 h-4 w-4" /> Read Paper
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
