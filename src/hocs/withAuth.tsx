import decode from "jwt-decode";
import {
  GetServerSideProps,
  GetServerSidePropsContext,
  GetServerSidePropsResult,
} from "next";
import { parseCookies } from "nookies";

type User = {
  name: string;
  email: string;
  role: string;
};

type JWTProps = {
  sub: string;
};

export function withSSRAuth<P>(fn: GetServerSideProps<P>, role?: string) {
  return async (
    ctx: GetServerSidePropsContext
  ): Promise<GetServerSidePropsResult<P>> => {
    const cookies = parseCookies(ctx);
    const token = cookies["@cashplin:auth"];

    if (!token) {
      return {
        redirect: {
          destination: "/",
          permanent: false,
        },
      };
    }

    if (role) {
      const decoded = decode(token) as JWTProps;
      const sub = JSON.parse(decoded.sub) as User;

      if (sub.role !== role) {
        return {
          redirect: {
            destination: "/dashboard",
            permanent: false,
          },
        };
      }
    }

    try {
      return await fn(ctx);
    } catch (err) {}
  };
}
