import { createBrowserRouter } from "react-router";
import HomeLayout from "../layout/HomeLayout";
import Home from "../components/Home";
import Plants from "../components/Plants/Plants";
import Profile from "../components/Profile/Profile";
import PlantDetails from "../components/PlantDetails/PlantDetails";
import AuthLayout from "../layout/AuthLayout";
import Login from "../Pages/Login/Login";
import SignUp from "../Pages/SignUp/SignUp";
import AllPlants from "../components/AllPlants/AllPlants";
import ForgetPassword from "../Pages/FogetPassword/ForgetPassword";
import PrivateRoutes from "../PrivateRoute/PrivateRoutes";
import Loading from "../Pages/Loading/Loading";
import Error from "../Pages/Error/Error";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <HomeLayout />,
    children: [
      {
        index: true,
        element: <Home></Home>,
        loader: () => fetch("/plant.json"),
        hydrateFallbackElement: <Loading></Loading>
      },
      {
        path: "/allplants",
        element: <AllPlants></AllPlants>,
        loader: () => fetch("/plant.json"),
        hydrateFallbackElement: <Loading></Loading>
      },
      {
        path: "/plants",
        element: <Plants></Plants>,
      },
      {
        path: "/profile",
        element: (
          <PrivateRoutes>
            <Profile></Profile>
          </PrivateRoutes>
        ),
      },
      {
        path: "/plant-details/:id",
        element: (
          <PrivateRoutes>
            <PlantDetails></PlantDetails>
          </PrivateRoutes>
        ),
        loader: () => fetch("/plant.json"),
        hydrateFallbackElement: <Loading></Loading>
      },
      {
        path: "/alldata",
        element: <AllPlants></AllPlants>,
        loader: () => fetch("/plant.json"),
        hydrateFallbackElement: <Loading></Loading>
      },
      {
        path: "/resetpassword",
        element: <ForgetPassword></ForgetPassword>,
      },
    ],
  },
  {
    path: "/auth",
    element: <AuthLayout></AuthLayout>,
    children: [
      {
        path: "/auth/login",
        element: <Login></Login>,
      },
      {
        path: "/auth/signup",
        element: <SignUp></SignUp>,
      },
    ],
  },
  {
    path: "/*",
    element: <Error></Error>
  },
]);
