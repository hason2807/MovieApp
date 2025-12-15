import { Outlet } from "react-router";
import Header from "./Header/Header";

const DetailLayout = () => {
  return (
    <>
      <Header />
      <Outlet />
    </>
  );
};

export default DetailLayout;
