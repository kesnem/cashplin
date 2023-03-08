import axios from "axios";
import { destroyCookie, parseCookies, setCookie } from "nookies";
import React, { createContext, useEffect, useState } from "react";
import decode from "jwt-decode";
import api from "@/services/api";

interface IDefaultProps {
  children: React.ReactNode;
}

interface User {
  name: string;
  email: string;
  role: string;
  position: string;
  avatarUrl: string;
}

interface IAuthContextData {
  isAuthenticated: boolean;
  userData: User;
  signInUser({ token, user }: IAuthData): void;
  logOutUser(): void;
}

interface IAuthData {
  token: string;
  user: User;
}

export const AuthContext = createContext({} as IAuthContextData);

export function AuthProvider({ children }: IDefaultProps) {
  const [user, setUser] = useState<User>();
  const isAuthenticated = !!user;

  useEffect(() => {
    const { "@cashplin:auth": cookies } = parseCookies();

    if (cookies) {
      const { token } = JSON.parse(cookies);
      if (token) {
        getUserDataByToken(token);
      }
    }
  }, []);

  async function getUserDataByToken(token: string): Promise<void> {
    const decoded: any = await decode(token);
    const sub: User = JSON.parse(decoded.sub) as User;

    setUser(sub);

    api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  }

  function signInUser({ token, user }: IAuthData): void {
    let cookie = { token, ...user };

    setCookie(undefined, "@cashplin:auth", JSON.stringify(cookie), {
      maxAge: 60 * 40, // 20 minutos
      secure: true,
      sameSite: "strict",
    });

    api.defaults.headers["Authorization"] = `Bearer ${token}`;

    if (user.email) {
      setUser(user);
      return;
    }

    getUserDataByToken(token);
  }

  function logOutUser() {
    destroyCookie({}, "@cashplin:auth", {
      path: "/",
    });
  }

  return (
    <AuthContext.Provider
      value={{ userData: user, isAuthenticated, signInUser, logOutUser }}
    >
      {children}
    </AuthContext.Provider>
  );
}
