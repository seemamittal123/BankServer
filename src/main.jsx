import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import PageNotFound from "./pages/PageNotFound.jsx";
import ContactUs from "./pages/ContactUs.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Students from "./pages/Students.jsx";
import ProtectedRoutes from "./ProtectedRoutes.jsx";
import Login from "./pages/Login.jsx";
import ForgotPassword from "./pages/ForgotPassword.jsx";
import CreateAccount from "./pages/CreateAccount.jsx";
import FundTransfer from "./pages/FundTransfer.jsx";
import { Provider } from "react-redux";
import store from "./redux/store.jsx";
import EditUser from "./components/EditUser.jsx";
const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        element: <ProtectedRoutes />,
        children: [
          { path: "", element: <Home /> },
          {
            path: "about",
            element: <About />,
          },
          {
            path: "dashboard",
            element: <Dashboard />,
          },
          {
            path: "fund-transfer",
            element: <FundTransfer />,
          },
          {
            path: "create-account",
            element: <CreateAccount />,
          },
          {
            path: "/edit-user",
            element: <EditUser />,
          },
        ],
      },
      {
        path: "login",
        element: <Login />,
      },
      {
        path: "forgot-password",
        element: <ForgotPassword />,
      },
    ],
  },
  {
    path: "*",
    element: <PageNotFound />,
  },
]);

createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <RouterProvider router={router}></RouterProvider>
  </Provider>,
);
