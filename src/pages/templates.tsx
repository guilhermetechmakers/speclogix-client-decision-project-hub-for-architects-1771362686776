import { Link } from 'react-router-dom'
import { Layers, Plus } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export function TemplatesPage() {
  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Templates & workflow library</h1>
          <p className="text-muted-foreground">Reusable project patterns for faster setup.</p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          New template
        </Button>
      </div>

      <Card className="flex flex-col items-center justify-center py-16">
        <Layers className="h-12 w-12 text-muted-foreground mb-4" />
        <p className="text-muted-foreground text-center max-w-md">Template catalog, editor, apply modal, versioning.</p>
        <Button className="mt-4" asChild>
          <Link to="/dashboard/projects/new">Apply template to new project</Link>
        </Button>
      </Card>
    </div>
  )
}
