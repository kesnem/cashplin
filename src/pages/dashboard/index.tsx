import Sidebar from "@/components/Dashboard/Sidebar";
import DashboardHeader from "@/components/Dashboard/Header";
import DashboardIndex from "@/components/Dashboard/DashboardIndex";
import { ModalProvider } from "@/contexts/ModalContext";
import { SEOAdmin } from "@/components/SEOAdmin";
import { withSSRAuth } from "@/hocs/withAuth";

export default function Dashboard({ data }) {
    return (
        <>
            <SEOAdmin title="Dashboard" />
            <Sidebar />
            <DashboardHeader />

            <ModalProvider>
                <DashboardIndex router={data} />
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
});
