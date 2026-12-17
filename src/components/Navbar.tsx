import { useAuthContext } from '../auth/AuthContext.tsx'
import { Link } from 'react-router'
import { Button } from './Button.tsx'

export default function Navbar() {

  const { user, isAuthenticated, isLoading, login, logout } = useAuthContext();

  return (
    <header >
      <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'var(--primary-color)', padding: '1rem', marginBottom: '1rem'}}  aria-label="Main navigation">
        <Link style={{ display: 'inline-block', textDecoration: 'none', color: 'inherit' }} to="/" aria-label="Gather home">
          Gather
        </Link>
        <div >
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
