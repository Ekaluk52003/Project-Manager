import React from 'react'
import { Link, router, usePage } from '@inertiajs/react'

type SharedProps = {
  auth?: { user: { id: number; username: string; email: string } | null }
}

export default function Nav() {
  const { props } = usePage<SharedProps>()
  const user = props.auth?.user ?? null

  const handleLogout = (e: React.MouseEvent) => {
    e.preventDefault()
    router.post('/logout/')
  }

  return (
    <nav className="border-b border-border bg-background/80 backdrop-blur">
      <div className="container mx-auto flex items-center justify-between px-4 py-4">
        <Link href="/" className="font-mono text-lg font-bold">
          myproject
        </Link>
        <div className="flex items-center gap-3 text-sm">
          {user ? (
            <>
              <Link
                href="/dashboard/"
                className="rounded-md px-3 py-2 text-muted-foreground hover:text-foreground"
              >
                Dashboard
              </Link>
              <span className="text-muted-foreground">
                Hi, <span className="text-foreground">{user.username}</span>
              </span>
              <button
                onClick={handleLogout}
                className="rounded-md border border-border px-3 py-2 hover:bg-secondary"
              >
                Log out
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login/"
                className="rounded-md px-3 py-2 text-muted-foreground hover:text-foreground"
              >
                Log in
              </Link>
              <Link
                href="/register/"
                className="rounded-md bg-primary px-3 py-2 text-primary-foreground hover:opacity-90"
              >
                Sign up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}
