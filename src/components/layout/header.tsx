"use client";

import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, Moon, Sun, Github, Linkedin, Mail } from 'lucide-react';
import { useTheme } from 'next-themes';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#research', label: 'Research' },
  { href: '#certifications', label: 'Certifications' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
];

const socialLinks = [
  {
    href: 'https://github.com/anupkeshavs',
    icon: <Github className="h-5 w-5" />,
    label: 'GitHub',
  },
  {
    href: 'https://www.linkedin.com/in/anupkeshavs/',
    icon: <Linkedin className="h-5 w-5" />,
    label: 'LinkedIn',
  },
  {
    href: 'mailto:anupkeshavs@gmail.com',
    icon: <Mail className="h-5 w-5" />,
    label: 'Email',
  },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = React.useState(false);
  const { setTheme } = useTheme();

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-50 w-full transition-all duration-300 ${isScrolled ? 'bg-background/80 backdrop-blur-md shadow-md' : 'bg-transparent'}`}>
      <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
        <nav className="hidden flex-1 justify-start md:flex">
          <div className="flex items-center gap-6 font-display font-bold text-lg">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="relative font-medium text-foreground/80 transition-colors after:absolute after:bottom-[-2px] after:left-0 after:h-0.5 after:w-full after:scale-x-0 after:bg-primary after:transition-transform after:duration-300 after:ease-in-out after:content-[''] hover:text-primary hover:after:scale-x-100 dark:text-shadow-[0_0_8px_rgba(255,255,255,0.3)]" prefetch={false}>
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
        
        <div className="flex flex-1 items-center justify-end gap-4">
          <TooltipProvider>
            <div className="hidden md:flex items-center gap-1 border border-border rounded-lg p-1 bg-secondary/50">
              {socialLinks.map((link) => (
                <Tooltip key={link.label}>
                  <TooltipTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-8 w-8 group" asChild>
                      <Link href={link.href} target={link.label !== 'Email' ? '_blank' : undefined} rel={link.label !== 'Email' ? 'noopener noreferrer' : undefined}>
                        <span className="group-hover:text-primary transition-colors">{link.icon}</span>
                        <span className="sr-only">{link.label}</span>
                      </Link>
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent sideOffset={8}>
                    <p>{link.label}</p>
                  </TooltipContent>
                </Tooltip>
              ))}
            </div>
          </TooltipProvider>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="group">
                <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0 group-hover:text-primary" />
                <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100 group-hover:text-primary" />
                <span className="sr-only">Toggle theme</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => setTheme("light")}>
                Light
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setTheme("dark")}>
                Dark
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setTheme("system")}>
                System
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="md:hidden">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle navigation menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <div className="grid gap-4 p-4">
                <div className="flex items-center gap-2 font-bold">
                  {/* Placeholder for logo or name */}
                </div>
                <nav className="grid gap-2">
                  {navLinks.map((link) => (
                    <Link key={link.href} href={link.href} className="block rounded-md px-3 py-2 text-sm font-medium hover:bg-accent" prefetch={false}>
                      {link.label}
                    </Link>
                  ))}
                </nav>
                 <div className="flex items-center justify-center gap-2 pt-4">
                    {socialLinks.map((link) => (
                      <Button key={link.label} variant="outline" size="icon" asChild>
                        <Link href={link.href} target={link.label !== 'Email' ? '_blank' : undefined} rel={link.label !== 'Email' ? 'noopener noreferrer' : undefined}>
                          {link.icon}
                          <span className="sr-only">{link.label}</span>
                        </Link>
                      </Button>
                    ))}
                  </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
