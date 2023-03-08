import { createContext, useState, useContext } from "react";

type RetirementOrganization = {
    id: string;
    name: string;
    termInMonths: number;
    interestPerMonth: string;
};

type RetirementOrganizationsState = {
    category: {
        id: string;
        hasUniqueOrganization: boolean;
        name: string;
    };
    retirementOrganizations: Array<RetirementOrganization>;
    chosen?: RetirementOrganization;
};

type RetirementOrganizationContextData = {
    data: RetirementOrganizationsState;
    setRetirementOrganizations: (
        retirementOrganizations: RetirementOrganizationsState
    ) => void;
};

const RetirementOrganizationContext =
    createContext<RetirementOrganizationContextData>(
        {} as RetirementOrganizationContextData
    );

const RetirementOrganizationsProvider = ({ children }) => {
    const [data, setRetirementOrganizations] =
        useState<RetirementOrganizationsState>();

    return (
        <RetirementOrganizationContext.Provider
            value={{ data, setRetirementOrganizations }}
        >
            {children}
        </RetirementOrganizationContext.Provider>
    );
};

const useRetirementOrganizations = () => {
    const context = useContext(RetirementOrganizationContext);

    if (!context)
        throw new Error(
            "useRetirementOrganizations must be wrapped by a RetirementOrganizationContext.Provider"
        );

    return context;
};

export { RetirementOrganizationsProvider, useRetirementOrganizations };
