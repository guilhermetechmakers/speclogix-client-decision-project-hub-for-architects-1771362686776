import { createBrowserRouter, Navigate } from 'react-router-dom'
import { PublicLayout } from '@/layouts/public-layout'
import { DashboardLayout } from '@/layouts/dashboard-layout'
import { LandingPage } from '@/pages/landing'
import { LoginPage } from '@/pages/login'
import { SignupPage } from '@/pages/signup'
import { VerifyEmailPage } from '@/pages/verify-email'
import { ForgotPasswordPage } from '@/pages/forgot-password'
import { DashboardOverviewPage } from '@/pages/dashboard-overview'
import { ProjectsListPage } from '@/pages/projects-list'
import { ProjectOverviewPage } from '@/pages/project-overview'
import { DecisionLogPage } from '@/pages/decision-log'
import { DecisionDetailPage } from '@/pages/decision-detail'
import { FilesDrawingsPage } from '@/pages/files-drawings'
import { MessagesPage } from '@/pages/messages'
import { MeetingsPage } from '@/pages/meetings'
import { TemplatesPage } from '@/pages/templates'
import { TasksRfisPage } from '@/pages/tasks-rfis'
import { ApprovalsPage } from '@/pages/approvals'
import { ReportsPage } from '@/pages/reports'
import { ProfilePage } from '@/pages/profile'
import { SettingsPage } from '@/pages/settings'
import { AdminDashboardPage } from '@/pages/admin-dashboard'
import { PricingPage } from '@/pages/pricing'
import { HelpPage } from '@/pages/help'
import { PrivacyPage } from '@/pages/privacy'
import { TermsPage } from '@/pages/terms'
import { NotFoundPage } from '@/pages/not-found'
import { ErrorPage } from '@/pages/error-page'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <PublicLayout />,
    children: [
      { index: true, element: <LandingPage /> },
      { path: 'login', element: <LoginPage /> },
      { path: 'signup', element: <SignupPage /> },
      { path: 'verify-email', element: <VerifyEmailPage /> },
      { path: 'forgot-password', element: <ForgotPasswordPage /> },
      { path: 'pricing', element: <PricingPage /> },
      { path: 'help', element: <HelpPage /> },
      { path: 'privacy', element: <PrivacyPage /> },
      { path: 'terms', element: <TermsPage /> },
    ],
  },
  {
    path: '/dashboard',
    element: <DashboardLayout />,
    children: [
      { index: true, element: <DashboardOverviewPage /> },
      { path: 'profile', element: <ProfilePage /> },
      { path: 'settings', element: <SettingsPage /> },
      { path: 'admin', element: <AdminDashboardPage /> },
      { path: 'projects', element: <ProjectsListPage /> },
      { path: 'projects/new', element: <ProjectsListPage /> },
      { path: 'projects/:projectId', element: <ProjectOverviewPage /> },
      { path: 'decisions', element: <DecisionLogPage /> },
      { path: 'decisions/new', element: <DecisionLogPage /> },
      { path: 'decisions/:decisionId', element: <DecisionDetailPage /> },
      { path: 'files', element: <FilesDrawingsPage /> },
      { path: 'messages', element: <MessagesPage /> },
      { path: 'meetings', element: <MeetingsPage /> },
      { path: 'templates', element: <TemplatesPage /> },
      { path: 'tasks', element: <TasksRfisPage /> },
      { path: 'approvals', element: <ApprovalsPage /> },
      { path: 'reports', element: <ReportsPage /> },
    ],
  },
  { path: '/404', element: <NotFoundPage /> },
  { path: '/500', element: <ErrorPage /> },
  { path: '*', element: <Navigate to="/404" replace /> },
])
