import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Filter, LayoutGrid, List } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Skeleton } from '@/components/ui/skeleton'
import { cn } from '@/lib/utils'
import type { Decision, DecisionStatus } from '@/types'

const MOCK_DECISIONS: Decision[] = [
  {
    id: '1',
    projectId: '1',
    title: 'Kitchen finishes',
    summary: 'Countertop and cabinet material selection.',
    status: 'pending',
    dueDate: '2025-02-20',
    options: [],
    createdAt: '2025-02-10T00:00:00Z',
    updatedAt: '2025-02-10T00:00:00Z',
  },
  {
    id: '2',
    projectId: '1',
    title: 'Bathroom tile',
    summary: 'Floor and wall tile options.',
    status: 'approved',
    options: [],
    createdAt: '2025-02-08T00:00:00Z',
    updatedAt: '2025-02-15T00:00:00Z',
  },
]

const STATUS_COLORS: Record<DecisionStatus, string> = {
  draft: 'bg-muted text-muted-foreground',
  published: 'bg-primary/20 text-primary',
  pending: 'bg-accent/20 text-accent-foreground',
  approved: 'bg-success/20 text-success',
  rejected: 'bg-destructive/20 text-destructive',
  signed: 'bg-success/20 text-success',
}

export function DecisionLogPage() {
  const [view, setView] = useState<'grid' | 'list'>('grid')
  const [search, setSearch] = useState('')
  const isLoading = false
  const decisions = MOCK_DECISIONS.filter(
    (d) => !search || d.title.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Decision log</h1>
          <p className="text-muted-foreground">Publish and track client decisions.</p>
        </div>
        <Button asChild>
          <Link to="/dashboard/decisions/new">
            <Plus className="mr-2 h-4 w-4" />
            Create decision
          </Link>
        </Button>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <div className="relative flex-1 min-w-[200px]">
          <Input
            placeholder="Search decisions..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
          <Filter className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        </div>
        <div className="flex rounded-lg border border-border p-1">
          <button
            type="button"
            onClick={() => setView('grid')}
            className={cn(
              'rounded-md p-2 transition-colors',
              view === 'grid' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
            )}
            aria-label="Grid view"
          >
            <LayoutGrid className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setView('list')}
            className={cn(
              'rounded-md p-2 transition-colors',
              view === 'list' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
            )}
            aria-label="List view"
          >
            <List className="h-4 w-4" />
          </button>
        </div>
      </div>

      {isLoading ? (
        <div className={cn(view === 'grid' ? 'grid gap-4 sm:grid-cols-2 lg:grid-cols-3' : 'space-y-2')}>
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className={cn(view === 'grid' ? 'h-48' : 'h-20')} />
          ))}
        </div>
      ) : decisions.length === 0 ? (
        <Card className="flex flex-col items-center justify-center py-16">
          <CardContent className="text-center">
            <p className="text-muted-foreground">No decisions match your filters.</p>
            <Button className="mt-4" asChild>
              <Link to="/dashboard/decisions/new">Create decision</Link>
            </Button>
          </CardContent>
        </Card>
      ) : view === 'grid' ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {decisions.map((d) => (
            <Link key={d.id} to={`/dashboard/decisions/${d.id}`}>
              <Card className="h-full transition-all duration-300 hover:shadow-card-hover hover:-translate-y-0.5">
                <CardContent className="p-6">
                  <div className="aspect-video rounded-md bg-muted mb-4" />
                  <h3 className="font-semibold text-foreground">{d.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{d.summary}</p>
                  <div className="mt-3 flex items-center justify-between">
                    <span className={cn('rounded-full px-2 py-0.5 text-xs font-medium', STATUS_COLORS[d.status])}>
                      {d.status}
                    </span>
                    {d.dueDate && (
                      <span className="text-xs text-muted-foreground">Due {new Date(d.dueDate).toLocaleDateString()}</span>
                    )}
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="p-0">
            <ul className="divide-y divide-border">
              {decisions.map((d) => (
                <li key={d.id}>
                  <Link
                    to={`/dashboard/decisions/${d.id}`}
                    className="flex flex-wrap items-center justify-between gap-4 px-6 py-4 transition-colors hover:bg-muted/50"
                  >
                    <div>
                      <h3 className="font-medium text-foreground">{d.title}</h3>
                      <p className="text-sm text-muted-foreground">{d.summary}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className={cn('rounded-full px-2 py-0.5 text-xs font-medium', STATUS_COLORS[d.status])}>
                        {d.status}
                      </span>
                      {d.dueDate && (
                        <span className="text-sm text-muted-foreground">{new Date(d.dueDate).toLocaleDateString()}</span>
                      )}
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
