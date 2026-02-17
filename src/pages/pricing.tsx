import { Link } from 'react-router-dom'
import { Check } from 'lucide-react'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

const PLANS = [
  { name: 'Starter', price: '$29', period: '/seat/mo', features: ['5 projects', 'Decision log', 'Client portal'], cta: 'Start free trial' },
  { name: 'Professional', price: '$79', period: '/seat/mo', features: ['Unlimited projects', 'Templates', 'E-signatures', 'Reports'], cta: 'Start free trial', highlighted: true },
  { name: 'Enterprise', price: 'Custom', period: '', features: ['SSO', 'Dedicated support', 'SLA'], cta: 'Contact sales' },
]

export function PricingPage() {
  return (
    <div className="py-24 px-4">
      <div className="container mx-auto max-w-6xl">
        <h1 className="text-3xl font-bold text-center text-foreground mb-4">Pricing</h1>
        <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-16">Tier matrix, checkout form, enterprise contact.</p>
        <div className="grid gap-8 md:grid-cols-3">
          {PLANS.map((plan) => (
            <Card
              key={plan.name}
              className={plan.highlighted ? 'border-primary shadow-lg' : ''}
            >
              <CardHeader>
                <h2 className="text-xl font-semibold text-foreground">{plan.name}</h2>
                <p className="text-3xl font-bold text-foreground">{plan.price}<span className="text-base font-normal text-muted-foreground">{plan.period}</span></p>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-2">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm">
                      <Check className="h-4 w-4 text-primary shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Button className="w-full" variant={plan.highlighted ? 'primary' : 'secondary'} asChild>
                  <Link to="/signup">{plan.cta}</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
