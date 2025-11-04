import React, { use } from "react";
import { AuthContext } from "../Provider/AuthContext";
import { Navigate, useLocation } from "react-router";
import Loading from "../Pages/Loading/Loading";

const PrivateRoutes = ({ children }) => {
  const location = useLocation();
  const { user ,loader } = use(AuthContext);
  console.log(loader);
  if(loader){ 
    return <Loading></Loading>
  }
  if (user) {
    return children;
  }
  return <Navigate state={location.pathname} to={"/auth/login"}></Navigate>;
};

export default PrivateRoutes;
