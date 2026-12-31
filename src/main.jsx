import { createRoot } from "react-dom/client";
import "./index.css";
import AppRoutes from "./router/AppRoutes";

createRoot(document.getElementById("root")).render(
  <>
    <AppRoutes />
  </>,
);
