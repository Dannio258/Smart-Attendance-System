import { Outlet } from "react-router";
import Navbar from "../common/Navbar";

export default function Layout() {
  return (
    <div className="bg-background min-h-dvh">
      <div className="mx-auto flex min-h-dvh w-[90%] flex-col">
        <Navbar />
        <main className="flex flex-1 flex-col">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
