/* eslint-disable no-unused-vars */
import { useMemo, useState, useEffect  } from "react";
import {
  MRT_EditActionButtons,
  MRT_TablePagination,
  MaterialReactTable,
  useMaterialReactTable,
} from "material-react-table";
import {
  Box,
  Button,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Tooltip,
  LinearProgress,
  Chip,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
} from "@mui/material";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import { useTheme } from "../../context/ThemeContext";
import { useNavigate } from "react-router-dom";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import VisibilityIcon from "@mui/icons-material/Visibility";
import AddCircleOutlineRoundedIcon from "@mui/icons-material/AddCircleOutlineRounded";


export default function TableTable() {
    const { theme: globalTheme } = useTheme();

    const theme = useMemo(
        () =>
          createTheme({
            typography: {
              fontFamily: ['"Plus Jakarta Sans"', "sans-serif"].join(","),
              fontSize: 12,
            },
            palette: {
              mode: globalTheme,
              background: {
                default: globalTheme === "dark" ? "#1D2939" : "#F9FAFB",
                paper: globalTheme === "dark" ? "#101828" : "#ffffff",
              },
              warning: {
                main: "#ffa726",
              },
            },
          }),
        [globalTheme]
      );
    
      return (
        <ThemeProvider theme={theme}>
          <TableComponent />
        </ThemeProvider>
      );
    
}