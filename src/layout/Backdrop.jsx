import React from "react";
import { useSidebar } from "../context/SidebarContext";

const Backdrop = () => {
  const { isMobileOpen, toggleMobileSidebar } = useSidebar();

  // Jika sidebar mobile tidak terbuka, jangan render apapun
  if (!isMobileOpen) {
    return null;
  }

  // Render backdrop yang akan menutup sidebar saat diklik
  return (
    <div
      className="fixed inset-0 z-40 bg-gray-900 bg-opacity-50 lg:hidden"
      onClick={toggleMobileSidebar}
      // aria-label="Close sidebar"
    />
  );
};

export default Backdrop;