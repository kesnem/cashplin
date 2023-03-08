import { useCallback, useEffect, useState } from "react";
import TituloUsuario from "./TituloUsuario";
import { Loading } from "../Loading";
import {
  IListUserProps,
  IUsersProps,
  listAllUsers,
} from "@/services/requests/users";
import UserList from "./UserList";

interface IDashboardProps {
  router: any;
}

function UsersIndex({ router }: IDashboardProps) {
  const [data, setData] = useState<IListUserProps>();
  const [stateName, setStateName] = useState<string>(() => {
    if (router.data) {
      const { name } = router.data;

      if (name) return name.toString();
    }

    return undefined;
  });
  const [statePage, setStatePage] = useState(() => {
    if (router.data) {
      const { page } = router.data;

      if (page) return Number(page);
    }

    return 0;
  });
  const [isLoading, setIsLoading] = useState(true);

  const tryLoadUsers = useCallback(async () => {
    const results: any = await listAllUsers(stateName, statePage);

    return results.data;
  }, [stateName, statePage]);

  const updateData = useCallback(() => {
    setIsLoading(true);
    tryLoadUsers().then((response) => {
      setData(response);
      setIsLoading(false);
    });
  }, [stateName, statePage]);

  useEffect(() => {
    updateData();
  }, [stateName, statePage]);

  return (
    <>
      <TituloUsuario
        showFilter={false}
        numberOfPages={data?.numberOfPages}
        numberOfRegisters={data?.numberOfRegisters}
        actualPage={statePage}
        onUpdate={(e, type?: string) => {
          switch (type) {
            case "page":
              setStatePage(Number(e.toString()));
              break;

            default:
              setStateName(e?.toString());
              break;
          }
        }}
      />
      {isLoading && <Loading />}
      <UserList
        users={data?.users}
        onUpdate={(e: IUsersProps) => {
          const findUserIndex = data?.users.findIndex(
            (user) => user.id === e.id
          );

          const user = data.users[findUserIndex] ?? null;

          e.role = user.role;
          e.updated = user.updated;
          e.created = user.created;

          if (user) {
            data.users[findUserIndex] = e;

            const newData = {
              numberOfPages: data.numberOfPages,
              numberOfRegisters: data.numberOfRegisters,
              users: [...data.users],
            };

            setData(newData);
          }
        }}
      />
    </>
  );
}

export default UsersIndex;
