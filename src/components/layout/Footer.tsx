'use client';

import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { ArrowRight, Mail, Phone, MapPin, Linkedin, Twitter, Github } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FOOTER = {
  brandName: "Flèche vers l'Avenir",
  tagline: "Propulsez votre entreprise vers l'avenir avec des solutions technologiques innovantes",
  copyright: "© 2024 Flèche vers l'Avenir. Tous droits réservés.",

  // Company section
  companyTitle: 'Entreprise',
  companyLinks: [
    { label: 'À propos', href: '/about' },
    { label: 'Notre équipe', href: '/team' },
    { label: 'Carrières', href: '/careers' },
  ],

  // Services section
  servicesTitle: 'Solutions',
  servicesLinks: [
    { label: 'Transformation digitale', href: '/services/digital' },
    { label: 'Intelligence artificielle', href: '/services/ai' },
    { label: 'Cloud computing', href: '/services/cloud' },
  ],

  // Legal section
  legalTitle: 'Légal',
  legalLinks: [
    { label: 'Confidentialité', href: '/privacy' },
    { label: "Conditions d'utilisation", href: '/terms' },
  ],

  // Contact section
  contactTitle: 'Contact',
  email: 'contact@flecheavenir.fr',
  phone: '+33 1 23 45 67 89',
  address: "123 Avenue de l'Innovation, 75001 Paris",

  // Social section
  socialTitle: 'Suivez-nous',
  socialLinks: [
    { platform: 'LinkedIn', href: 'https://linkedin.com/company/flecheavenir', icon: 'linkedin' },
    { platform: 'Twitter', href: 'https://twitter.com/flecheavenir', icon: 'twitter' },
  ],

  // Newsletter
  newsletterTitle: 'Newsletter Innovation',
  newsletterDescription: 'Recevez les dernières tendances technologiques',
  newsletterPlaceholder: 'Votre email',
  newsletterButtonText: "S'abonner",
} as const;

type FooterProps = Partial<typeof DEFAULT_FOOTER>;

export default function Footer(props: FooterProps) {
  const config = { ...DEFAULT_FOOTER, ...props };
  const navigate = useSmartNavigation();

  const handleLinkClick = (href: string) => {
    navigate(href);
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Newsletter subscription logic would go here
  };

  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case 'linkedin':
        return <Linkedin className="h-5 w-5" />;
      case 'twitter':
        return <Twitter className="h-5 w-5" />;
      case 'github':
        return <Github className="h-5 w-5" />;
      default:
        return null;
    }
  };

  return (
    <footer id="footer" className="bg-card text-card-foreground border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main footer content */}
        <div className="py-12 lg:py-16">
          <div className="grid gap-8 lg:grid-cols-6">
            {/* Brand section */}
            <div className="lg:col-span-2">
              <h3 className="text-xl font-bold mb-4">
                <span data-editable="brandName">{config.brandName}</span>
              </h3>
              <p className="text-muted-foreground mb-6 text-sm leading-relaxed">
                <span data-editable="tagline">{config.tagline}</span>
              </p>

              {/* Newsletter signup */}
              <div className="space-y-3">
                <h4 className="font-semibold text-sm">
                  <span data-editable="newsletterTitle">{config.newsletterTitle}</span>
                </h4>
                <p className="text-xs text-muted-foreground">
                  <span data-editable="newsletterDescription">{config.newsletterDescription}</span>
                </p>
                <form
                  onSubmit={handleNewsletterSubmit}
                  className="flex gap-2"
                  data-form-id="695849ca1c329327ebb2155c"
                >
                  <input
                    type="email"
                    placeholder={config.newsletterPlaceholder}
                    className="flex-1 px-3 py-2 text-sm bg-background border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
                    data-editable="newsletterPlaceholder"
                  />
                  <Button
                    type="submit"
                    size="sm"
                    className="bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    <span data-editable="newsletterButtonText">{config.newsletterButtonText}</span>
                    <ArrowRight className="h-3 w-3 ml-1" />
                  </Button>
                </form>
              </div>
            </div>

            {/* Company links */}
            <div>
              <h4 className="font-semibold mb-4 text-sm">
                <span data-editable="companyTitle">{config.companyTitle}</span>
              </h4>
              <ul className="space-y-3">
                {config.companyLinks.map((link, idx) => (
                  <li key={idx}>
                    <button
                      onClick={() => handleLinkClick(link.href)}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                      data-editable-href={`companyLinks[${idx}].href`}
                      data-href={link.href}
                    >
                      <span data-editable={`companyLinks[${idx}].label`}>{link.label}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services links */}
            <div>
              <h4 className="font-semibold mb-4 text-sm">
                <span data-editable="servicesTitle">{config.servicesTitle}</span>
              </h4>
              <ul className="space-y-3">
                {config.servicesLinks.map((link, idx) => (
                  <li key={idx}>
                    <button
                      onClick={() => handleLinkClick(link.href)}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                      data-editable-href={`servicesLinks[${idx}].href`}
                      data-href={link.href}
                    >
                      <span data-editable={`servicesLinks[${idx}].label`}>{link.label}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal links */}
            <div>
              <h4 className="font-semibold mb-4 text-sm">
                <span data-editable="legalTitle">{config.legalTitle}</span>
              </h4>
              <ul className="space-y-3">
                {config.legalLinks.map((link, idx) => (
                  <li key={idx}>
                    <button
                      onClick={() => handleLinkClick(link.href)}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                      data-editable-href={`legalLinks[${idx}].href`}
                      data-href={link.href}
                    >
                      <span data-editable={`legalLinks[${idx}].label`}>{link.label}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact info */}
            <div>
              <h4 className="font-semibold mb-4 text-sm">
                <span data-editable="contactTitle">{config.contactTitle}</span>
              </h4>
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Mail className="h-4 w-4" />
                  <span data-editable="email">{config.email}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Phone className="h-4 w-4" />
                  <span data-editable="phone">{config.phone}</span>
                </div>
                <div className="flex items-start gap-2 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4 mt-0.5" />
                  <span data-editable="address">{config.address}</span>
                </div>
              </div>

              {/* Social links */}
              <div className="mt-6">
                <h5 className="font-semibold mb-3 text-sm">
                  <span data-editable="socialTitle">{config.socialTitle}</span>
                </h5>
                <div className="flex gap-3">
                  {config.socialLinks.map((social, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleLinkClick(social.href)}
                      className="p-2 bg-muted hover:bg-accent text-muted-foreground hover:text-accent-foreground rounded-md transition-colors"
                      data-editable-href={`socialLinks[${idx}].href`}
                      data-href={social.href}
                      aria-label={social.platform}
                    >
                      {renderIcon(social.icon)}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <Separator />

        {/* Copyright */}
        <div className="py-6">
          <p className="text-center text-sm text-muted-foreground">
            <span data-editable="copyright">{config.copyright}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
