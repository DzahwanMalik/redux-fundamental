import type { ReactNode } from "react";
import Header from "@/components/organisms/Header";

type TodosTemplateProps = {
  children: ReactNode;
};

const TodosTemplate = ({ children }: TodosTemplateProps) => (
  <div className="min-h-screen bg-[#f4f4f4] font-sans">
    <Header />

    <main className="flex flex-col items-center px-4">
      <h2 className="mb-6 mt-2 text-[34px] font-normal text-[#b23b3b]">
        Todos
      </h2>
      {children}
    </main>
  </div>
);

export default TodosTemplate;
