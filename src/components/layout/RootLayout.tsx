import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";

const RootLayout = () => {
  return (
    <>
      <Header />
      <main className={"w-full relative h-[calc(100dvh-60px)]"}>
        <Outlet />
      </main>
      <Footer />
    </>
  );
};
export default RootLayout;
