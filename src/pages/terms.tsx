import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export function TermsPage() {
  return (
    <div className="py-16 px-4">
      <div className="container mx-auto max-w-3xl prose prose-slate dark:prose-invert">
        <h1 className="text-3xl font-bold text-foreground">Terms of service</h1>
        <p className="text-muted-foreground">Contractual terms and acceptance flow.</p>
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Agreement</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              By using SpecLogix you agree to these terms. Acceptance is recorded at signup.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
