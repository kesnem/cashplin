import Field from "@/components/Fields";
import styles from "./userRegister.module.scss";
// import Link from 'next/link';
import { useRouter } from "next/router";

const Admin: React.FC = () => {
  const router = useRouter();
  function HandleSubmit(event) {
    event.preventDefault();
  }

  return (
    <div className={styles.container}>
      <div className={styles.login}>
        <h1>Cadastro</h1>
        <div className={styles.formLogin}>
          <form onSubmit={HandleSubmit} action="">
            <label htmlFor="">Nome completo</label>
            <Field type="text" name="email" />
            <label htmlFor="">Função</label>
            <Field type="text" name="email" />
            <label htmlFor="">E-mail</label>
            <Field type="text" name="email" />
            <div className={styles.formLinks}>
              <button type="submit" onClick={() => router.push("/dashboard")}>
                Seguinte
              </button>
              {/* <Link href="#">
                <a>Cadastre se</a>
              </Link> */}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
export default Admin;
