import { useAuth } from "@/hooks/useAuthContext";
import {
  BaseSyntheticEvent,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { Box } from "../Box";
import Field from "../Fields";
import styles from "@/components/Box/box.module.scss";
import { updateUserData } from "@/services/requests/users";
import { toast } from "react-toastify";

export function PasswordForm() {
  const avatarRef = useRef<HTMLDivElement>();
  const [password, setPassword] = useState("");
  const [rPassword, setRPassword] = useState("");
  const [oldPassword, setOldPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  let toastId = null;

  const { userData } = useAuth();
  const username = userData?.name;
  const position = userData?.position;
  const userAvatar = userData?.avatarUrl;

  useEffect(() => {
    avatarRef.current.style.backgroundImage = `url(${userAvatar})`;
  }, [userAvatar]);

  const changeInputValue = useCallback((e: BaseSyntheticEvent) => {
    switch (e.target.name) {
      case "oldPassword":
        setOldPassword(e.target.value);
        break;
      case "rpassword":
        setRPassword(e.target.value);
        break;
      case "password":
        setPassword(e.target.value);
        break;
    }
  }, []);

  const handleSubmit = useCallback(
    async (e: BaseSyntheticEvent) => {
      e.preventDefault();
      e.target.reset(); // reset form values

      toastId = toast.loading("Alterando dados", {
        draggablePercent: 60,
      });

      if (password != rPassword) {
        toast.update(toastId, {
          render: "Senhas não coincidem.",
          type: "error",
          isLoading: false,
          autoClose: 5000,
        });

        return;
      }

      if (password.trim().length < 6 || password.trim().length > 32) {
        toast.update(toastId, {
          render:
            "Coloque uma senha segura. Com mínimo de 6 caract. e o máximo de 32 caract.",
          type: "error",
          isLoading: false,
          autoClose: 5000,
        });

        return;
      }

      setIsLoading(true);

      updateUserData({
        password,
        passwordConfirmation: rPassword,
        oldPassword,
      })
        .then((response) => {
          setIsLoading(false);

          if (response.status !== 200) {
            toast.update(toastId, {
              render: response.data?.message,
              type: "error",
              isLoading: false,
              autoClose: 5000,
            });
            return;
          }

          toast.update(toastId, {
            render: "Dados alterado com sucesso!",
            type: "success",
            isLoading: false,
            autoClose: 5000,
          });
        })
        .catch((e) => {
          toast.update(toastId, {
            render: e?.message,
            type: "error",
            isLoading: false,
            autoClose: 5000,
          });
        });
    },
    [password, rPassword, oldPassword]
  );
  return (
    <>
      <div className={styles.flex}>
        <form onSubmit={handleSubmit}>
          <Box width="530px" height="689px">
            <div ref={avatarRef} className={styles.avatarImage}></div>
            <h4>{username}</h4>
            <span>{position}</span>

            <div className="inputArea">
              <label htmlFor="password">Alterar senha</label>

              <Field
                min={6}
                max={32}
                id="password"
                type="password"
                name="password"
                onChange={changeInputValue}
              />
            </div>

            <div className="inputArea">
              <label htmlFor="rpassword">Confirmar senha</label>

              <Field
                id="rpassword"
                type="password"
                name="rpassword"
                onChange={changeInputValue}
              />
            </div>

            <div className="inputArea">
              <label htmlFor="oldPassword">Sua senha atual</label>

              <Field
                id="oldPassword"
                type="password"
                name="oldPassword"
                onChange={changeInputValue}
                required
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
