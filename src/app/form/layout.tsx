import FormLayoutHeader from "@/src/components/FormLayoutHeader";
import { ReactNode } from "react";

export default function FormLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <FormLayoutHeader />
      {children}
    </div>
  );
}
