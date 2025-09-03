// src/styles/tableFormStyles.js

export const getTableFormStyles = (theme, tailwindColors) => ({
  muiTablePaperProps: {
    elevation: 0,
    sx: {
      width: '100%',
      fontFamily: '"Plus Jakarta Sans", sans-serif',
      borderRadius: '8px',
      border: 'none',
      boxShadow: "0px 12px 16px -4px rgba(16, 24, 40, 0.08), 0px 4px 6px -2px rgba(16, 24, 40, 0.03)",
    },
  },
  muiTopToolbarProps: {
    sx: {
      backgroundColor: theme === 'dark' ? tailwindColors.gray[900] : tailwindColors.white,
    },

    '& .MuiIconButton-root': {
        color: theme === 'dark' ? tailwindColors.gray[50] : tailwindColors.gray[50],
      },
  },
  muiTableHeadCellProps: {
    sx: {
      backgroundColor: theme === 'dark' ? tailwindColors['blue-light'][950] : tailwindColors['blue-light'][900],
      color: theme === 'dark' ? tailwindColors.gray[50] : tailwindColors['blue-light'][50],
      fontFamily: '"Plus Jakarta Sans", sans-serif',
      fontWeight: '400',
      '& .Mui-TableHeadCell-Content-sortIcon': {
          color: theme === 'dark' ? tailwindColors.gray[25] : tailwindColors['blue-light'][25],
      },
    },
  },
  muiTableBodyRowProps: {
    sx: {
      backgroundColor: theme === 'dark' ? tailwindColors.gray[900] : tailwindColors.white,
      '&:hover': {
        backgroundColor: theme === 'dark' ? tailwindColors.gray[800] : tailwindColors.gray[100],
      },
    },
  },
  muiTableBodyCellProps: {
    sx: {
      color: theme === 'dark' ? tailwindColors.gray[300] : tailwindColors.gray[800],
      borderBottom: `1px solid ${theme === 'dark' ? tailwindColors.gray[800] : tailwindColors.gray[200]}`,
    }
  },
  muiBottomToolbarProps: {
    sx: {
      backgroundColor: theme === 'dark' ? tailwindColors.gray[800] : tailwindColors.gray[50],
      color: theme === 'dark' ? tailwindColors.gray[100] : tailwindColors.gray[900],

      '& .MuiIconButton-root:not(:disabled)': {
        color: theme === 'dark' ? tailwindColors.gray[300] : tailwindColors.gray[600],
      },
      '& .Mui-disabled': {
        color: theme === 'dark' ? tailwindColors.gray[700] : tailwindColors.gray[400],
      },
      '& .MuiSelect-icon': {
        color: theme === 'dark' ? tailwindColors.gray[300] : tailwindColors.gray[600],
      }
      
    },
  },
  muiDialogProps: {
      PaperProps: {
          sx: {
              backgroundColor: theme === 'dark' ? tailwindColors.gray[800] : tailwindColors.white,
          }
      }
  },
});