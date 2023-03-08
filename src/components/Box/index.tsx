import styles from "./box.module.scss";

interface IBoxProps {
  width?: string;
  height?: string;
  display?:
    | "flex"
    | "grid"
    | "inline-grid"
    | "inline-flex"
    | "block"
    | "inline-block"
    | "table"
    | "unset"
    | "inherit"
    | "initial";
  justifyContent?:
    | "center"
    | "start"
    | "end"
    | "space-between"
    | "space-around"
    | "space-evenly"
    | "inherit"
    | "initial"
    | "unset";
  alignItems?:
    | "stretch"
    | "center"
    | "start"
    | "end"
    | "inherit"
    | "initial"
    | "unset";
  children: React.ReactNode;
}

export function Box({
  width,
  height,
  alignItems,
  justifyContent,
  display,
  children,
}: IBoxProps) {
  return (
    <div className={styles.boxWrapper}>
      <div
        style={{
          width,
          minHeight: height,
          display,
          justifyContent,
          alignItems,
        }}
        className={styles.box}
      >
        <div className={styles.boxContent}>{children}</div>
      </div>
    </div>
  );
}
