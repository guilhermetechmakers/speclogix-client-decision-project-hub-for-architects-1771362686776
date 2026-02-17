import { Users, CreditCard, Shield, FileText } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export function AdminDashboardPage() {
  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Admin dashboard</h1>
        <p className="text-muted-foreground">Firm-level controls: users, billing, security, templates, audits.</p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { title: 'User management', icon: Users, desc: 'Invite team, roles, 2FA' },
          { title: 'Billing', icon: CreditCard, desc: 'Stripe, seats, invoices' },
          { title: 'SSO config', icon: Shield, desc: 'SAML/OAuth2' },
          { title: 'Audit logs', icon: FileText, desc: 'Compliance and history' },
        ].map(({ title, icon: Icon, desc }) => (
          <Card key={title} className="transition-shadow hover:shadow-card-hover">
            <CardHeader className="flex flex-row items-center gap-2">
              <Icon className="h-5 w-5 text-primary" />
              <CardTitle className="text-base">{title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{desc}</p>
              <Button variant="secondary" size="sm" className="mt-4">Open</Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
