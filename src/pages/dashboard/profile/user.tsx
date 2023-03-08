import DashboardHeader from "@/components/Dashboard/Header";
import Sidebar from "@/components/Dashboard/Sidebar";
import { UserDataForm } from "@/components/ProfileForm/UserData";
import { SEOAdmin } from "@/components/SEOAdmin";
import { withSSRAuth } from "@/hocs/withAuth";

export default function User() {
  return (
    <>
      <SEOAdmin title="Perfil" />
      <Sidebar />
      <DashboardHeader />

      <UserDataForm />
    </>
  );
}

export const getServerSideProps = withSSRAuth(async (ctx) => {
  return {
    props: {
      data: ctx.query,
    },
  };
});
