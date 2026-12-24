import { createRoot } from "react-dom/client";
import { Poll } from "./Poll.tsx";

const root = document.querySelector("#root");
if (!root) throw new Error("missing #root element");

createRoot(root).render(
  <Poll question="Tea or coffee?" options={["tea", "coffee"]} />,
);
