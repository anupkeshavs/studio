import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { FileText, Link as LinkIcon } from 'lucide-react';

const researchPapers = [
  {
    title: 'Self-Supervised Learning for Anomaly Detection in Time-Series Data',
    journal: 'Published in IEEE Transactions on Knowledge and Data Engineering, 2023',
    description: 'This paper introduces a novel self-supervised framework for detecting anomalies in high-dimensional time-series data, outperforming state-of-the-art methods.',
    tags: ['Self-Supervised Learning', 'Anomaly Detection', 'Time-Series', 'Deep Learning'],
    paperLink: '#',
  },
  {
    title: 'Generative Adversarial Networks for Realistic Image Synthesis',
    journal: 'Presented at Conference on Neural Information Processing Systems (NeurIPS), 2022',
    description: 'We propose a new GAN architecture that improves training stability and generates higher fidelity images compared to existing models.',
    tags: ['GANs', 'Image Generation', 'Computer Vision', 'Generative Models'],
    paperLink: '#',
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
        <div className="grid gap-8 mt-12 md:grid-cols-1 lg:grid-cols-2">
          {researchPapers.map((paper, index) => (
            <Card key={index} className="flex flex-col">
              <CardHeader>
                <CardTitle>{paper.title}</CardTitle>
                <CardDescription>{paper.journal}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-muted-foreground mb-4">{paper.description}</p>
                <div className="flex flex-wrap gap-2">
                  {paper.tags.map((tag) => (
                    <Badge key={tag} variant="outline">{tag}</Badge>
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
