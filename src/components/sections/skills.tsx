import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Code, BrainCircuit, Database, GitBranch } from 'lucide-react';

const skillCategories = [
    {
        title: "Programming Languages",
        icon: <Code className="h-8 w-8 mb-4 text-primary" />,
        skills: ["Python", "JavaScript", "C++", "C", "HTML", "CSS", "SQL"],
    },
    {
        title: "AI & Machine Learning",
        icon: <BrainCircuit className="h-8 w-8 mb-4 text-primary" />,
        skills: ["TensorFlow", "PyTorch", "Scikit-learn", "OpenCV", "NLP", "Multimodal Learning", "RNN with LSTM Units", "CNNs"],
    },
    {
        title: "Web Development",
        icon: <Code className="h-8 w-8 mb-4 text-primary" />,
        skills: ["React", "Next.js", "Node.js", "Flask", "Tailwind CSS"],
    },
    {
        title: "Databases",
        icon: <Database className="h-8 w-8 mb-4 text-primary" />,
        skills: ["MongoDB", "MySQL", "Firebase"],
    },
    {
        title: "Tools",
        icon: <GitBranch className="h-8 w-8 mb-4 text-primary" />,
        skills: ["Git", "VS Code", "Jupyter Notebooks", "Anaconda"],
    },
]

export default function Skills() {
    return (
        <section id="skills" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col items-center justify-center space-y-4 text-center">
                    <div className="space-y-2">
                        <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">My Skills</h2>
                        <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                            A showcase of my technical abilities and tools I use.
                        </p>
                    </div>
                </div>
                <div className="grid gap-8 mt-12 md:grid-cols-2 lg:grid-cols-3">
                    {skillCategories.slice(0, 3).map((category) => (
                        <Card key={category.title} className="bg-background/50 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-primary/50 hover:bg-primary/10">
                            <CardHeader className="items-center">
                                {category.icon}
                                <CardTitle>{category.title}</CardTitle>
                            </CardHeader>
                            <CardContent className="flex flex-wrap justify-center gap-2">
                                {category.skills.map((skill) => (
                                    <Badge key={skill} variant="secondary" className="text-sm">{skill}</Badge>
                                ))}
                            </CardContent>
                        </Card>
                    ))}
                </div>
                <div className="grid gap-8 mt-8 md:grid-cols-2 lg:grid-cols-2 lg:max-w-[66%] lg:mx-auto">
                     {skillCategories.slice(3).map((category) => (
                        <Card key={category.title} className="bg-background/50 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-primary/50 hover:bg-primary/10">
                            <CardHeader className="items-center">
                                {category.icon}
                                <CardTitle>{category.title}</CardTitle>
                            </CardHeader>
                            <CardContent className="flex flex-wrap justify-center gap-2">
                                {category.skills.map((skill) => (
                                    <Badge key={skill} variant="secondary" className="text-sm">{skill}</Badge>
                                ))}
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
