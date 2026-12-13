import { useAuthContext } from '../auth/AuthContext.tsx'
import { Link } from 'react-router'
import { Button } from './Button.tsx'

export default function Navbar() {

  const { user, isAuthenticated, isLoading, login, logout } = useAuthContext();

  return (
    <header className="site-header">
      <nav className="nav container" aria-label="Main navigation">
        <Link className="brand" to="/" aria-label="Gather home">
          Gather
        </Link>
        <div className="nav-actions">
          {isAuthenticated ? (
            <>
              <span> {user?.email ?? user?.id} </span>
              <Button variant="nav" onClick={logout}>
                Sign out
              </Button>
            </>
          ) : (
            <Button variant="nav" disabled={isLoading} onClick={login}>
              {isLoading ? 'Checking sign-in' : 'Sign in'}
            </Button>
          )}
        </div>
      </nav>
    </header>
  )
}
