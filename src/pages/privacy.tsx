import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export function PrivacyPage() {
  return (
    <div className="py-16 px-4">
      <div className="container mx-auto max-w-3xl prose prose-slate dark:prose-invert">
        <h1 className="text-3xl font-bold text-foreground">Privacy policy</h1>
        <p className="text-muted-foreground">Legal disclosures. Export/delete data CTA, acceptance flow.</p>
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Your data</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">
              You can export or delete your data from account settings. For requests, contact privacy@speclogix.example.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
