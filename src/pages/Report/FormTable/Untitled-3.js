//cocoacakedumpngreal
/* eslint-disable no-unused-vars */
import { useMemo, useState, useEffect, useRef } from "react";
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
  Typography,
  Grid,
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

const useFetchData = (queryKey, id, enabled = true) => {
  const url = id
    ? `${import.meta.env.VITE_API_BASE_URL}/${queryKey}/${id}`
    : `${import.meta.env.VITE_API_BASE_URL}/${queryKey}`;
  return useQuery({
    queryKey: id ? [queryKey, id] : [queryKey],
    queryFn: async () => {
      const response = await fetch(url);
      if (!response.ok)
        throw new Error(`Network response was not ok for ${url}`);
      const json = await response.json();
      return json.data || (id ? {} : []); // Return object if fetching by ID, array otherwise
    },
    enabled,
    refetchOnWindowFocus: false,
  });
};


const CustomCard = ({ children }) => (
  <Box
    sx={{
      backgroundColor: (theme) => theme.palette.background.paper,
      boxShadow: 3,
      borderRadius: 2,
      p: 3,
      overflow: "hidden",
    }}
  >
    {children}
  </Box>
);

export default function CocoaCakeDumpingRecord() {
  const { theme: globalTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();
  const effectRan = useRef(false);
  const initialFormId = location.state?.formId;
  const creationData = location.state?.creationData;
  const [currentFormId, setCurrentFormId] = useState(initialFormId);

  const [headerData, setHeaderData] = useState({
    tanggal: "",
    shift: "",
    group: "",
    operator: "-",
  });
  const [tableData, setTableData] = useState([]);

  const { data: formDetails, isLoading: isLoadingFormDetails } = useFetchData(
    "form",
    currentFormId,
    !!currentFormId
  );
  const { data: users = [], isLoading: isLoadingUsers } = useFetchData("user");

  useEffect(() => {
    if (creationData && !initialFormId && effectRan.current === false) {
      const createNewFormEntry = async () => {
        const today = new Date().toISOString().split("T")[0];
        const payload = {
          id_list_form: creationData.id_list_form,
          id_report: creationData.id_report,
          row: creationData.row,
          date_created: today,
          date_modified: today,
        };

        console.log("PAYLOAD YANG AKAN DIKIRIM:", payload);

        try {
          const response = await fetch(
            `${import.meta.env.VITE_API_BASE_URL}/form`,
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(payload),
            }
          );

          if (!response.ok) {
            const errorBody = await response.text();
            throw new Error(`Gagal membuat entri form: ${errorBody}`);
          }

          const newForm = await response.json();
          console.log("Berhasil membuat entri form baru:", newForm);

          setCurrentFormId(newForm.data.id);
          navigate(location.pathname, {
            state: { formId: newForm.data.id },
            replace: true,
          });
        } catch (error) {
          console.error("Error saat membuat entri form:", error);
        }
      };

      createNewFormEntry();
      effectRan.current = true;
    }
  }, [creationData, initialFormId, location.pathname, navigate]);

  useEffect(() => {
    if (currentFormId && formDetails && users.length > 0) {
      const userMap = new Map(users.map((u) => [u.id, u.username]));
      setHeaderData({
        tanggal: new Date(formDetails.date_created).toLocaleDateString(
          "id-ID",
          { day: "numeric", month: "long", year: "numeric" }
        ),
        shift: formDetails.shift || "",
        group: formDetails.group || "",
        operator: userMap.get(formDetails.created_by) || "-",
      });
    } else if (creationData) {
      setHeaderData((prev) => ({
        ...prev,
        tanggal: new Date().toLocaleDateString("id-ID", {
          day: "numeric",
          month: "long",
          year: "numeric",
        }),
        operator: "-",
      }));
    }
  }, [currentFormId, creationData, formDetails, users]);

  const columns = useMemo(
    () => [
      { accessorKey: "no", header: "No.", size: 75 },
      { accessorKey: "productType", header: "Product Type", size: 150 },
      { accessorKey: "packingCode", header: "Packing Code", size: 150 },
      { accessorKey: "jamMulai", header: "Jam Mulai", size: 120 },
      { accessorKey: "jamSelesai", header: "Jam Selesai", size: 120 },
      { accessorKey: "qty", header: "Qty", size: 80 },
      { accessorKey: "mx", header: "Mx", size: 80 },
      { accessorKey: "cs", header: "Cs", size: 80 },
      { accessorKey: "fh", header: "FH", size: 80 },
      { accessorKey: "keterangan", header: "Keterangan" },
    ],
    []
  );

  const table = useMaterialReactTable({
    columns,
    data: tableData,
    enableEditing: true,
    enableColumnResizing: true,
    layoutMode: "grid",
    muiTableContainerProps: {
      sx: {
        overflow: "auto",
      },
    },

    // enableGlobalFilter: false,
    // enableShowHideFilters: false,
    // enableHiding: false,
    // enableDensityToggle: false,
    enableFullScreenToggle: false,
    enableToolbarInternalActions: false
  });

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
          warning: { main: "#ffa726" },
        },
      }),
    [globalTheme]
  );

  return (
    <>
      <PageMeta />
      <PageBreadcrumb pageTitle="Cocoa Cake Dumping Record" />
      <ThemeProvider theme={theme}>
        <div className="col-span-12 space-y-6 xl-col-span-7">
          <CustomCard>
            <Grid container spacing={3}>
              <Grid item xs={12} sm={6} md={3}>
                <TextField
                  label="Tanggal"
                  value={headerData.tanggal}
                  InputProps={{ readOnly: true }}
                  variant="outlined"
                  fullWidth
                  size="small"
                />
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <FormControl fullWidth size="small">
                  <InputLabel>Shift</InputLabel>
                  <Select
                    value={headerData.shift}
                    label="Shift"
                    onChange={(e) =>
                      setHeaderData({ ...headerData, shift: e.target.value })
                    }
                  >
                    <MenuItem value="1">1</MenuItem>
                    <MenuItem value="2">2</MenuItem>
                    <MenuItem value="3">3</MenuItem>
                    <MenuItem value="Non Shift">Non Shift</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <FormControl fullWidth size="small">
                  <InputLabel>Group</InputLabel>
                  <Select
                    value={headerData.group}
                    label="Group"
                    onChange={(e) =>
                      setHeaderData({ ...headerData, group: e.target.value })
                    }
                  >
                    <MenuItem value="A">A</MenuItem>
                    <MenuItem value="B">B</MenuItem>
                    <MenuItem value="C">C</MenuItem>
                    <MenuItem value="D">D</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <TextField
                  label="Operator"
                  value={headerData.operator}
                  InputProps={{ readOnly: true }}
                  variant="outlined"
                  fullWidth
                  size="small"
                />
              </Grid>
            </Grid>
          </CustomCard>

          <MaterialReactTable table={table} />

          <CustomCard>
            <Typography variant="h6" gutterBottom>
              Deskripsi Tambahan
            </Typography>
            <Typography variant="body2">
              Area ini akan diisi dengan deskripsi atau komponen lain nanti.
            </Typography>
          </CustomCard>
        </div>
      </ThemeProvider>
    </>
  );
}
