import { useParams, Link } from 'react-router-dom'
import { ClipboardList, Users, FileText, Activity } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Skeleton } from '@/components/ui/skeleton'

const MOCK_PROJECT = {
  id: '1',
  name: 'Riverside Residence',
  description: 'Single-family residential with landscape integration.',
  status: 'active' as const,
  phase: 'Design Development',
  createdAt: '2025-01-15',
}
const MOCK_PHASES = ['Schematic', 'Design Development', 'Construction Docs', 'Bidding', 'CA']
const MOCK_ACTIVITY = [
  { id: '1', actor: 'Jane', action: 'approved Kitchen finishes', time: '2 hours ago' },
  { id: '2', actor: 'Client', action: 'commented on Bathroom tile', time: '5 hours ago' },
]

export function ProjectOverviewPage() {
  const { projectId } = useParams<{ projectId: string }>()
  const isLoading = false

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">{MOCK_PROJECT.name}</h1>
          <p className="text-muted-foreground">{MOCK_PROJECT.description}</p>
        </div>
        <div className="flex gap-2">
          <Button asChild>
            <Link to={`/dashboard/projects/${projectId}/decisions/new`}>New decision</Link>
          </Button>
          <Button variant="secondary" asChild>
            <Link to={`/dashboard/projects/${projectId}/decisions`}>Decision log</Link>
          </Button>
        </div>
      </div>

      {/* Phase timeline snapshot */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Phase timeline</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <Skeleton className="h-12 w-full" />
          ) : (
            <div className="flex flex-wrap gap-2">
              {MOCK_PHASES.map((phase) => (
                <div
                  key={phase}
                  className={`rounded-lg border px-4 py-2 text-sm font-medium ${
                    phase === MOCK_PROJECT.phase
                      ? 'border-primary bg-primary/10 text-primary'
                      : 'border-border text-muted-foreground'
                  }`}
                >
                  {phase}
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <Card className="transition-shadow hover:shadow-card-hover">
          <CardHeader className="flex flex-row items-center gap-2">
            <ClipboardList className="h-5 w-5 text-primary" />
            <CardTitle className="text-base">Decision log</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-foreground">12</p>
            <p className="text-sm text-muted-foreground">3 pending approval</p>
            <Button variant="link" className="mt-2 p-0 h-auto" asChild>
              <Link to={`/dashboard/projects/${projectId}/decisions`}>View all</Link>
            </Button>
          </CardContent>
        </Card>
        <Card className="transition-shadow hover:shadow-card-hover">
          <CardHeader className="flex flex-row items-center gap-2">
            <Users className="h-5 w-5 text-primary" />
            <CardTitle className="text-base">Team</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex -space-x-2">
              {['JS', 'AB', 'CD'].map((initials) => (
                <Avatar key={initials} className="h-8 w-8 border-2 border-card">
                  <AvatarFallback className="text-xs">{initials}</AvatarFallback>
                </Avatar>
              ))}
            </div>
            <Button variant="link" className="mt-2 p-0 h-auto" asChild>
              <Link to={`/dashboard/projects/${projectId}/team`}>Manage team</Link>
            </Button>
          </CardContent>
        </Card>
        <Card className="transition-shadow hover:shadow-card-hover">
          <CardHeader className="flex flex-row items-center gap-2">
            <FileText className="h-5 w-5 text-primary" />
            <CardTitle className="text-base">Files</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-foreground">24</p>
            <p className="text-sm text-muted-foreground">Drawings & docs</p>
            <Button variant="link" className="mt-2 p-0 h-auto" asChild>
              <Link to={`/dashboard/projects/${projectId}/files`}>Open folder</Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center gap-2">
          <Activity className="h-5 w-5 text-primary" />
          <CardTitle className="text-base">Activity feed</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-4">
            {MOCK_ACTIVITY.map((a) => (
              <li key={a.id} className="flex gap-3 text-sm">
                <Avatar className="h-8 w-8">
                  <AvatarFallback className="text-xs">{a.actor.slice(0, 2)}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-foreground"><span className="font-medium">{a.actor}</span> {a.action}</p>
                  <p className="text-muted-foreground text-xs">{a.time}</p>
                </div>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  )
}
