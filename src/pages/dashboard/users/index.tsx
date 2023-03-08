import Sidebar from "@/components/Dashboard/Sidebar";
import { SEO } from "@/components";
import DashboardHeader from "@/components/Dashboard/Header";
import { ModalProvider } from "@/contexts/ModalContext";
import UsersIndex from "@/components/Dashboard/UsersIndex";
import { withSSRAuth } from "@/hocs/withAuth";

export default function UserIndex({ data }) {
  return (
    <>
      <SEO title="Dashboard" />
      <Sidebar />
      <DashboardHeader />

      <ModalProvider>
        <UsersIndex router={data} />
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
