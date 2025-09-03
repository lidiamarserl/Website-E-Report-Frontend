import { createContext, useContext, useState, useEffect } from "react";
import PropTypes from "prop-types";

// Membuat context tanpa definisi tipe TypeScript
const SidebarContext = createContext(undefined);

// Custom hook untuk menggunakan SidebarContext
export const useSidebar = () => {
  const context = useContext(SidebarContext);
  if (!context) {
    // Pesan error jika hook digunakan di luar provider
    throw new Error("useSidebar must be used within a SidebarProvider");
  }
  return context;
};

// Komponen Provider
export const SidebarProvider = ({ children }) => {
  const [isExpanded, setIsExpanded] = useState(true);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [activeItem, setActiveItem] = useState(null);
  const [openSubmenu, setOpenSubmenu] = useState(null);

  // Efek untuk mendeteksi perubahan ukuran layar (tampilan mobile)
  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      // Jika bukan mobile, tutup sidebar mobile
      if (!mobile) {
        setIsMobileOpen(false);
      }
    };

    handleResize(); // Jalankan saat pertama kali render
    window.addEventListener("resize", handleResize);

    // Cleanup listener saat komponen unmount
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const toggleSidebar = () => {
    setIsExpanded((prev) => !prev);
  };

  const toggleMobileSidebar = () => {
    setIsMobileOpen((prev) => !prev);
  };

  const toggleSubmenu = (item) => {
    setOpenSubmenu((prev) => (prev === item ? null : item));
  };

  // Nilai yang akan dibagikan melalui context
  const value = {
    isExpanded: isMobile ? false : isExpanded,
    isMobileOpen,
    isHovered,
    activeItem,
    openSubmenu,
    toggleSidebar,
    toggleMobileSidebar,
    setIsHovered,
    setActiveItem,
    toggleSubmenu,
  };

  return (
    <SidebarContext.Provider value={value}>
      {children}
    </SidebarContext.Provider>
  );
};

// Menambahkan validasi prop untuk SidebarProvider
SidebarProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

