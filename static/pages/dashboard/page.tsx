import { usePage } from '@inertiajs/react'
import Nav from '@/components/Nav'
import ThemeToggle from '@/components/ThemeToggle'

interface DashboardProps {
  stats: {
    user_id: number
    date_joined: string
    last_login: string | null
  }
}

type SharedProps = {
  auth?: { user: { id: number; username: string; email: string } | null }
}

export default function Dashboard({ stats }: DashboardProps) {
  const { props } = usePage<SharedProps>()
  const user = props.auth?.user

  const fmt = (iso: string | null) =>
    iso ? new Date(iso).toLocaleString() : 'Never'

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Nav />
      <ThemeToggle />

      <section className="container mx-auto px-4 py-12">
        <div className="mx-auto max-w-4xl">
          <h1 className="mb-2 font-mono text-3xl font-bold">
            Welcome, {user?.username}
          </h1>
          <p className="mb-8 text-muted-foreground">
            You are authenticated. This page is protected by{' '}
            <code className="rounded bg-secondary px-1.5 py-0.5 text-sm">
              @login_required
            </code>
            .
          </p>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Stat label="User ID" value={String(stats.user_id)} />
            <Stat label="Email" value={user?.email ?? '—'} />
            <Stat label="Joined" value={fmt(stats.date_joined)} />
            <Stat label="Last login" value={fmt(stats.last_login)} />
          </div>
        </div>
      </section>
    </main>
  )
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <div className="mb-1 text-xs uppercase tracking-wider text-muted-foreground">
        {label}
      </div>
      <div className="font-mono text-sm break-all">{value}</div>
    </div>
  )
}
