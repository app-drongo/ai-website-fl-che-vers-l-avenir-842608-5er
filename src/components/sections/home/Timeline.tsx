'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowRight, Zap, Cpu, Rocket } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_TIMELINE = {
  title: 'Votre Transformation Digitale',
  subtitle: "De l'innovation d'aujourd'hui aux solutions de demain",
  ctaText: 'Commencer Votre Évolution',
  ctaHref: '/contact',
  milestones: [
    {
      id: '1',
      year: '2024',
      phase: 'Analyse & Stratégie',
      title: 'Audit Technologique Complet',
      description:
        "Évaluation approfondie de votre infrastructure actuelle et identification des opportunités d'innovation",
      status: 'active',
      icon: 'Cpu',
    },
    {
      id: '2',
      year: '2025',
      phase: 'Implémentation',
      title: 'Solutions Technologiques Avancées',
      description:
        'Déploiement de technologies de pointe adaptées à vos besoins spécifiques pour accélérer votre croissance',
      status: 'upcoming',
      icon: 'Zap',
    },
    {
      id: '3',
      year: '2026',
      phase: 'Optimisation',
      title: 'Performance & Évolution Continue',
      description:
        'Optimisation permanente et adaptation aux nouvelles technologies pour maintenir votre avantage concurrentiel',
      status: 'future',
      icon: 'Rocket',
    },
  ],
} as const;

type TimelineProps = Partial<typeof DEFAULT_TIMELINE>;

export default function Timeline(props: TimelineProps) {
  const config = { ...DEFAULT_TIMELINE, ...props };
  const navigate = useSmartNavigation();

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Cpu':
        return <Cpu className="w-6 h-6" />;
      case 'Zap':
        return <Zap className="w-6 h-6" />;
      case 'Rocket':
        return <Rocket className="w-6 h-6" />;
      default:
        return <Zap className="w-6 h-6" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-primary text-primary-foreground';
      case 'upcoming':
        return 'bg-accent text-accent-foreground';
      case 'future':
        return 'bg-muted text-muted-foreground';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const handleCTAClick = () => {
    navigate(config.ctaHref);
  };

  return (
    <section id="timeline" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Timeline Line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-accent to-muted hidden sm:block"></div>

          {/* Timeline Items */}
          <div className="space-y-12">
            {config.milestones.map((milestone, idx) => (
              <div
                key={milestone.id}
                className="relative flex flex-col sm:flex-row items-start gap-6"
              >
                {/* Timeline Node */}
                <div className="relative z-10 flex-shrink-0">
                  <div
                    className={`w-16 h-16 rounded-full ${getStatusColor(milestone.status)} flex items-center justify-center shadow-lg border-4 border-background`}
                  >
                    {getIcon(milestone.icon)}
                  </div>
                </div>

                {/* Content Card */}
                <Card className="flex-1 bg-card text-card-foreground border-border hover:shadow-lg transition-all duration-300 hover:scale-[1.02]">
                  <CardContent className="p-6">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-4">
                      <Badge variant="outline" className="w-fit text-sm font-semibold">
                        <span data-editable={`milestones[${idx}].year`}>{milestone.year}</span>
                      </Badge>
                      <Badge className={`w-fit ${getStatusColor(milestone.status)}`}>
                        <span data-editable={`milestones[${idx}].phase`}>{milestone.phase}</span>
                      </Badge>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold mb-3 text-foreground">
                      <span data-editable={`milestones[${idx}].title`}>{milestone.title}</span>
                    </h3>

                    <p className="text-muted-foreground leading-relaxed">
                      <span data-editable={`milestones[${idx}].description`}>
                        {milestone.description}
                      </span>
                    </p>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <Button
            onClick={handleCTAClick}
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 group"
            data-editable-href="ctaHref"
            data-href={config.ctaHref}
          >
            <span data-editable="ctaText">{config.ctaText}</span>
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
          </Button>
        </div>
      </div>
    </section>
  );
}
