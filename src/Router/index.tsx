import { createBrowserRouter } from "react-router-dom";
import TestPage from "../Pages/TestPage";
import Calculator from "../Pages/Calculator";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Calculator />,
  },
  {
    path: "/calculator",
    element: <Calculator />,
  },
  {
    path: "/test",
    element: <TestPage />,
  },
]);

export default router;
