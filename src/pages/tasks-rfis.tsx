import { CheckSquare, Plus } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export function TasksRfisPage() {
  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Tasks & RFIs</h1>
          <p className="text-muted-foreground">Track tasks and RFIs tied to project items.</p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          New task
        </Button>
      </div>

      <Card className="flex flex-col items-center justify-center py-16">
        <CheckSquare className="h-12 w-12 text-muted-foreground mb-4" />
        <p className="text-muted-foreground">Kanban/list, RFI form, task detail, escalation rules.</p>
        <Button variant="secondary" className="mt-4">Add task</Button>
      </Card>
    </div>
  )
}
