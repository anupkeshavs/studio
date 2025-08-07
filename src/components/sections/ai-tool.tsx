'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { generateMessageAction } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Wand2, Copy, Check } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  experiences: z.string().min(10, { message: 'Please describe your experiences in more detail (min. 10 characters).' }),
  projects: z.string().min(10, { message: 'Please describe your projects in more detail (min. 10 characters).' }),
  audience: z.string().min(2, { message: 'Please specify the target audience (e.g., recruiter at a startup).' }),
  tone: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

export default function AiTool() {
  const [isLoading, setIsLoading] = useState(false);
  const [generatedMessage, setGeneratedMessage] = useState('');
  const [isCopied, setIsCopied] = useState(false);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      experiences: '',
      projects: '',
      audience: '',
      tone: 'professional and enthusiastic',
    },
  });

  const onSubmit = async (values: FormValues) => {
    setIsLoading(true);
    setGeneratedMessage('');
    const result = await generateMessageAction(values);
    setIsLoading(false);

    if (result.success) {
      setGeneratedMessage(result.message || '');
    } else {
      toast({
        variant: 'destructive',
        title: 'Error generating message',
        description: result.error?._general?.[0] || 'Please check the form for errors.',
      });
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedMessage);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
    toast({
        title: 'Copied to clipboard!',
    });
  };

  return (
    <section id="ai-tool" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Chat with my AI</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Have a conversation with my AI assistant. Ask about my skills, projects, or anything else!
            </p>
          </div>
        </div>
        <div className="mx-auto max-w-4xl mt-12">
          <Card>
            <CardHeader>
              <CardTitle>AI Assistant</CardTitle>
              <CardDescription>This is a placeholder for a chat interface. For now, you can use the form below to generate a personalized message.</CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                  <div className="grid md:grid-cols-2 gap-8">
                    <FormField
                      control={form.control}
                      name="experiences"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Your Experiences</FormLabel>
                          <FormControl>
                            <Textarea placeholder="e.g., Software Engineer Intern at Tech Solutions, developed features for a web app using React and Node.js..." {...field} rows={6} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="projects"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Your Projects</FormLabel>
                          <FormControl>
                            <Textarea placeholder="e.g., Built an e-commerce platform with Next.js, Stripe, and Tailwind CSS..." {...field} rows={6} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <div className="grid md:grid-cols-2 gap-8">
                    <FormField
                      control={form.control}
                      name="audience"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Target Audience</FormLabel>
                          <FormControl>
                            <Input placeholder="e.g., Hiring manager at Google" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="tone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Desired Tone (optional)</FormLabel>
                          <FormControl>
                            <Input placeholder="e.g., Formal, friendly, enthusiastic" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <Button type="submit" disabled={isLoading} className="w-full md:w-auto">
                    {isLoading ? 'Generating...' : <><Wand2 className="mr-2 h-4 w-4" /> Generate Message</>}
                  </Button>
                </form>
              </Form>

              {generatedMessage && (
                <div className="mt-8">
                  <h3 className="text-lg font-semibold mb-2 font-headline">Generated Message:</h3>
                  <Card className="relative bg-background/50">
                    <CardContent className="p-6">
                      <p className="whitespace-pre-wrap">{generatedMessage}</p>
                      <Button variant="ghost" size="icon" className="absolute top-2 right-2" onClick={handleCopy}>
                        {isCopied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
