import { BookOpen, ListTodo, MessageCircle } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export function HelpPage() {
  return (
    <div className="py-24 px-4">
      <div className="container mx-auto max-w-4xl">
        <h1 className="text-3xl font-bold text-center text-foreground mb-4">Help & support</h1>
        <p className="text-center text-muted-foreground mb-16">KB, onboarding checklist, tickets, chat widget.</p>
        <div className="grid gap-6 sm:grid-cols-3">
          <Card className="transition-shadow hover:shadow-card-hover">
            <CardContent className="pt-6">
              <BookOpen className="h-10 w-10 text-primary mb-4" />
              <h2 className="font-semibold text-foreground mb-2">Knowledge base</h2>
              <p className="text-sm text-muted-foreground mb-4">Guides and FAQs.</p>
              <Button variant="outline" size="sm">Browse</Button>
            </CardContent>
          </Card>
          <Card className="transition-shadow hover:shadow-card-hover">
            <CardContent className="pt-6">
              <ListTodo className="h-10 w-10 text-primary mb-4" />
              <h2 className="font-semibold text-foreground mb-2">Onboarding checklist</h2>
              <p className="text-sm text-muted-foreground mb-4">Get started step by step.</p>
              <Button variant="outline" size="sm">Start</Button>
            </CardContent>
          </Card>
          <Card className="transition-shadow hover:shadow-card-hover">
            <CardContent className="pt-6">
              <MessageCircle className="h-10 w-10 text-primary mb-4" />
              <h2 className="font-semibold text-foreground mb-2">Contact support</h2>
              <p className="text-sm text-muted-foreground mb-4">Open a ticket or chat.</p>
              <Button variant="outline" size="sm">Contact</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
