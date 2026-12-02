import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import "@/index.css";
import store from "@/store";
import TodosPage from "./pages/TodosPage";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Provider store={store}>
      <TodosPage />
    </Provider>
  </StrictMode>,
);
