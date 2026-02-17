import { Link } from 'react-router-dom'
import { Plus } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { cn } from '@/lib/utils'
import type { Project } from '@/types'

const MOCK_PROJECTS: Project[] = [
  { id: '1', name: 'Riverside Residence', status: 'active', phase: 'Design Development', createdAt: '2025-01-15' },
  { id: '2', name: 'Office Tower Phase 2', status: 'active', phase: 'Construction Docs', createdAt: '2025-02-01' },
  { id: '3', name: 'Historic Renovation', status: 'on_hold', phase: 'Schematic', createdAt: '2024-11-20' },
]

export function ProjectsListPage() {
  const isLoading = false

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Projects</h1>
          <p className="text-muted-foreground">Manage and open projects.</p>
        </div>
        <Button asChild>
          <Link to="/dashboard/projects/new">
            <Plus className="mr-2 h-4 w-4" />
            Create project
          </Link>
        </Button>
      </div>

      {isLoading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-40 rounded-lg" />
          ))}
        </div>
      ) : MOCK_PROJECTS.length === 0 ? (
        <Card className="flex flex-col items-center justify-center py-16">
          <CardContent className="text-center">
            <p className="text-muted-foreground">No projects yet.</p>
            <Button className="mt-4" asChild>
              <Link to="/dashboard/projects/new">Create your first project</Link>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {MOCK_PROJECTS.map((p) => (
            <Link key={p.id} to={`/dashboard/projects/${p.id}`}>
              <Card className="h-full transition-all duration-300 hover:shadow-card-hover hover:-translate-y-0.5">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-foreground">{p.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{p.phase ?? p.status}</p>
                  <span
                    className={cn(
                      'mt-2 inline-block rounded-full px-2 py-0.5 text-xs font-medium',
                      p.status === 'active' && 'bg-success/20 text-success',
                      p.status === 'on_hold' && 'bg-warning/20 text-warning',
                      p.status === 'completed' && 'bg-muted text-muted-foreground'
                    )}
                  >
                    {p.status}
                  </span>
                </CardContent>
              </Card>
            </Link>
          ))}
          <Card className="flex flex-col items-center justify-center border-dashed bg-muted/20 min-h-[160px]">
            <CardContent className="flex flex-col items-center justify-center py-8">
              <Plus className="h-10 w-10 text-muted-foreground mb-2" />
              <Button variant="secondary" asChild>
                <Link to="/dashboard/projects/new">New project</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
