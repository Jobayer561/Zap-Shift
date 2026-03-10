import React from "react";
import useRole from "../hooks/useRole";
import useAuth from "../hooks/UseAuth";
import Loading from "../Components/Loading";

const RiderRoute = ({ children }) => {
  const { loading, user } = useAuth();
  const { role, roleLoading } = useRole();
  if (loading || !user || roleLoading) {
    return <Loading />;
  }

  if (role !== "rider") {
    return <Forbidden />;
  }

  return children;
};

export default RiderRoute;
