import { useAuth } from "@/hooks/useAuthContext";
import {
  BaseSyntheticEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { Box } from "../Box";
import Field from "../Fields";
import styles from "@/components/Box/box.module.scss";
import { updateUserAvatar, updateUserData } from "@/services/requests/users";
import { toast } from "react-toastify";

export function UserDataForm() {
  const { userData } = useAuth();
  const username = userData?.name;
  const position = userData?.position;
  const userAvatar = userData?.avatarUrl;

  const avatarRef = useRef<HTMLDivElement>();
  const [name, setName] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(true);
  const [inputFile, setInputFile] = useState();
  let toastId = null;

  useEffect(() => {
    avatarRef.current.style.backgroundImage = `url(${userAvatar})`;
  }, [userAvatar]);

  const changeInputValue = useCallback((e: BaseSyntheticEvent) => {
    switch (e.target.name) {
      case "name":
        setName(e.target.value);
        break;
    }
  }, []);

  const previewImage = (e: BaseSyntheticEvent) => {
    const file = e.target.files;

    if (file.length > 0) {
      const previewImage = URL.createObjectURL(file[0]);
      avatarRef.current.style.backgroundImage = `url(${previewImage})`;

      setInputFile(file[0]);
      setTimeout(() => {
        URL.revokeObjectURL(previewImage);
      }, 2000);
    }
  };

  const handleSubmit = useCallback(
    async (e: BaseSyntheticEvent) => {
      e.preventDefault();

      e.target.reset(); // reset form values

      toastId = toast.loading("Alterando dados", {
        draggablePercent: 60,
      });

      setIsLoading(true);

      const promisesToResolve = [updateUserData({ name })];
      if (inputFile) promisesToResolve.push(updateUserAvatar(inputFile));

      Promise.all(promisesToResolve).then((response: any) => {
        setIsLoading(false);

        if (inputFile) {
          const { avatarUrl } = response[0].data;
          const { name } = response[1].data;
          if (avatarUrl && name) setSuccess(true);
        } else {
          const { name } = response[0].data;
          if (name) setSuccess(true);
        }

        if (success) {
          toast.update(toastId, {
            render:
              "Dados alterado com sucesso! Você será redirecionado para efetuar o login novamente.",
            type: "success",
            isLoading: false,
            autoClose: 3000,
          });

          setTimeout(() => {
            window.location.href = "/painel/logout";
          }, 4000);
        } else {
          toast.update(toastId, {
            render: response[0].data?.message,
            type: "error",
            isLoading: false,
            autoClose: 5000,
          });
        }
      });
    },
    [name, inputFile, success]
  );
  return (
    <>
      <div className={styles.flex}>
        <form encType="multipart/form-data" onSubmit={handleSubmit}>
          <Box width="530px" height="500px">
            <label>
              <input
                type="file"
                name="files"
                accept="image/*"
                onChange={previewImage}
              />

              <div ref={avatarRef} className={styles.avatarImage}></div>
            </label>
            <small>Clique para alterar sua foto</small>
            <hr />
            <h4>{username}</h4>
            <span>{position}</span>
            <div className="inputArea">
              <label htmlFor="name">Alterar nome</label>
              <Field
                id="name"
                type="text"
                name="name"
                onChange={changeInputValue}
                placeholder={username}
              />
            </div>
            <button>
              {isLoading ? <div className="spinner"></div> : "Salvar dados"}
            </button>
          </Box>
        </form>
      </div>
    </>
  );
}
