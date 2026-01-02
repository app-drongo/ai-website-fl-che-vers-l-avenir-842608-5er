'use client';

import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '@/components/ui/navigation-menu';
import { Badge } from '@/components/ui/badge';
import { Menu, X, ArrowRight, Zap, Rocket, Globe } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_NAVIGATION = {
  logo: 'TechFuture',
  logoIcon: 'rocket',
  primaryItems: [
    { label: 'Accueil', href: '#hero', icon: 'home' },
    { label: 'Vision', href: '#about', icon: 'globe' },
    { label: 'Innovation', href: '#features', icon: 'zap' },
    { label: 'Avenir', href: '#timeline', icon: 'rocket' },
  ],
  secondaryItems: [
    { label: 'About', href: '#about' },
    { label: 'Features', href: '#features' },
    { label: 'Testimonials', href: '#testimonials' },
  ],
  ctaText: 'Contact',
  ctaHref: '#contact',
  badge: 'Nouvelle ère',
  tagline: "L'avenir commence maintenant",
} as const;

type NavigationProps = Partial<typeof DEFAULT_NAVIGATION>;

export default function Navigation(props: NavigationProps) {
  const config = { ...DEFAULT_NAVIGATION, ...props };
  const navigate = useSmartNavigation();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (typeof window !== 'undefined') {
        setIsScrolled(window.scrollY > 20);
      }
    };

    if (typeof window !== 'undefined') {
      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
    }
  }, []);

  const handleNavClick = (href: string) => {
    navigate(href);
    setIsOpen(false);
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'rocket':
        return <Rocket className="h-4 w-4" />;
      case 'zap':
        return <Zap className="h-4 w-4" />;
      case 'globe':
        return <Globe className="h-4 w-4" />;
      default:
        return <ArrowRight className="h-4 w-4" />;
    }
  };

  return (
    <section id="navigation">
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-background/95 backdrop-blur-md border-b border-border shadow-lg'
            : 'bg-transparent'
        }`}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="bg-primary text-primary-foreground p-2 rounded-lg">
                {getIcon(config.logoIcon)}
              </div>
              <div className="flex flex-col">
                <span
                  className="text-xl font-bold text-foreground cursor-pointer"
                  onClick={() => handleNavClick('#hero')}
                  data-editable="logo"
                >
                  {config.logo}
                </span>
                <span
                  className="text-xs text-muted-foreground hidden sm:block"
                  data-editable="tagline"
                >
                  {config.tagline}
                </span>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-8">
              <NavigationMenu>
                <NavigationMenuList className="flex space-x-6">
                  {config.primaryItems.map((item, idx) => (
                    <NavigationMenuItem key={idx}>
                      <Button
                        variant="ghost"
                        className="text-foreground hover:text-primary hover:bg-accent/50 transition-all duration-200 group"
                        onClick={() => handleNavClick(item.href)}
                        data-editable-href={`primaryItems[${idx}].href`}
                        data-href={item.href}
                      >
                        <div className="flex items-center space-x-2">
                          <span className="group-hover:scale-110 transition-transform duration-200">
                            {getIcon(item.icon)}
                          </span>
                          <span data-editable={`primaryItems[${idx}].label`}>{item.label}</span>
                        </div>
                      </Button>
                    </NavigationMenuItem>
                  ))}
                </NavigationMenuList>
              </NavigationMenu>

              {/* Badge */}
              <Badge
                variant="secondary"
                className="bg-primary/10 text-primary border-primary/20 animate-pulse"
              >
                <span data-editable="badge">{config.badge}</span>
              </Badge>
            </div>

            {/* CTA Button */}
            <div className="hidden lg:flex items-center space-x-4">
              <Button
                className="bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-200 group"
                onClick={() => handleNavClick(config.ctaHref)}
                data-editable-href="ctaHref"
                data-href={config.ctaHref}
              >
                <span data-editable="ctaText">{config.ctaText}</span>
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-200" />
              </Button>
            </div>

            {/* Mobile Menu */}
            <div className="lg:hidden">
              <Sheet open={isOpen} onOpenChange={setIsOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" className="text-foreground">
                    <Menu className="h-6 w-6" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="bg-background border-border">
                  <div className="flex flex-col space-y-6 mt-8">
                    {/* Mobile Badge */}
                    <div className="flex justify-center">
                      <Badge
                        variant="secondary"
                        className="bg-primary/10 text-primary border-primary/20"
                      >
                        <span data-editable="badge">{config.badge}</span>
                      </Badge>
                    </div>

                    {/* Primary Items */}
                    <div className="space-y-4">
                      {config.primaryItems.map((item, idx) => (
                        <Button
                          key={idx}
                          variant="ghost"
                          className="w-full justify-start text-foreground hover:bg-accent hover:text-accent-foreground"
                          onClick={() => handleNavClick(item.href)}
                          data-editable-href={`primaryItems[${idx}].href`}
                          data-href={item.href}
                        >
                          <div className="flex items-center space-x-3">
                            {getIcon(item.icon)}
                            <span data-editable={`primaryItems[${idx}].label`}>{item.label}</span>
                          </div>
                        </Button>
                      ))}
                    </div>

                    {/* Secondary Items */}
                    <div className="border-t border-border pt-4 space-y-2">
                      {config.secondaryItems.map((item, idx) => (
                        <Button
                          key={idx}
                          variant="ghost"
                          size="sm"
                          className="w-full justify-start text-muted-foreground hover:text-foreground"
                          onClick={() => handleNavClick(item.href)}
                          data-editable-href={`secondaryItems[${idx}].href`}
                          data-href={item.href}
                        >
                          <span data-editable={`secondaryItems[${idx}].label`}>{item.label}</span>
                        </Button>
                      ))}
                    </div>

                    {/* Mobile CTA */}
                    <Button
                      className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                      onClick={() => handleNavClick(config.ctaHref)}
                      data-editable-href="ctaHref"
                      data-href={config.ctaHref}
                    >
                      <span data-editable="ctaText">{config.ctaText}</span>
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </nav>
    </section>
  );
}
