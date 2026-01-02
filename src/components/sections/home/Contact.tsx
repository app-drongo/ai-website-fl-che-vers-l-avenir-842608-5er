'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { ArrowRight, Mail, MapPin, Phone, Send, Zap } from 'lucide-react';
import { useState } from 'react';

const DEFAULT_CONTACT = {
  title: 'Contact the Future',
  subtitle:
    "Ready to accelerate into tomorrow? Let's connect and build the next generation of technology together.",
  formTitle: 'Send Message',
  namePlaceholder: 'Your Name',
  emailPlaceholder: 'your.email@future.tech',
  messagePlaceholder: 'Tell us about your vision for the future...',
  submitText: 'Launch Message',
  contactMethods: [
    {
      icon: 'Mail',
      label: 'Neural Network',
      value: 'connect@future.tech',
      description: 'Direct quantum communication',
    },
    {
      icon: 'Phone',
      label: 'Holographic Call',
      value: '+1 (555) FUTURE',
      description: 'Real-time dimensional link',
    },
    {
      icon: 'MapPin',
      label: 'Nexus Location',
      value: 'Silicon Valley, Earth-Prime',
      description: 'Physical realm coordinates',
    },
  ],
  successMessage: 'Message transmitted to the future successfully!',
  errorMessage: 'Temporal communication error. Please retry transmission.',
} as const;

type ContactProps = Partial<typeof DEFAULT_CONTACT>;

export default function Contact(props: ContactProps) {
  const config = { ...DEFAULT_CONTACT, ...props };
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Simulate success/error
    const success = Math.random() > 0.2;
    setSubmitStatus(success ? 'success' : 'error');
    setIsSubmitting(false);

    if (success) {
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setSubmitStatus('idle'), 3000);
    }
  };

  const getIconComponent = (iconName: string) => {
    switch (iconName) {
      case 'Mail':
        return Mail;
      case 'Phone':
        return Phone;
      case 'MapPin':
        return MapPin;
      default:
        return Zap;
    }
  };

  return (
    <section id="contact" className="bg-background text-foreground py-20 relative overflow-hidden">
      {/* Futuristic background elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
      <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-primary/20 to-transparent" />
      <div className="absolute top-0 right-1/3 w-px h-full bg-gradient-to-b from-transparent via-accent/20 to-transparent" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-primary via-foreground to-accent bg-clip-text text-transparent">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-2 max-w-6xl mx-auto">
          {/* Contact Methods */}
          <div className="space-y-6">
            {config.contactMethods.map((method, idx) => {
              const IconComponent = getIconComponent(method.icon);
              return (
                <Card
                  key={idx}
                  className="bg-card/50 backdrop-blur-sm border-border/50 hover:bg-card/80 transition-all duration-300 group"
                >
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="bg-primary/10 p-3 rounded-lg group-hover:bg-primary/20 transition-colors">
                        <IconComponent className="w-6 h-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg mb-1">
                          <span data-editable={`contactMethods[${idx}].label`}>{method.label}</span>
                        </h3>
                        <p className="text-foreground font-medium mb-1">
                          <span data-editable={`contactMethods[${idx}].value`}>{method.value}</span>
                        </p>
                        <p className="text-muted-foreground text-sm">
                          <span data-editable={`contactMethods[${idx}].description`}>
                            {method.description}
                          </span>
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Contact Form */}
          <Card className="bg-card/50 backdrop-blur-sm border-border/50">
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-center">
                <span data-editable="formTitle">{config.formTitle}</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <form
                onSubmit={handleSubmit}
                className="space-y-6"
                data-form-id="695849ee1c329327ebb2155f"
              >
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-sm font-medium">
                    Name
                  </Label>
                  <Input
                    id="name"
                    type="text"
                    placeholder={config.namePlaceholder}
                    value={formData.name}
                    onChange={e => handleInputChange('name', e.target.value)}
                    required
                    className="bg-background/50 border-border/50 focus:border-primary/50"
                    data-editable="namePlaceholder"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm font-medium">
                    Email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder={config.emailPlaceholder}
                    value={formData.email}
                    onChange={e => handleInputChange('email', e.target.value)}
                    required
                    className="bg-background/50 border-border/50 focus:border-primary/50"
                    data-editable="emailPlaceholder"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message" className="text-sm font-medium">
                    Message
                  </Label>
                  <Textarea
                    id="message"
                    placeholder={config.messagePlaceholder}
                    value={formData.message}
                    onChange={e => handleInputChange('message', e.target.value)}
                    required
                    rows={4}
                    className="bg-background/50 border-border/50 focus:border-primary/50 resize-none"
                    data-editable="messagePlaceholder"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 group"
                >
                  {isSubmitting ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                      Transmitting...
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <Send className="w-4 h-4" />
                      <span data-editable="submitText">{config.submitText}</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  )}
                </Button>

                {/* Status Messages */}
                {submitStatus === 'success' && (
                  <div className="p-4 bg-primary/10 border border-primary/20 rounded-lg text-center">
                    <p className="text-primary font-medium">
                      <span data-editable="successMessage">{config.successMessage}</span>
                    </p>
                  </div>
                )}

                {submitStatus === 'error' && (
                  <div className="p-4 bg-destructive/10 border border-destructive/20 rounded-lg text-center">
                    <p className="text-destructive font-medium">
                      <span data-editable="errorMessage">{config.errorMessage}</span>
                    </p>
                  </div>
                )}
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
