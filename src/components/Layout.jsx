import { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import JoinModal from "./JoinModal";

export default function Layout() {
  const [joinOpen, setJoinOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar onJoinClick={() => setJoinOpen(true)} />
      <main className="flex-grow">
        <Outlet context={{ openJoin: () => setJoinOpen(true) }} />
      </main>
      <Footer />
      <JoinModal open={joinOpen} onClose={() => setJoinOpen(false)} />
    </div>
  );
}
