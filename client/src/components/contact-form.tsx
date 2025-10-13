import { useState } from 'react';
import { Send, Mail, Phone, MapPin } from 'lucide-react';
import { useMutation, useQuery } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card } from '@/components/ui/card';
import { useLanguage } from './language-provider';
import { useToast } from '@/hooks/use-toast';
import { ScrollAnimation } from './scroll-animation';
import { apiRequest } from '@/lib/queryClient';
import type { SiteSettings } from '@shared/schema';

export function ContactForm() {
  const { t } = useLanguage();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
  });

  const { data: settings } = useQuery<SiteSettings>({
    queryKey: ['/api/content/settings'],
  });

  const mutation = useMutation({
    mutationFn: (data: typeof formData) => 
      apiRequest('/api/contact-requests', {
        method: 'POST',
        body: JSON.stringify(data),
      }),
    onSuccess: () => {
      toast({
        title: t('Спасибо за обращение!', 'Thank you for contacting us!'),
        description: t(
          'Мы свяжемся с вами в ближайшее время.',
          'We will contact you shortly.'
        ),
      });
      setFormData({ name: '', phone: '', email: '', message: '' });
    },
    onError: () => {
      toast({
        title: t('Ошибка', 'Error'),
        description: t(
          'Не удалось отправить сообщение. Попробуйте позже.',
          'Failed to send message. Please try again later.'
        ),
        variant: 'destructive',
      });
    },
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    mutation.mutate(formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const contactInfo = [
    {
      icon: Phone,
      title: t('Телефон', 'Phone'),
      value: settings?.phoneNumber || '+7 (___) ___-__-__',
      href: settings?.phoneNumber ? `tel:${settings.phoneNumber.replace(/[^0-9+]/g, '')}` : 'tel:+1234567890',
    },
    {
      icon: Mail,
      title: 'Email',
      value: settings?.email || 'info@batyr.com',
      href: settings?.email ? `mailto:${settings.email}` : 'mailto:info@batyr.com',
    },
    {
      icon: MapPin,
      title: t('Адрес', 'Address'),
      value: settings?.address || t('Адрес производства', 'Production address'),
      href: '#',
    },
  ];

  return (
    <section id="contact" className="py-16 md:py-24 lg:py-32 bg-gradient-to-br from-background via-card to-background relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-20 -left-20 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 -right-20 w-96 h-96 bg-chart-2/10 rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 relative">
        {/* Section Header */}
        <ScrollAnimation animation="fade-up">
          <div className="text-center mb-12 md:mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold" data-testid="heading-contact">
              <span className="gradient-text-primary">{t('Свяжитесь', 'Contact')}</span>{' '}
              {t('с нами', 'Us')}
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              {t(
                'Готовы начать сотрудничество? Напишите нам, и мы ответим в ближайшее время!',
                'Ready to start cooperation? Write to us and we will respond shortly!'
              )}
            </p>
          </div>
        </ScrollAnimation>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          {/* Contact Information Cards - Hidden on mobile and tablet */}
          <div className="hidden lg:block lg:col-span-1 space-y-6">
            {contactInfo.map((info, index) => {
              const Icon = info.icon;
              return (
                <ScrollAnimation key={index} animation="fade-right" delay={index * 100}>
                  <Card className="p-6 hover-elevate transition-all duration-300">
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-12 h-12 rounded-lg gradient-accent flex items-center justify-center">
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-heading font-semibold text-lg mb-1">{info.title}</h3>
                        <a
                          href={info.href}
                          className="text-muted-foreground hover:text-primary transition-colors"
                        >
                          {info.value}
                        </a>
                      </div>
                    </div>
                  </Card>
                </ScrollAnimation>
              );
            })}
          </div>

          {/* Contact Form - Full width on mobile and tablet */}
          <div className="lg:col-span-2">
            <ScrollAnimation animation="fade-left">
              <Card className="p-6 md:p-8 lg:p-10">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium" htmlFor="name">
                        {t('Ваше имя', 'Your name')} *
                      </label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder={t('Иван Иванов', 'John Doe')}
                        className="h-12"
                        data-testid="input-name"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium" htmlFor="phone">
                        {t('Телефон', 'Phone')} *
                      </label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        placeholder="+7 (___) ___-__-__"
                        className="h-12"
                        data-testid="input-phone"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium" htmlFor="email">
                      Email *
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="example@email.com"
                      className="h-12"
                      data-testid="input-email"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium" htmlFor="message">
                      {t('Ваше сообщение', 'Your message')}
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={6}
                      placeholder={t(
                        'Расскажите о вашем проекте или задайте вопрос...',
                        'Tell us about your project or ask a question...'
                      )}
                      className="resize-none"
                      data-testid="input-message"
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full gradient-primary text-lg h-14 group"
                    disabled={mutation.isPending}
                    data-testid="button-submit-contact"
                  >
                    {mutation.isPending ? (
                      <>
                        <div className="h-5 w-5 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent mr-2" />
                        {t('Отправка...', 'Sending...')}
                      </>
                    ) : (
                      <>
                        {t('Отправить сообщение', 'Send Message')}
                        <Send className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                      </>
                    )}
                  </Button>
                </form>
              </Card>
            </ScrollAnimation>
          </div>
        </div>
      </div>
    </section>
  );
}
