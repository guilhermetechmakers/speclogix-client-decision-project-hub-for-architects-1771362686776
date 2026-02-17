import { Link } from 'react-router-dom'
import { AlertTriangle } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function ErrorPage() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center px-4">
      <AlertTriangle className="h-24 w-24 text-destructive mb-6" />
      <h1 className="text-3xl font-bold text-foreground">Something went wrong</h1>
      <p className="mt-2 text-muted-foreground text-center max-w-md">
        An error occurred. Please try again or contact support.
      </p>
      <Button className="mt-8" asChild>
        <Link to="/">Go home</Link>
      </Button>
    </div>
  )
}
