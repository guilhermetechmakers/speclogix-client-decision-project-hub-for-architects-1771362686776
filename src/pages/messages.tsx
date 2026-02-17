import { MessageSquare, Send } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'

export function MessagesPage() {
  return (
    <div className="space-y-8 animate-fade-in h-[calc(100vh-8rem)]">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Contextual messaging</h1>
        <p className="text-muted-foreground">Threaded communication tied to project entities.</p>
      </div>

      <Card className="flex flex-1 flex-col h-full min-h-[400px]">
        <CardContent className="flex flex-1 flex-col p-0">
          <div className="flex items-center gap-2 border-b border-border px-4 py-3">
            <MessageSquare className="h-5 w-5 text-primary" />
            <span className="font-medium">Context switcher: Project / Decision / Task</span>
          </div>
          <div className="flex-1 overflow-auto p-4 space-y-4">
            <div className="flex gap-3">
              <Avatar className="h-8 w-8">
                <AvatarFallback>JS</AvatarFallback>
              </Avatar>
              <div>
                <p className="text-sm font-medium">Jane Smith</p>
                <p className="text-sm text-muted-foreground">Thread view with mentions and notification controls.</p>
              </div>
            </div>
          </div>
          <div className="flex gap-2 border-t border-border p-4">
            <Input placeholder="Write a message…" className="flex-1" />
            <Button size="icon">
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
