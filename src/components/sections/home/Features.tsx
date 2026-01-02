'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Zap, Shield, Rocket, Brain, Globe, Cpu } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FEATURES = {
  title: "Technologies d'Avant-Garde",
  subtitle: "Découvrez nos solutions innovantes qui propulsent votre entreprise vers l'avenir",
  ctaText: 'Explorer nos solutions',
  ctaHref: '/solutions',
  features: [
    {
      id: 'ai-automation',
      icon: 'Brain',
      title: 'Intelligence Artificielle',
      description:
        'Automatisation intelligente et apprentissage automatique pour optimiser vos processus métier',
      badge: 'IA Avancée',
    },
    {
      id: 'quantum-security',
      icon: 'Shield',
      title: 'Sécurité Quantique',
      description:
        'Protection de nouvelle génération avec cryptographie quantique et détection prédictive des menaces',
      badge: 'Ultra-Sécurisé',
    },
    {
      id: 'cloud-native',
      icon: 'Rocket',
      title: 'Architecture Cloud Native',
      description:
        "Infrastructure évolutive et résiliente conçue pour la performance et l'innovation continue",
      badge: 'Haute Performance',
    },
  ],
} as const;

type FeaturesProps = Partial<typeof DEFAULT_FEATURES>;

export default function Features(props: FeaturesProps) {
  const config = { ...DEFAULT_FEATURES, ...props };
  const navigate = useSmartNavigation();

  const getIcon = (iconName: string) => {
    const icons = {
      Brain: Brain,
      Shield: Shield,
      Rocket: Rocket,
      Zap: Zap,
      Globe: Globe,
      Cpu: Cpu,
    };
    const IconComponent = icons[iconName as keyof typeof icons] || Zap;
    return IconComponent;
  };

  const handleCTAClick = () => {
    navigate(config.ctaHref);
  };

  return (
    <section id="features" className="bg-background text-foreground py-24 relative overflow-hidden">
      {/* Futuristic background elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <div className="text-center mb-16 max-w-4xl mx-auto">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-xl sm:text-2xl text-muted-foreground leading-relaxed">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid gap-8 md:gap-12 lg:grid-cols-3 mb-16">
          {config.features.map((feature, idx) => {
            const IconComponent = getIcon(feature.icon);

            return (
              <Card
                key={feature.id}
                className="bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/50 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10 group relative overflow-hidden"
              >
                {/* Card glow effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <CardContent className="p-8 relative">
                  {/* Icon with futuristic styling */}
                  <div className="mb-6 relative">
                    <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300 relative">
                      <IconComponent className="w-8 h-8 text-primary group-hover:scale-110 transition-transform duration-300" />
                      <div className="absolute inset-0 bg-primary/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>

                    {/* Badge */}
                    <Badge
                      variant="secondary"
                      className="absolute -top-2 -right-2 bg-accent/90 text-accent-foreground text-xs font-medium px-3 py-1"
                    >
                      <span data-editable={`features[${idx}].badge`}>{feature.badge}</span>
                    </Badge>
                  </div>

                  {/* Content */}
                  <h3 className="text-2xl font-bold mb-4 text-foreground group-hover:text-primary transition-colors duration-300">
                    <span data-editable={`features[${idx}].title`}>{feature.title}</span>
                  </h3>

                  <p className="text-muted-foreground leading-relaxed text-lg">
                    <span data-editable={`features[${idx}].description`}>
                      {feature.description}
                    </span>
                  </p>

                  {/* Hover indicator */}
                  <div className="mt-6 flex items-center text-primary opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-0 group-hover:translate-x-2">
                    <span className="text-sm font-medium mr-2">En savoir plus</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <Button
            onClick={handleCTAClick}
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-4 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 group relative overflow-hidden"
            data-editable-href="ctaHref"
            data-href={config.ctaHref}
          >
            {/* Button glow effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent opacity-0 group-hover:opacity-20 transition-opacity duration-300" />

            <span className="relative flex items-center gap-3">
              <span data-editable="ctaText">{config.ctaText}</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </span>
          </Button>
        </div>
      </div>
    </section>
  );
}
