import React from "react";
import { Link } from "react-router"; // Pastikan Anda menggunakan versi react-router yang tepat
import PropTypes from "prop-types";

export const DropdownItem = ({
  tag = "button",
  to,
  onClick,
  onItemClick,
  baseClassName = "block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900",
  className = "",
  children,
}) => {
  const combinedClasses = `${baseClassName} ${className}`.trim();

  // Fungsi yang akan dipanggil saat item di-klik
  const handleClick = (event) => {
    // Mencegah perilaku default jika tag adalah button
    if (tag === "button") {
      event.preventDefault();
    }
    // Memanggil fungsi prop jika ada
    if (onClick) onClick();
    if (onItemClick) onItemClick();
  };

  // Jika tag adalah 'a' (anchor/link) dan prop 'to' tersedia, render komponen Link
  if (tag === "a" && to) {
    return (
      <Link to={to} className={combinedClasses} onClick={handleClick}>
        {children}
      </Link>
    );
  }

  // Jika tidak, render sebagai button
  return (
    <button type="button" onClick={handleClick} className={combinedClasses}>
      {children}
    </button>
  );
};

// Menambahkan PropTypes untuk validasi props
DropdownItem.propTypes = {
  tag: PropTypes.oneOf(["a", "button"]),
  to: PropTypes.string,
  onClick: PropTypes.func,
  onItemClick: PropTypes.func,
  baseClassName: PropTypes.string,
  className: PropTypes.string,
  children: PropTypes.node.isRequired,
};