import { Link } from 'react-router-dom'
import { ClipboardList, Calendar, Users, Layers, BarChart3 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { cn } from '@/lib/utils'

const FEATURES = [
  {
    title: 'Decision Log',
    description: 'Visual comparison cards with media and cost impact. Clients approve or request changes inline.',
    icon: ClipboardList,
  },
  {
    title: 'Phase Timeline',
    description: 'Interactive phase-based timelines with templates to accelerate project setup.',
    icon: Calendar,
  },
  {
    title: 'Client Portal',
    description: 'Magic links, simplified UX, and weekly summaries to drive client engagement.',
    icon: Users,
  },
  {
    title: 'Templates',
    description: 'Reusable project patterns for consistency and faster delivery.',
    icon: Layers,
  },
  {
    title: 'Reporting',
    description: 'Visibility into project health, pending approvals, and exportable records.',
    icon: BarChart3,
  },
]

export function LandingPage() {
  return (
    <div className="relative overflow-hidden">
      {/* Hero: animated gradient background */}
      <section className="relative min-h-[85vh] flex flex-col items-center justify-center px-4 py-24">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5 animate-fade-in" />
        <div className="absolute top-20 left-10 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute bottom-20 right-10 h-96 w-96 rounded-full bg-accent/10 blur-3xl" />
        <div className="container relative z-10 mx-auto max-w-5xl text-center">
          <h1 className="text-hero font-bold tracking-tight text-foreground animate-fade-in-up">
            Client decisions,
            <span className="block bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent">
              one source of truth
            </span>
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-lg text-muted-foreground leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            SpecLogix keeps every client choice, approval, and deliverable organized—from kickoff to handover. Reduce scope creep and miscommunication with visual decision cards and legal-grade audit trails.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <Link to="/signup">
              <Button size="lg" className="min-w-[160px] shadow-lg hover:shadow-glow">
                Start free trial
              </Button>
            </Link>
            <Link to="/login">
              <Button size="lg" variant="secondary" className="min-w-[160px]">
                Request demo
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Feature cards - bento-style grid */}
      <section className="container mx-auto max-w-7xl px-4 py-24">
        <h2 className="text-3xl font-bold text-center text-foreground mb-4">
          Built for architecture firms
        </h2>
        <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-16">
          Centralize decisions, timelines, and communication so nothing falls through the cracks.
        </p>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature, i) => (
            <Card
              key={feature.title}
              className={cn(
                'overflow-hidden transition-all duration-300 hover:shadow-card-hover hover:-translate-y-0.5',
                i === 0 && 'sm:col-span-2 lg:col-span-1'
              )}
            >
              <CardContent className="p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary mb-4">
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold text-foreground">{feature.title}</h3>
                <p className="mt-2 text-muted-foreground leading-relaxed">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="border-t border-border bg-muted/30 py-24">
        <div className="container mx-auto max-w-7xl px-4">
          <h2 className="text-3xl font-bold text-center text-foreground mb-4">
            How it works
          </h2>
          <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-16">
            Create decisions, get client sign-off, and keep an immutable record—all in one place.
          </p>
          <div className="grid gap-8 md:grid-cols-3">
            {[
              { step: 1, title: 'Create decision cards', body: 'Upload options, media, and cost impacts. Set recommended option and assign approver.' },
              { step: 2, title: 'Client reviews & approves', body: 'Clients open magic links, compare options, comment, and approve or request changes.' },
              { step: 3, title: 'Audit trail & handover', body: 'E-sign capture, version history, and exportable signed PDFs for legal-grade records.' },
            ].map(({ step, title, body }) => (
              <div key={step} className="text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">
                  {step}
                </div>
                <h3 className="mt-4 text-lg font-semibold text-foreground">{title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="container mx-auto max-w-3xl px-4 text-center">
          <h2 className="text-3xl font-bold text-foreground">
            Ready to streamline client decisions?
          </h2>
          <p className="mt-4 text-muted-foreground">
            Join architecture firms using SpecLogix to reduce disputes and deliver on time.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link to="/signup">
              <Button size="lg">Start free trial</Button>
            </Link>
            <Link to="/pricing">
              <Button size="lg" variant="secondary">View pricing</Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
