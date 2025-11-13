import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import Card from "./component/common/Card.tsx";
import App1 from "./pages/App1.tsx";
import { TodoProvider } from "./context/TodoContext.tsx";
import App2 from "./pages/App2.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {/* <App /> */}
    {/* <Card /> */}
    <TodoProvider>
      <App1 />
    </TodoProvider>
    {/* <App2 /> */}
  </StrictMode>
);
