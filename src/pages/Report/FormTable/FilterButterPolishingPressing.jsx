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
import { useTheme } from "../../../context/ThemeContext";
import { useLocation, useNavigate } from "react-router-dom";
import PageMeta from "../../../components/common/PageMeta";
import PageBreadcrumb from "../../../components/common/PageBreadCrumb";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import VisibilityIcon from "@mui/icons-material/Visibility";
import AddCircleOutlineRoundedIcon from "@mui/icons-material/AddCircleOutlineRounded";


export default function FilterButterPolishingPressing() {
    const { theme: globalTheme } = useTheme();
    const location = useLocation();

    useEffect(() => {
      const { formId, creationData } = location.state || {};

      console.log("Data diterima di Filter Butter Polishing Pressing: ");

      if(formId){
        console.log("Mode edit. Id form yang ada: ", formId);
      }
      else if(creationData){
        console.log("Mode buat baru: ", creationData);
      } else {
        console.log("Tidak ada data form spesifik yang diterima");
      }
    }, [location.state]);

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
          <>
            <PageMeta />
            <PageBreadcrumb pageTitle="Filter Butter Polishing Pressing" />
            <ThemeProvider theme={theme}>
              <div className="grid grid-cols-1 gap-1 md:gap-6">
                <div className="col-span-12 space-y-6 xl:col-span-7">
                  <h1>Halaman Filter Butter Polishing Pressing</h1>
                  <p>Cek console browser (F12) untuk melihat data yang dikirim.</p>
                </div>
              </div>
            </ThemeProvider>
          </>
        );
    
}