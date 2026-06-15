import { RouterProvider } from "react-router-dom";
import { router } from "@/app/router";
import { useEffect } from "react";

export default function App() {
  useEffect(() => {
    document.title = "KiiChain DEX - Frontend/Design Challenge";
  }, []);

  return <RouterProvider router={router} />;
}
