import Sidebar from "@/components/Sidebar";
import Main from "@/components/Main";
import Profile from "@/app/profile/page";

const MainLayout = ({ children }) => {
  return (
    <div className="relative w-screen h-screen overflow-hidden flex">
      <Sidebar />
    </div>
  );
};

export default MainLayout;
