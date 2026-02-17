import { Link } from 'react-router-dom'
import { PenLine } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export function ApprovalsPage() {
  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Approvals & e-signatures</h1>
        <p className="text-muted-foreground">Capture approvals and signatures with audit evidence.</p>
      </div>

      <Card className="flex flex-col items-center justify-center py-16">
        <PenLine className="h-12 w-12 text-muted-foreground mb-4" />
        <p className="text-muted-foreground">Workflow configurator, approvals inbox, e-sign UI, signed archive.</p>
        <Button className="mt-4" asChild>
          <Link to="/dashboard/decisions">View decisions pending approval</Link>
        </Button>
      </Card>
    </div>
  )
}
