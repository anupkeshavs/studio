import { Github, Linkedin, Mail } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

const socialLinks = [
  {
    href: '#',
    icon: <Github className="h-6 w-6" />,
    label: 'GitHub',
  },
  {
    href: '#',
    icon: <Linkedin className="h-6 w-6" />,
    label: 'LinkedIn',
  },
  {
    href: 'mailto:example@example.com',
    icon: <Mail className="h-6 w-6" />,
    label: 'Email',
  },
];

export default function SocialSidebar() {
  return (
    <TooltipProvider>
      <div className="fixed left-4 top-1/2 -translate-y-1/2 z-50 hidden md:block">
        <div className="flex flex-col gap-2 rounded-full bg-secondary/50 p-2 backdrop-blur-md">
          {socialLinks.map((link) => (
            <Tooltip key={link.label}>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" asChild className="rounded-full h-12 w-12 hover:bg-primary/20 transition-colors duration-300">
                  <Link href={link.href} target={link.label !== 'Email' ? '_blank' : undefined} rel={link.label !== 'Email' ? 'noopener noreferrer' : undefined}>
                    {link.icon}
                    <span className="sr-only">{link.label}</span>
                  </Link>
                </Button>
              </TooltipTrigger>
              <TooltipContent side="right" align="center">
                <p>{link.label}</p>
              </TooltipContent>
            </Tooltip>
          ))}
        </div>
      </div>
    </TooltipProvider>
  );
}
