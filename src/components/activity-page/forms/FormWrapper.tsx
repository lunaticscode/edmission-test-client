import type { FC, ReactNode } from "react";

interface FormWrapperProps {
  children?: ReactNode;
}
const FormWrapper: FC<FormWrapperProps> = ({ children }) => {
  return <div className="w-full p-2 sm:p-4">{children}</div>;
};
export default FormWrapper;
