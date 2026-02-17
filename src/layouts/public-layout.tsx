import { Link, Outlet } from 'react-router-dom'
import { Button } from '@/components/ui/button'

export function PublicLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <header className="sticky top-0 z-10 border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80">
        <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
          <Link to="/" className="text-xl font-semibold text-primary">
            SpecLogix
          </Link>
          <nav className="flex items-center gap-4">
            <Link to="/pricing" className="text-sm font-medium text-muted-foreground hover:text-foreground">
              Pricing
            </Link>
            <Link to="/help" className="text-sm font-medium text-muted-foreground hover:text-foreground">
              Help
            </Link>
            <Link to="/login">
              <Button variant="secondary">Log in</Button>
            </Link>
            <Link to="/signup">
              <Button>Start free trial</Button>
            </Link>
          </nav>
        </div>
      </header>
      <main className="flex-1">
        <Outlet />
      </main>
      <footer className="border-t border-border bg-muted/30 py-12">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="flex flex-col gap-6 md:flex-row md:justify-between">
            <div>
              <span className="font-semibold text-primary">SpecLogix</span>
              <p className="mt-2 text-sm text-muted-foreground">
                Client decision & project hub for architects.
              </p>
            </div>
            <div className="flex gap-8">
              <Link to="/privacy" className="text-sm text-muted-foreground hover:text-foreground">
                Privacy
              </Link>
              <Link to="/terms" className="text-sm text-muted-foreground hover:text-foreground">
                Terms
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
