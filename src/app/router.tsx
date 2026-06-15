import { createBrowserRouter } from "react-router-dom";

import Layout from "@/components/layout/Layout";
import SellPage from "@/pages/SellPage";
import HistoryPage from "@/pages/HistoryPage";
import TokenDetailPage from "@/pages/TokenDetailPage";
import TokensPage from "@/pages/TokensPage";

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <SellPage />,
      },
      {
        path: "/tokens",
        element: <TokensPage />,
      },
      {
        path: "/token/:symbol",
        element: <TokenDetailPage />,
      },
      {
        path: "/history",
        element: <HistoryPage />,
      },
    ],
  },
]);
