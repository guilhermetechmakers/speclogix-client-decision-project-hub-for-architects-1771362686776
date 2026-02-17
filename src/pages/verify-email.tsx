import { Link } from 'react-router-dom'
import { Mail } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export function VerifyEmailPage() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <Card className="w-full max-w-md border-border shadow-card">
        <CardHeader>
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
            <Mail className="h-6 w-6 text-primary" />
          </div>
          <CardTitle className="text-center text-xl">Check your email</CardTitle>
          <CardDescription className="text-center">
            We sent a verification link. Click it to activate your account.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button asChild className="w-full">
            <Link to="/login">Back to log in</Link>
          </Button>
          <p className="text-center text-sm text-muted-foreground">
            Didn’t receive it? <button type="button" className="text-primary hover:underline">Resend</button>
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
