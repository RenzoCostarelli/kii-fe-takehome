import { Outlet } from "react-router-dom";
import BottomNav from "./BottomNav";

export default function Layout() {
  return (
    <div className="min-h-screen bg-black text-neutral-100">
      <main className="mx-auto max-w-5xl px-4 pt-8 pb-10">
        <Outlet />
      </main>
      <BottomNav />
    </div>
  );
}
