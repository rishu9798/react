import { Outlet } from "react-router-dom";
import Navbar from "../component/Navbar";
import Fotter from "../component/Fotter";


function Layout() {
  return (
    <>
      <Navbar />
      <Outlet />
      <Fotter />
    </>
  );
}

export default Layout;
