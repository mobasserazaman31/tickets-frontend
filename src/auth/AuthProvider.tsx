import keycloak from "./keycloak";
import { useState, useEffect } from "react";
import { AuthContext, type User } from "./AuthContext";
import { initializeKeycloak } from "./initializeKeycloak";

function getUser(): User | null {
  const token = keycloak.tokenParsed

  if (!token?.sub) {
    return null;
  }

  return {
    id: token.sub,
    username: token.preferred_username,
    email: token.email,
    firstName: token.given_name,
    lastName: token.family_name,
    roles: token.realm_access?.roles || [],
  };
}

export default function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);


  useEffect(() => {
    let mounted = true;

    const syncAuthState = () => {
      if (!mounted) return;

      const authenticated = !!keycloak.authenticated;

      setIsAuthenticated(authenticated);
      setUser(authenticated ? getUser() : null);
    };

    // Register callbacks before initialization.
    keycloak.onAuthSuccess = syncAuthState;
    keycloak.onAuthLogout = syncAuthState;

    keycloak.onTokenExpired = async () => {
      try {
        await keycloak.updateToken(30);
        syncAuthState();
      } catch (error) {
        console.error('Token refresh failed', error);
        await keycloak.clearToken();
      }
    };

    initializeKeycloak()
      .then((authenticated) => {
        if (!mounted) return;

        setIsAuthenticated(authenticated);
        setUser(authenticated ? getUser() : null);
      })
      .catch((error) => {
        console.error("Keycloak initialization failed", error);
      })
      .finally(() => {
        if (mounted) {
          setIsLoading(false);
        }
      });

    return () => {
      mounted = false;
      keycloak.onAuthSuccess = undefined;
      keycloak.onAuthLogout = undefined;
      keycloak.onTokenExpired = undefined;
    };
  }, []);

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    void keycloak.logout();
  };

  const login = () => {
    void keycloak.login();
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
