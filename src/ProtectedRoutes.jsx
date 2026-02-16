import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";
import { setLogin } from "./redux/nameRedux";

const ProtectedRoutes = () => {
  const [islogged, setlogged] = useState(true);
  const { login } = useSelector((state) => state.name);
  const dispatch = useDispatch();
  useEffect(() => {
    if (login) {
      setlogged(true);
      dispatch(setLogin(true));
    }
  });
  return islogged ? <Outlet /> : <Navigate to="/login" replace />;
};

export default ProtectedRoutes;
