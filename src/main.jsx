import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import MainLayout from "./layout/MainLayout";
import FriendDetails from "./pages/FriendDetails";
import { Toaster } from "react-hot-toast";
import NotFound from "./pages/NotFound";
import "./index.css";

import { createBrowserRouter, RouterProvider } from "react-router-dom";

// pages (create these)
import Home from "./pages/Home";
import Timeline from "./pages/Timeline";
import Stats from "./pages/Stats";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />, // layout wraps everything
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/timeline",
        element: <Timeline />,
      },
      {
        path: "/stats",
        element: <Stats />,
      },
      {
        path: "/friends/:id",
        element: <FriendDetails />,
      },
      {
        path: "*",
        element: <NotFound />,
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Toaster
      position="top-right"
      toastOptions={{
        duration: 2500,
      }}
    />

    <RouterProvider router={router} />
  </StrictMode>,
);
