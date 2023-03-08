import DashboardHeader from "@/components/Dashboard/Header";
import Sidebar from "@/components/Dashboard/Sidebar";
import { PasswordForm } from "@/components/ProfileForm/Password";
import { SEOAdmin } from "@/components/SEOAdmin";
import { withSSRAuth } from "@/hocs/withAuth";

export default function Password() {
  return (
    <>
      <SEOAdmin title="Perfil" />
      <Sidebar />
      <DashboardHeader />

      <PasswordForm />
    </>
  );
}

export const getServerSideProps = withSSRAuth(async (ctx) => {
  return {
    props: {},
  };
});
