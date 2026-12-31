import { createBrowserRouter, RouterProvider } from "react-router";
import Home from "../pages/Home";
import WelcomePage from "../pages/WelcomePage";
import GamePage from "../pages/GamePage";
import ResultPage from "../pages/ResultPage";
import About from "../pages/About";

const AppRoutes = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Home />,
      children: [
        {
          path: "",
          element: <WelcomePage />,
        },
        {
          path: "game",
          element: <GamePage />,
        },
        {
          path: "result",
          element: <ResultPage />,
        },
        {
          path: "about",
          element: <About />,
        },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
};

export default AppRoutes;
