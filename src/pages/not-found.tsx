import { Link } from 'react-router-dom'
import { FileQuestion } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function NotFoundPage() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center px-4">
      <FileQuestion className="h-24 w-24 text-muted-foreground mb-6" />
      <h1 className="text-3xl font-bold text-foreground">Page not found</h1>
      <p className="mt-2 text-muted-foreground text-center max-w-md">
        The page you’re looking for doesn’t exist or was moved.
      </p>
      <Button className="mt-8" asChild>
        <Link to="/">Go home</Link>
      </Button>
    </div>
  )
}
