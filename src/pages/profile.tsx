import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'

const schema = z.object({
  fullName: z.string().min(2),
  email: z.string().email(),
  timezone: z.string().min(1),
})

type FormData = z.infer<typeof schema>

export function ProfilePage() {
  const { register, handleSubmit, formState: { isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { fullName: 'Jane Smith', email: 'jane@firm.com', timezone: 'America/New_York' },
  })

  return (
    <div className="space-y-8 animate-fade-in max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Profile</h1>
        <p className="text-muted-foreground">Personal settings and security.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Profile</CardTitle>
          <CardDescription>Update your name and email.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-6 sm:flex-row sm:items-start">
          <Avatar className="h-20 w-20">
            <AvatarFallback className="text-lg">JS</AvatarFallback>
          </Avatar>
          <form onSubmit={handleSubmit(() => {})} className="flex-1 space-y-4">
            <div className="space-y-2">
              <Label htmlFor="fullName">Full name</Label>
              <Input id="fullName" {...register('fullName')} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" {...register('email')} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="timezone">Timezone</Label>
              <Input id="timezone" {...register('timezone')} />
            </div>
            <Button type="submit" disabled={isSubmitting}>Save changes</Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Security</CardTitle>
          <CardDescription>Change password, 2FA, connected accounts.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button variant="secondary">Change password</Button>
          <Button variant="outline">Two-factor authentication</Button>
        </CardContent>
      </Card>
    </div>
  )
}
