import React from "react";
import useRole from "../hooks/useRole";
import Loading from "../Components/Loading";
import AdminDashBoardHome from "./AdminDashBoardHome";
import RiderDashBoardHome from "./RiderDashBoardHome";
import UserDashBoardHome from "./UserDashBoardHome";

const DashboardHome = () => {
  const { role, roleLoading } = useRole();
  if (roleLoading) {
    return <Loading></Loading>;
  }
  if (role === "admin") {
    return <AdminDashBoardHome />;
  } else if (role === "rider") {
    return <RiderDashBoardHome />;
  } else {
    return <UserDashBoardHome />;
  }
};

export default DashboardHome;
