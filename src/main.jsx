
import ReactDOM from "react-dom/client";
import "./index.css";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Root from "./Root";
import Home from "./Pagas/Home/Home";

import HomeCard from "./Pagas/Home/HomeCard";
import ProductDtails from "./Pagas/Home/ProductDtails";
import AboutPage from "./Componnt/About/AboutPage";
import ProductPage from "./Product/ProductPage";
import ProductComponent from "./Product/ProduvtComnent";
import Login from "./Pagas/Login";
import Register from "./Pagas/Register";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root></Root>,

    children: [
      { index:"/home",
         element:<Home></Home> },
      { path: "/courses", 
        element:<ProductComponent></ProductComponent> },
      { path: "/blog", 
        element: <AboutPage></AboutPage> },

      { path: "/page", 
        element: <HomeCard></HomeCard>},
      { path: "/home/:idd", 
        element: <ProductDtails></ProductDtails>},

      { path: "/features", 
        element: <Home/>},
      { path: "/login", 
        element: <Login></Login>},
      { path: "/register", 
        element: <Register></Register>},
    ],
  },
]);

const root = document.getElementById("root");

ReactDOM.createRoot(root).render(
  <RouterProvider router={router} />,
);
