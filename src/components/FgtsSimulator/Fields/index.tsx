import { InputHTMLAttributes, memo } from "react";

interface FieldProps extends InputHTMLAttributes<HTMLInputElement> {
  type: string;
  name: string;
}

const Field = ({ ...rest }: FieldProps) => {
  return <input {...rest} />;
};
export default memo(Field);
