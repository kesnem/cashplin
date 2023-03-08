import api from "../api";

export type OrganizationProps = {
  id: string;
  name: string;
  coefficient: string;
  interestPerMonth: string;
  termInMonths: string;
  category: {
    name: string;
    createdAt?: string;
    hasUniqueOrganization: boolean;
  };
};

export const listAllOrganizations = async (bearerToken: string) => {
  const { token } = JSON.parse(bearerToken);
  const { data } = await api.get<OrganizationProps[]>(
    "retirement-organizations",
    {
      headers: {
        Authorization: `Bearer: ${token}`,
      },
    }
  );

  return data;
};
