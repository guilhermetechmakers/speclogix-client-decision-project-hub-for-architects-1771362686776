import { useParams, Link } from 'react-router-dom'
import { MessageSquare, Check, RotateCcw } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import type { Decision, DecisionOption } from '@/types'

const MOCK_DECISION: Decision = {
  id: '1',
  projectId: '1',
  title: 'Kitchen finishes',
  summary: 'Countertop and cabinet material selection for main kitchen.',
  status: 'pending',
  dueDate: '2025-02-20',
  options: [
    { id: 'o1', title: 'Option A', summary: 'Quartz counter, white shaker', costDelta: 0, recommended: true },
    { id: 'o2', title: 'Option B', summary: 'Granite, custom stain', costDelta: 2500, recommended: false },
  ],
  createdAt: '2025-02-10T00:00:00Z',
  updatedAt: '2025-02-10T00:00:00Z',
}

export function DecisionDetailPage() {
  useParams<{ decisionId: string }>()

  return (
    <div className="space-y-8 animate-fade-in max-w-5xl mx-auto">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Link to="/dashboard/decisions" className="text-sm text-primary hover:underline mb-2 inline-block">
            ← Decision log
          </Link>
          <h1 className="text-2xl font-bold text-foreground">{MOCK_DECISION.title}</h1>
          <p className="text-muted-foreground">{MOCK_DECISION.summary}</p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" size="sm">
            <MessageSquare className="mr-2 h-4 w-4" />
            Comment
          </Button>
          <Button size="sm">
            <Check className="mr-2 h-4 w-4" />
            Approve
          </Button>
          <Button variant="outline" size="sm">
            <RotateCcw className="mr-2 h-4 w-4" />
            Request changes
          </Button>
        </div>
      </div>

      {/* Comparison: side-by-side options */}
      <div className="grid gap-6 sm:grid-cols-2">
        {MOCK_DECISION.options.map((opt: DecisionOption) => (
          <Card
            key={opt.id}
            className={cn(
              'overflow-hidden transition-all duration-300 hover:shadow-card-hover',
              opt.recommended && 'ring-2 ring-primary'
            )}
          >
            <div className="aspect-video bg-muted" />
            <CardHeader className="flex flex-row items-start justify-between gap-2">
              <CardTitle className="text-lg">{opt.title}</CardTitle>
              {opt.recommended && (
                <span className="rounded-full bg-primary px-2 py-0.5 text-xs font-medium text-primary-foreground">
                  Recommended
                </span>
              )}
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{opt.summary}</p>
              {opt.costDelta != null && (
                <p className="mt-2 text-sm font-medium text-foreground">
                  Cost impact: {opt.costDelta === 0 ? 'No change' : `+$${opt.costDelta.toLocaleString()}`}
                </p>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Cost ribbon */}
      <Card className="border-primary/30 bg-primary/5">
        <CardContent className="flex flex-wrap items-center justify-between gap-4 py-4">
          <span className="font-medium text-foreground">Cost impact summary</span>
          <span className="text-muted-foreground">Recommended option has no additional cost.</span>
        </CardContent>
      </Card>

      {/* Comment thread placeholder */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Comments</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">No comments yet. Use contextual messaging tied to this decision.</p>
        </CardContent>
      </Card>
    </div>
  )
}
