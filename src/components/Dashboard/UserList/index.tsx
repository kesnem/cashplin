import Style from "../listagemSimuladores/styles.module.scss";

import { IListUserProps, IUsersProps } from "@/services/requests/users";
import UserDetailsList from "./UserDetailsList";

export default function UserList({
  users,
  onUpdate,
}: Omit<IListUserProps, "numberOfPages" | "numberOfRegisters">) {
  return (
    <div className={Style.container}>
      {users?.map((el: IUsersProps) => {
        return (
          <UserDetailsList
            key={el.id}
            id={el.id}
            email={el.email}
            name={el.name}
            role={el.role}
            position={el.position}
            created={el.created}
            updated={el.updated}
            onUpdateUser={(e) => {
              onUpdate(e);
            }}
          />
        );
      })}
    </div>
  );
}
