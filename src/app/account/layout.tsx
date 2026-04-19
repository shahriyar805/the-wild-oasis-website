import SideNavigation from "@/components/SideNavigation";
import React from "react";
import { Toaster } from "react-hot-toast";

function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="grid h-full grid-cols-[16rem_1fr] gap-12">
      <SideNavigation />
      <div className="py-1">
        {children}
        <Toaster
          position="top-center"
          toastOptions={{
            duration: 5000,
            style: { background: "#333", color: "#fff" }, // optional dark theme
          }}
        />
      </div>
    </div>
  );
}

export default Layout;
