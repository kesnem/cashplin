import api from "@/services/api";

interface IParams {
  email: string;
  password: string;
}

export async function tryLogin({ email, password }: IParams): Promise<void> {
  return api.post("/sessions", { email, password });
}
