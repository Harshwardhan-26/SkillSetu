'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Check } from 'lucide-react';

const pricingPlans = [
  {
    name: 'Starter',
    description: 'Perfect for beginners',
    price: 'Free',
    monthlyPrice: 0,
    features: [
      'Access to 5 beginner courses',
      'Community forums',
      'Certificate of completion',
      'Mobile app access',
      'Email support (48h response)',
    ],
    notIncluded: [
      'Advanced courses',
      'Mentorship access',
      'Project feedback',
      'Priority support',
      'Custom learning paths',
    ],
    highlighted: false,
  },
  {
    name: 'Pro',
    description: 'For serious learners',
    price: '$7',
    monthlyPrice: 7,
    period: '/month',
    features: [
      'All Starter features',
      'Unlimited course access',
      '2 mentorship sessions/month',
      'Project review & feedback',
      'Priority email support (4h response)',
      'Personal learning dashboard',
      'Advanced certificates',
      'Skill assessments & tracking',
    ],
    notIncluded: [
      'Job placement guarantee',
      'Career coaching',
      'Corporate training',
    ],
    highlighted: true,
  },
  {
    name: 'Enterprise',
    description: 'For teams & organizations',
    price: 'Custom',
    monthlyPrice: 99,
    period: '/month',
    features: [
      'All Pro features',
      'Unlimited mentorship',
      'Dedicated account manager',
      'Custom curriculum design',
      '24/7 priority support',
      'SSO & advanced security',
      'Team analytics & reporting',
      'Corporate training certification',
      'API access for integrations',
    ],
    notIncluded: [],
    highlighted: false,
  },
];

export default function PricingPage() {
  return (
    <div className="p-6 space-y-12">
      {/* Header */}
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold text-foreground">Simple, Transparent Pricing</h1>
        <p className="text-lg text-muted-foreground">
          Choose the perfect plan for your learning journey. Upgrade or downgrade anytime.
        </p>
      </div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {pricingPlans.map((plan) => (
          <Card 
            key={plan.name} 
            className={`relative flex flex-col ${
              plan.highlighted 
                ? 'border-primary shadow-lg scale-105 md:scale-100' 
                : 'border-border'
            }`}
          >
            {/* Popular Badge */}
            {plan.highlighted && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <span className="bg-primary text-primary-foreground text-xs font-semibold px-3 py-1 rounded-full">
                  Most Popular
                </span>
              </div>
            )}

            <CardHeader className="space-y-2">
              <CardTitle className="text-2xl">{plan.name}</CardTitle>
              <CardDescription>{plan.description}</CardDescription>
            </CardHeader>

            <CardContent className="flex-1 space-y-6 flex flex-col">
              {/* Price */}
              <div className="space-y-1">
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-foreground">{plan.price}</span>
                  <span className="text-muted-foreground text-sm">{plan.period}</span>
                </div>
                {plan.monthlyPrice > 0 && (
                  <p className="text-xs text-muted-foreground">
                    Billed monthly, cancel anytime
                  </p>
                )}
              </div>

              {/* CTA Button */}
              <Link href="/login" className="w-full">
                <Button
                  className={`w-full h-11 ${
                    plan.highlighted
                      ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                      : 'bg-muted text-foreground hover:bg-muted/80'
                  }`}
                >
                  {plan.monthlyPrice === 0 ? 'Get Started' : 'Upgrade Now'}
                </Button>
              </Link>

              {/* Features */}
              <div className="space-y-3 flex-1">
                <p className="text-sm font-semibold text-foreground">What's included:</p>
                <div className="space-y-3">
                  {plan.features.map((feature) => (
                    <div key={feature} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-foreground">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Not Included */}
                {plan.notIncluded.length > 0 && (
                  <div className="space-y-3 pt-4 border-t border-border">
                    <p className="text-xs text-muted-foreground font-medium">Not included:</p>
                    {plan.notIncluded.map((feature) => (
                      <div key={feature} className="flex items-start gap-3">
                        <span className="text-muted-foreground text-xs">✕</span>
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* FAQ Section */}
      <div className="max-w-2xl mx-auto space-y-8">
        <h2 className="text-3xl font-bold text-foreground text-center">Frequently Asked Questions</h2>

        <div className="space-y-4">
          {[
            {
              q: 'Can I change my plan anytime?',
              a: 'Yes! You can upgrade or downgrade your plan at any time. Changes take effect immediately, and we\'ll prorate your billing.',
            },
            {
              q: 'Is there a free trial for Pro?',
              a: 'Yes, we offer a 7-day free trial for the Pro plan. No credit card required to start.',
            },
            {
              q: 'What payment methods do you accept?',
              a: 'We accept all major credit cards (Visa, Mastercard, American Express), PayPal, and Apple Pay.',
            },
            {
              q: 'Do I get a refund if I cancel?',
              a: 'We offer a 30-day money-back guarantee if you\'re not satisfied. After that, you can cancel anytime with no penalties.',
            },
            {
              q: 'Can I purchase multiple seats for my team?',
              a: 'Yes! For teams of 5+, we offer discounted group plans. Contact our sales team for enterprise pricing.',
            },
            {
              q: 'What if I need more mentorship sessions?',
              a: 'Pro members can purchase additional mentorship sessions at $30/session. Enterprise members have unlimited access.',
            },
          ].map((faq, index) => (
            <div key={index} className="border border-border rounded-lg p-4 space-y-2">
              <h3 className="font-semibold text-foreground">{faq.q}</h3>
              <p className="text-muted-foreground text-sm">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg border border-primary/20 p-8 text-center space-y-4 max-w-2xl mx-auto">
        <h3 className="text-2xl font-bold text-foreground">Ready to upgrade your learning?</h3>
        <p className="text-muted-foreground">Join thousands of learners who are advancing their careers with SkillSetu.</p>
        <Link href="/login">
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90 h-11">
            Start Your Free Trial
          </Button>
        </Link>
      </div>
    </div>
  );
}
