import { FormEvent } from 'react'
import { Link, useForm } from '@inertiajs/react'
import Nav from '@/components/Nav'
import ThemeToggle from '@/components/ThemeToggle'

interface RegisterProps {
  errors: Record<string, string>
  username: string
  email: string
}

export default function Register({ errors: serverErrors, username, email }: RegisterProps) {
  const { data, setData, post, processing } = useForm({
    username: username || '',
    email: email || '',
    password: '',
    password_confirm: '',
  })

  const submit = (e: FormEvent) => {
    e.preventDefault()
    post('/register/')
  }

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Nav />
      <ThemeToggle />

      <section className="container mx-auto flex min-h-[calc(100vh-8rem)] items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          <div className="rounded-2xl border border-border bg-card p-8 shadow-sm">
            <h1 className="mb-2 font-mono text-2xl font-bold">Create your account</h1>
            <p className="mb-6 text-sm text-muted-foreground">
              It only takes a moment.
            </p>

            <form onSubmit={submit} className="space-y-4">
              <Field
                label="Username"
                name="username"
                type="text"
                value={data.username}
                onChange={(v) => setData('username', v)}
                error={serverErrors.username}
                autoFocus
              />
              <Field
                label="Email"
                name="email"
                type="email"
                value={data.email}
                onChange={(v) => setData('email', v)}
                error={serverErrors.email}
              />
              <Field
                label="Password"
                name="password"
                type="password"
                value={data.password}
                onChange={(v) => setData('password', v)}
                error={serverErrors.password}
              />
              <Field
                label="Confirm password"
                name="password_confirm"
                type="password"
                value={data.password_confirm}
                onChange={(v) => setData('password_confirm', v)}
                error={serverErrors.password_confirm}
              />

              <button
                type="submit"
                disabled={processing}
                className="w-full rounded-md bg-primary px-4 py-2.5 font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-50"
              >
                {processing ? 'Creating account…' : 'Create account'}
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-muted-foreground">
              Already have an account?{' '}
              <Link href="/login/" className="font-medium text-accent hover:underline">
                Log in
              </Link>
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}

interface FieldProps {
  label: string
  name: string
  type: string
  value: string
  onChange: (v: string) => void
  error?: string
  autoFocus?: boolean
}

function Field({ label, name, type, value, onChange, error, autoFocus }: FieldProps) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-sm font-medium">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        autoFocus={autoFocus}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full rounded-md border bg-background px-3 py-2 text-sm outline-none transition-colors focus:border-ring ${
          error ? 'border-destructive' : 'border-input'
        }`}
      />
      {error && <p className="mt-1 text-xs text-destructive">{error}</p>}
    </div>
  )
}
