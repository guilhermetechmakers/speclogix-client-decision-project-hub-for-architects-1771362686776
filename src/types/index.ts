export interface User {
  id: string
  email: string
  fullName: string
  avatarUrl?: string
  role: 'admin' | 'pm' | 'designer' | 'client' | 'contractor'
}

export type DecisionStatus =
  | 'draft'
  | 'published'
  | 'pending'
  | 'approved'
  | 'rejected'
  | 'signed'

export interface DecisionOption {
  id: string
  title: string
  summary: string
  mediaUrl?: string
  costDelta?: number
  recommended?: boolean
}

export interface Decision {
  id: string
  projectId: string
  title: string
  summary: string
  status: DecisionStatus
  dueDate?: string
  options: DecisionOption[]
  selectedOptionId?: string
  createdAt: string
  updatedAt: string
}

export interface Project {
  id: string
  name: string
  description?: string
  status: 'active' | 'on_hold' | 'completed'
  phase?: string
  createdAt: string
}

export interface ActivityItem {
  id: string
  timestamp: string
  actorId: string
  actorName: string
  action: string
  entityType: 'decision' | 'task' | 'file' | 'meeting'
  entityId: string
  entityTitle?: string
}
