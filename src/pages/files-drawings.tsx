import { useState } from 'react'
import { FolderOpen, FileText, Upload } from 'lucide-react'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Skeleton } from '@/components/ui/skeleton'

const MOCK_FOLDERS = [{ id: '1', name: 'Drawings' }, { id: '2', name: 'Specs' }]
const MOCK_FILES = [
  { id: '1', name: 'A-101 Floor Plan.pdf', updated: '2025-02-15' },
  { id: '2', name: 'S-001 Outline Spec.pdf', updated: '2025-02-10' },
]

export function FilesDrawingsPage() {
  const [search, setSearch] = useState('')
  const isLoading = false

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Files & drawings</h1>
          <p className="text-muted-foreground">Repository with previews and versioning.</p>
        </div>
        <Button>
          <Upload className="mr-2 h-4 w-4" />
          Upload
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-4">
        <Card className="lg:col-span-1">
          <CardHeader className="pb-2">
            <h2 className="text-sm font-medium text-foreground">Folders</h2>
          </CardHeader>
          <CardContent className="pt-0">
            {isLoading ? (
              <Skeleton className="h-10 w-full" />
            ) : (
              <ul className="space-y-1">
                {MOCK_FOLDERS.map((f) => (
                  <li key={f.id}>
                    <button
                      type="button"
                      className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm hover:bg-muted"
                    >
                      <FolderOpen className="h-4 w-4 text-muted-foreground" />
                      {f.name}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
        <div className="lg:col-span-3 space-y-4">
          <Input
            placeholder="Search files..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="max-w-sm"
          />
          {isLoading ? (
            <div className="space-y-2">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-12 w-full" />
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="p-0">
                <ul className="divide-y divide-border">
                  {MOCK_FILES.map((f) => (
                    <li
                      key={f.id}
                      className="flex items-center gap-4 px-6 py-3 transition-colors hover:bg-muted/50"
                    >
                      <FileText className="h-5 w-5 text-muted-foreground" />
                      <span className="flex-1 font-medium text-foreground">{f.name}</span>
                      <span className="text-sm text-muted-foreground">{f.updated}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
