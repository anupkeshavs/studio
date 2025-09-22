import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Github, ExternalLink } from 'lucide-react';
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
    stack: ['Python', 'Scikit-learn', 'Random Forest', 'XGBoost', 'Matplotlib', 'Seaborn', 'Decision Tree'],
    codeLink: 'https://github.com/anupkeshavs/Exploratory-Data-Analysis-EDA-on-Autism-Prediction-using-Machine-Learning',
    demoLink: 'https://github.com/anupkeshavs/Exploratory-Data-Analysis-EDA-on-Autism-Prediction-using-Machine-Learning',
    aiHint: 'autism prediction analysis',
  },
  {
    title: 'City Collaboration - Ministry of Urban Affairs',
    description: 'Built a full-stack web application to help city departments share information and work together more effectively. The platform supports real-time data sharing with a secure backend and a responsive React.js interface.',
    image: '/city.png',
    stack: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'RESTful APIs', 'JavaScript'],
    codeLink: '#',
    demoLink: '#',
    aiHint: 'city collaboration',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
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
            <Card key={index} className="flex flex-col transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-primary/50 hover:bg-primary/10">
              <CardHeader>
                <div className="aspect-[3/2] w-full overflow-hidden rounded-t-lg">
                  <Image
                    src={project.image}
                    alt={project.title}
                    width={600}
                    height={400}
                    className="w-full h-full object-cover"
                    data-ai-hint={project.aiHint}
                  />
                </div>
                <CardTitle className="mt-4">{project.title}</CardTitle>
                <CardDescription>{project.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <Badge key={tech} variant="secondary">{tech}</Badge>
                  ))}
                </div>
              </CardContent>
              <CardFooter className="flex justify-start gap-4">
                <Button asChild variant="outline">
                  <Link href={project.codeLink} target="_blank">
                    <Github className="mr-2 h-4 w-4" /> View Code
                  </Link>
                </Button>
                <Button asChild>
                  <Link href={project.demoLink} target="_blank">
                    <ExternalLink className="mr-2 h-4 w-4" /> Live Demo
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
