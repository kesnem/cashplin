import Sidebar from "@/components/Dashboard/Sidebar";
import DashboardHeader from "@/components/Dashboard/Header";
import { ModalProvider } from "@/contexts/ModalContext";
import RegisterUser from "@/components/Dashboard/RegisterUser";
import { withSSRAuth } from "@/hocs/withAuth";
import { SEOAdmin } from "@/components/SEOAdmin";

export default function Dashboard() {
  return (
    <>
      <SEOAdmin title="Dashboard" />
      <Sidebar />
      <DashboardHeader />

      <ModalProvider>
        <RegisterUser />
      </ModalProvider>
    </>
  );
}

export const getServerSideProps = withSSRAuth(async (ctx) => {
  return {
    props: {
      data: ctx.query,
    },
  };
}, "super");
