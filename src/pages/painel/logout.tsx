import { useAuth } from "@/hooks/useAuthContext";
import { GetServerSideProps } from "next";
import nookies from "nookies";
import { useEffect } from "react";

const Logout: React.FC = () => {
  const { logOutUser } = useAuth();

  useEffect(() => {
    logOutUser();
  }, []);
  return <></>;
};

export const getServerSideProps = async (ctx) => {
  const { "@cashplin:auth": cookies } = nookies.get(ctx);

  if (cookies) {
    nookies.destroy(ctx, "@cashplin:auth", {
      path: "/",
    });
  }

  return {
    redirect: {
      destination: "/",
    },
  };
};

export default Logout;
