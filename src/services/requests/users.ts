import api from "../api";

export interface IUsersProps {
  id: string;
  email: string;
  name: string;
  role: string;
  position: string;

  updated?: {
    by: string;
    date: number;
  };

  created: {
    date: number;
  };

  onUpdateUser?(e): void;
}

export interface IListUserProps {
  numberOfPages: number;
  numberOfRegisters: number;
  actualPage?: number;

  users: IUsersProps[];

  onUpdate?(text: string | number | IUsersProps, type?: string): void;
}

interface IParams {
  email: string;
  token?: string;
  password?: string;
}

interface IUpdateProps {
  name?: string;
  oldPassword?: string;
  password?: string;
  passwordConfirmation?: string;
}

export async function sendForgotPassword({ email }: Pick<IParams, "email">) {
  return api.post("/users/password/forgot", { email });
}

export async function setUserPassword({
  token,
  password,
}: Omit<IParams, "email">) {
  return api.patch("/users/password", { token, password });
}

export async function updateUserData({
  name,
  oldPassword,
  password,
  passwordConfirmation,
}: IUpdateProps) {
  return api.put("/users", {
    name,
    oldPassword,
    password,
    passwordConfirmation,
  });
}

export async function updateUserAvatar(avatar: any) {
  const formData = new FormData();
  formData.append("avatar", avatar);

  return api.patch("/users/avatar", formData);
}

export async function listAllUsers(name: string, page: number) {
  const perPage = 20;

  const params = JSON.parse(
    JSON.stringify({
      name,
      skip: page * perPage,
      take: perPage,
    })
  );

  const queryString = Object.keys(params)
    .map((key) => key + "=" + params[key])
    .join("&");

  return api.get(`/users?${queryString}`);
}

export async function updateUserDataById({
  id,
  name,
  role,
  position,
  email,
}: Pick<IUsersProps, "id" | "name" | "role" | "position" | "email">) {
  return api.put(`/users/${id}`, {
    name,
    role,
    position,
    email,
  });
}

export async function deleteUserById({ id }: Pick<IUsersProps, "id">) {
  return api.delete(`/users/${id}`);
}
