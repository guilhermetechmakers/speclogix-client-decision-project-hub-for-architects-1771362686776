import { Calendar, Plus } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export function MeetingsPage() {
  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Meetings & agendas</h1>
          <p className="text-muted-foreground">Plan meetings and convert outcomes to actions.</p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          New meeting
        </Button>
      </div>

      <Card>
        <CardContent className="flex flex-col items-center justify-center py-16">
          <Calendar className="h-12 w-12 text-muted-foreground mb-4" />
          <p className="text-muted-foreground">Agenda builder, meeting list, minutes & actions panel.</p>
          <Button variant="secondary" className="mt-4">Create agenda</Button>
        </CardContent>
      </Card>
    </div>
  )
}
