import { Link } from 'react-router-dom'
import { FolderKanban, ClipboardList, MessageSquare, TrendingUp } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Skeleton } from '@/components/ui/skeleton'
import { cn } from '@/lib/utils'
import type { Project, ActivityItem } from '@/types'

const MOCK_PROJECTS: Project[] = [
  { id: '1', name: 'Riverside Residence', status: 'active', phase: 'Design Development', createdAt: '2025-01-15' },
  { id: '2', name: 'Office Tower Phase 2', status: 'active', phase: 'Construction Docs', createdAt: '2025-02-01' },
]
const MOCK_ACTIVITY: ActivityItem[] = [
  { id: '1', timestamp: '2025-02-17T10:00:00Z', actorId: 'u1', actorName: 'Jane Smith', action: 'approved', entityType: 'decision', entityId: 'd1', entityTitle: 'Kitchen finishes' },
  { id: '2', timestamp: '2025-02-17T09:30:00Z', actorId: 'u2', actorName: 'Client', action: 'commented on', entityType: 'decision', entityId: 'd2', entityTitle: 'Bathroom tile' },
]

export function DashboardOverviewPage() {
  const pendingCount: number = 5
  const isLoading = false

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Overview</h1>
        <p className="text-muted-foreground">Projects and priorities at a glance.</p>
      </div>

      {/* Pending approvals banner */}
      {pendingCount > 0 && (
        <Card className="border-accent/50 bg-accent/5">
          <CardContent className="flex flex-wrap items-center justify-between gap-4 py-4">
            <p className="font-medium text-foreground">
              You have {pendingCount} pending approval{pendingCount !== 1 ? 's' : ''}.
            </p>
            <Button asChild>
              <Link to="/dashboard/approvals">Review approvals</Link>
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Metric cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Active projects', value: MOCK_PROJECTS.length, icon: FolderKanban, trend: null },
          { label: 'Pending approvals', value: pendingCount, icon: ClipboardList, trend: '↑' },
          { label: 'Unread messages', value: 3, icon: MessageSquare, trend: null },
          { label: 'On track', value: '4/5', icon: TrendingUp, trend: null },
        ].map(({ label, value, icon: Icon }) => (
          <Card key={label} className="transition-shadow hover:shadow-card-hover">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{label}</CardTitle>
              <Icon className="h-5 w-5 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <Skeleton className="h-8 w-16" />
              ) : (
                <span className="text-2xl font-bold text-foreground">{value}</span>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Projects */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Projects</CardTitle>
            <Button variant="secondary" size="sm" asChild>
              <Link to="/dashboard/projects">View all</Link>
            </Button>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <Skeleton key={i} className="h-14 w-full" />
                ))}
              </div>
            ) : (
              <ul className="space-y-2">
                {MOCK_PROJECTS.map((p) => (
                  <li key={p.id}>
                    <Link
                      to={`/dashboard/projects/${p.id}`}
                      className={cn(
                        'flex items-center justify-between rounded-lg border border-border p-3 transition-colors hover:bg-muted/50'
                      )}
                    >
                      <span className="font-medium text-foreground">{p.name}</span>
                      <span className="text-sm text-muted-foreground">{p.phase}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
            <Button variant="outline" className="mt-4 w-full" asChild>
              <Link to="/dashboard/projects/new">Create project</Link>
            </Button>
          </CardContent>
        </Card>

        {/* Recent activity */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Recent activity</CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link to="/dashboard/decisions">View all</Link>
            </Button>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <Skeleton key={i} className="h-12 w-full" />
                ))}
              </div>
            ) : (
              <ul className="space-y-4">
                {MOCK_ACTIVITY.map((a) => (
                  <li key={a.id} className="flex gap-3">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="text-xs">
                        {a.actorName.slice(0, 2).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-foreground">
                        <span className="font-medium">{a.actorName}</span>{' '}
                        {a.action}{' '}
                        <Link to={`/dashboard/decisions/${a.entityId}`} className="text-primary hover:underline">
                          {a.entityTitle}
                        </Link>
                      </p>
                      <p className="text-xs text-muted-foreground">{new Date(a.timestamp).toLocaleString()}</p>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
