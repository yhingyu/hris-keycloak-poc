import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import keycloak from "./keycloak";

type Props = { children: ReactNode };

export default function AuthProvider({ children }: Props) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);

  useEffect(() => {
    // Prevent multiple inits (StrictMode re-renders in dev)
    if (keycloak.authenticated !== undefined) {
      setIsAuthenticated(!!keycloak.authenticated);
      return;
    }

    keycloak
      .init({ onLoad: "login-required" })
      .then((authenticated: boolean) => {
        setIsAuthenticated(authenticated);
        if (!authenticated) {
          keycloak.login();
        }
      })
      .catch((err) => console.error("Keycloak init failed:", err));
  }, []);

  if (isAuthenticated === null) return <div>Loading...</div>;

  return <>{children}</>;
}
