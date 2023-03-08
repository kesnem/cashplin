import { ReactNode } from "react";
import { AuthProvider } from "./AuthContext";
import { RetirementOrganizationsProvider } from "./RetirementOrganizationContext";

type Props = {
  children: ReactNode
}

export const ContextProvider = ({children}: Props) => (
  <AuthProvider>
    <RetirementOrganizationsProvider>
      {children}
    </RetirementOrganizationsProvider>
  </AuthProvider>
)

export * from './AuthContext'
export * from './RetirementOrganizationContext'