"use client";

import React, { createContext, useState, useContext, useEffect } from "react";
import PropTypes from "prop-types";

// Membuat context tanpa definisi tipe
const ThemeContext = createContext(undefined);

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState("light");
  const [isInitialized, setIsInitialized] = useState(false);

  // Efek ini hanya berjalan sekali di sisi klien untuk memuat tema dari localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    // Gunakan tema yang tersimpan, atau 'light' sebagai default
    const initialTheme = savedTheme || "light";

    setTheme(initialTheme);
    setIsInitialized(true);
  }, []);

  // Efek ini berjalan setiap kali tema atau status inisialisasi berubah
  useEffect(() => {
    // Pastikan kode hanya berjalan setelah tema awal dimuat
    if (isInitialized) {
      localStorage.setItem("theme", theme);
      const root = document.documentElement;
      if (theme === "dark") {
        root.classList.add("dark");
      } else {
        root.classList.remove("dark");
      }
    }
  }, [theme, isInitialized]);

  // Fungsi untuk mengganti tema
  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
  };

  const value = { theme, toggleTheme };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

// Custom hook untuk menggunakan tema
export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};

// Menambahkan validasi prop untuk provider
ThemeProvider.propTypes = {
  children: PropTypes.node.isRequired,
};