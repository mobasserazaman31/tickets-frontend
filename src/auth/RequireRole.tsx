import { Link, Outlet } from 'react-router'
import { Button } from '../components/Button'
import { useAuthContext } from './AuthContext'

export default function RequireRole({ role }: { role: string }) {
  const { isLoading, isAuthenticated, user, login } = useAuthContext()

  if (isLoading) return (
    <section className="placeholder container">
      <p>Checking sign-in...</p>
      <Link className="button button-secondary" to="/">Back to home</Link>
    </section>
  )

  if (!isAuthenticated) {
    return (
      <section className="placeholder container">
        <h1>Sign in required</h1>
        <p>Sign in to access this dashboard.</p>
        <Button onClick={login}>Sign in</Button>
        {' '}
        <Link className="button button-secondary" to="/">Back to home</Link>
      </section>
    )
  }

  if (!user?.roles.includes(role)) {
    return (
      <section className="placeholder container">
        <h1>Access denied</h1>
        <p>Your account does not have access to this dashboard.</p>
        <Link className="button button-secondary" to="/">Back to home</Link>
      </section>
    )
  }

  return <Outlet />
}
