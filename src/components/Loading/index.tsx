import Styles from "./loading.module.scss";

export function Loading() {
  return (
    <div className={Styles.loadingWrapper}>
      <div className={Styles.loadingContent}>
        <div className={Styles.spinner}></div>
      </div>
    </div>
  );
}
