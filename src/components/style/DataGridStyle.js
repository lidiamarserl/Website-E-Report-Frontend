export const getPaperStyles = (theme, tailwindColors) => ({
  width: "100%",
  borderRadius: "8px",
  overflow: "hidden",
  border:
    theme === "dark" ? `1px solid ${tailwindColors.gray[800]}` : "none",
  boxShadow: "0px 12px 16px -4px rgba(16, 24, 40, 0.08), 0px 4px 6px -2px rgba(16, 24, 40, 0.03)",
  
});

export const getDataGridStyles = (theme, tailwindColors) => ({
  "&.MuiDataGrid-root": {
    border: "none",
    fontFamily: '"Plus Jakarta Sans", sans-serif',
    backgroundColor:
      theme === "dark"
        ? tailwindColors.gray[900]
        : tailwindColors.white,
  },

  "& .MuiDataGrid-columnHeaders": {
    minHeight: '40px !important',
    maxHeight: '40px !important',
    borderBottom: `1px solid ${
      theme === "dark"
        ? tailwindColors.gray[700]
        : tailwindColors.gray[200]
    }`,    
  },
  "& .MuiDataGrid-columnHeader": {
    backgroundColor:
      theme === "dark"
        ? tailwindColors["blue-light"][950]
        : tailwindColors["blue-light"][900],
    color:
      theme === "dark"
        ? tailwindColors.gray[50]
        : tailwindColors["blue-light"][50],
    fontWeight: "600",
    
  },
  "& .MuiDataGrid-columnHeaderTitle": {
    fontWeight: "600",
    textTransform: "uppercase",
    
  },

"& .MuiDataGrid-menuIcon, & .MuiDataGrid-sortIcon": {
    opacity: "1 !important", 
    transition: 'color 0.2s ease-in-out, fill 0.2s ease-in-out',
  },
  "& .MuiDataGrid-menuIcon button": {
    color: `${tailwindColors["blue-light"][100]} !important`,
  },
  "& .MuiDataGrid-sortIcon": {
    fill: `${tailwindColors["blue-light"][100]} !important`,
  },

  "& .MuiDataGrid-columnHeader:hover": {
    "& .MuiDataGrid-menuIcon button": {
        color: `${tailwindColors["blue-light"][50]} !important`,
    },
    "& .MuiDataGrid-sortIcon": {
        fill: `${tailwindColors["blue-light"][50]} !important`,
    }
  },
  "& .MuiDataGrid-columnHeader.Mui-sorted .MuiDataGrid-sortIcon": {
    fill: `${tailwindColors["blue-light"][25]} !important`,
  },

  "& .action-cell": {
    display: "flex",
    alignItems: "center",
    paddingTop: "0 !important",
    paddingBottom: "0 !important",
  },

  "& .MuiDataGrid-cell": {
    color:
      theme === "dark"
        ? tailwindColors.gray[300]
        : tailwindColors.gray[800],
    borderBottom: `1px solid ${
      theme === "dark"
        ? tailwindColors.gray[800]
        : tailwindColors.gray[200]
    }`,
    textAlign: 'left',
     fontSize: '13px',
    },

  "& .MuiDataGrid-row": {
    "&:hover": {
      backgroundColor:
        theme === "dark"
          ? tailwindColors.gray[800]
          : tailwindColors.gray[100],
    },
  },

  "& .MuiDataGrid-footerContainer": {
    minHeight: '40px !important',
    
    backgroundColor:
      theme === "dark"
        ? tailwindColors.gray[800]
        : tailwindColors.gray[50],
    color:
      theme === "dark"
        ? tailwindColors.gray[100]
        : tailwindColors.gray[900],
    borderTop: `1px solid ${
      theme === "dark"
        ? tailwindColors.gray[700]
        : tailwindColors.gray[200]
    }`,
  },
  "& .MuiTablePagination-toolbar": {
    minHeight: '40px !important',
    
  },

  "& .MuiTablePagination-root": {
    color: "inherit",
    fontFamily: '"Plus Jakarta Sans", sans-serif', 
    fontSize: '0.75rem',
  },
  "& .MuiTablePagination-selectLabel, & .MuiTablePagination-displayedRows": {
    fontFamily: '"Plus Jakarta Sans", sans-serif',
    fontSize: '0.75rem',
  },
  "& .MuiTablePagination-actions button": {
    color: theme === 'dark' ? tailwindColors.gray[300] : tailwindColors.gray[600],
  },
  "& .MuiTablePagination-actions button:disabled": {
    color: theme === 'dark' ? tailwindColors.gray[700] : tailwindColors.gray[400],
  },
  "& .MuiTablePagination-selectIcon": {
    color: theme === 'dark' ? tailwindColors.gray[300] : tailwindColors.gray[600],
  },
});