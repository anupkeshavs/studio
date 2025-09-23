import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Github } from 'lucide-react';
import Image from 'next/image';

const projects = [
  {
    title: 'Customer Churn Prediction & Analysis',
    description: 'Built a machine learning model to predict customer churn using behavioral and transactional data, helping businesses identify at-risk customers. The project includes data preprocessing, feature engineering, and visualization of churn insights for actionable decision-making.',
    image: '/customer_churn.png',
    stack: ['Python', 'Scikit-learn', 'Logistic Regression', 'Random Forest', 'XGBoost'],
    codeLink: 'https://github.com/anupkeshavs/Customer-Churn-Analysis-Prediction-',
    demoLink: 'https://github.com/anupkeshavs/Customer-Churn-Analysis-Prediction-',
    aiHint: 'customer churn',
  },
  {
    title: 'Exploratory Data Analysis (EDA) on Autism Prediction',
    description: 'Performed exploratory data analysis to uncover patterns in autism-related datasets, followed by model selection and hyperparameter tuning to build predictive models. The project highlights feature engineering, visualization, and evaluation of different machine learning techniques for accurate autism prediction.',
    image: '/eda.png',
    stack: ['Python', 'Scikit-learn', 'Random Forest', 'XGBoost', 'Matplotlib', 'Decision Tree'],
    codeLink: 'https://github.com/anupkeshavs/Exploratory-Data-Analysis-EDA-on-Autism-Prediction-using-Machine-Learning',
    demoLink: 'https://github.com/anupkeshavs/Exploratory-Data-Analysis-EDA-on-Autism-Prediction-using-Machine-Learning',
    aiHint: 'autism prediction analysis',
  },
  {
    title: 'City Collaboration - Ministry of Urban Affairs',
    description: 'Built a full-stack web application to help city departments share information and work together more effectively. The platform supports real-time data sharing with a secure backend and a responsive React.js interface.',
    image: '/city.png',
    stack: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'RESTful APIs', 'JavaScript'],
    codeLink: 'https://github.com/anupkeshavs?tab=repositories',
    demoLink: '',
    aiHint: 'city collaboration',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="w-full py-12 md:py-24 lg:py-32 bg-secondary/70">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">My Projects</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Here are some of the projects I&apos;ve worked on. Feel free to explore them.
            </p>
          </div>
        </div>
        <div className="grid gap-8 mt-12 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <Card key={index} className="flex flex-col bg-background/60 dark:bg-card/80 border-border/60 shadow-lg rounded-xl overflow-hidden group transition-all duration-300 hover:border-primary/60 hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-2">
              <div className="relative aspect-[16/9] w-full overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  data-ai-hint={project.aiHint}
                />
              </div>
              <CardContent className="p-6 flex flex-col flex-grow">
                <div className="flex-grow">
                  <h3 className="text-xl font-bold font-headline mb-4">{project.title}</h3>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.stack.map((tech) => (
                      <Badge key={tech} variant="secondary" className="bg-primary/10 text-primary/90 border border-primary/20 text-xs font-medium">{tech}</Badge>
                    ))}
                  </div>
                  <p className="text-muted-foreground text-sm mb-6">{project.description}</p>
                </div>
                <div className="mt-auto">
                    <Button asChild className="w-full bg-cyan-400/20 text-cyan-300 border border-cyan-400/30 hover:bg-cyan-400/30 hover:border-cyan-400/40">
                      <Link href={project.codeLink} target="_blank">
                        <Github className="mr-2 h-4 w-4" /> View Project on GitHub
                      </Link>
                    </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
