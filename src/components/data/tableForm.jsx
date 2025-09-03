/* eslint-disable no-unused-vars */
import { useMemo, useState, useEffect } from "react";
import {
  MaterialReactTable,
  useMaterialReactTable,
} from "material-react-table";
import {
  Box,
  IconButton,
  Tooltip,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Typography,
  CircularProgress,
} from "@mui/material";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import { useLocation, useNavigate } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext";
import EditIcon from "@mui/icons-material/Edit";
import VisibilityIcon from "@mui/icons-material/Visibility";

const formRouteMap = {
  5: "/form-bagging-cake-output-report",
  20: "/form-block-off-output-report",
  10: "/form-ceklis-control-area-produksi",
  26: "/form-cleaning-output-report",
  21: "/form-cocoa-cake-dumping-record",
  25: "/form-cocoa-powder-output-report",
  8: "/form-deodorizing-observation-report",
  9: "/form-deodorizing-output-report",
  28: "/form-drying-output-report",
  33: "/form-filter-butter-polishing-pressing",
  35: "/form-grinding-section-report",
  11: "/form-layout-monitoring-glass-acrylic",
  13: "/form-layout-monitoring-glass-acrylic",
  15: "/form-layout-monitoring-glass-acrylic",
  16: "/form-metal-catcher-tempering",
  4: "/form-metal-detector",
  12: "/form-monitoring-glass",
  6: "/form-monitoring-temperatur-rh",
  24: "/form-oprd",
  23: "/form-oprp",
  18: "/form-polishing-filter-block-off",
  22: "/form-powder-plant-observation-report",
  32: "/form-pressing-monitoring-cycle",
  30: "/form-process-roasting",
  29: "/form-roasting-section-report",
  17: "/form-tempering-aasted",
  31: "/form-verifikasi-ccp",
  7: "/form-weighing-verification",
  27: "/form-winnowing-output-report",
};

const useFetchData = (queryKey, enabled = true) => {
  const url = `${import.meta.env.VITE_API_BASE_URL}/${queryKey}`;
  return useQuery({
    queryKey: [queryKey],
    queryFn: async () => {
      const response = await fetch(url);
      if (!response.ok)
        throw new Error(`Network response was not ok for ${url}`);
      const json = await response.json();
      return json.data || [];
    },
    enabled,
    refetchOnWindowFocus: false,
  });
};

const formatDate = (dateString) => {
  if (!dateString || dateString === "Belum diisi") return "Belum diisi";

  const date = new Date(dateString);
  const options = {
    day: "numeric",
    month: "long",
    year: "numeric",
  };
  return new Intl.DateTimeFormat("id-ID", options).format(date);
};

function TableComponent() {
  const [isCreating, setIsCreating] = useState(false);
  const [validationErrors, setValidationErrors] = useState({});
  const location = useLocation();
  const navigate = useNavigate();

  const [selectedListReportId, setSelectedListReportId] = useState(
    sessionStorage.getItem("selectedListReportId") ||
      location.state?.listReportId ||
      ""
  );
  const [selectedReportId, setSelectedReportId] = useState(
    sessionStorage.getItem("selectedReportId") || location.state?.reportId || ""
  );

  const [tableData, setTableData] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showReportNotFoundError, setShowReportNotFoundError] = useState(false);

  const { data: listReports = [], isLoading: isLoadingListReports } =
    useFetchData("list-report");
  const { data: reports = [], isLoading: isLoadingReports } =
    useFetchData("report");
  const { data: listFormReports = [], isLoading: isLoadingListFormReports } =
    useFetchData("list-form-report");
  const { data: listForms = [], isLoading: isLoadingListForms } =
    useFetchData("list-form");
  const { data: forms = [], isLoading: isLoadingForms } = useFetchData(
    "form",
    !!selectedReportId
  );

  const isLoadingInitialData =
    isLoadingListReports ||
    isLoadingReports ||
    isLoadingListFormReports ||
    isLoadingListForms;

  const reportIdOptions = useMemo(() => {
    if (!selectedListReportId) return [];
    return reports.filter(
      (report) => report.id_list_report === Number(selectedListReportId)
    );
  }, [selectedListReportId, reports]);

  useEffect(() => {
    if (selectedListReportId && !isLoadingInitialData) {
      if (reportIdOptions.length === 0) {
        setShowReportNotFoundError(true);
      } else {
        setShowReportNotFoundError(false);
      }
    }
  }, [selectedListReportId, reportIdOptions, isLoadingInitialData]);

  useEffect(() => {
    if (!selectedListReportId) {
      setTableData([]);
      return;
    }
    if (isLoadingInitialData) return;

    setIsProcessing(true);
    const listFormMap = new Map(listForms.map((item) => [item.id, item.name]));

    const requiredForms = listFormReports.filter(
      (lfr) => lfr.id_list_report === Number(selectedListReportId)
    );

    const emptyData = requiredForms.map((reqForm) => ({
      id: "-",
      id_list_form: reqForm.id_list_form,
      formName:
        listFormMap.get(reqForm.id_list_form) || "Nama Form Tidak Ditemukan",
      dateCreated: "Belum diisi",
      dateModified: "Belum diisi",
      releaseBy: "Belum diisi",
      checkedBy: "Belum diisi",
      approvedBy: "Belum diisi",
      status: "Belum diisi",
      progress: 0,
      row: reqForm.row,
    }));

    emptyData.sort((a, b) => a.row - b.row);
    setTableData(emptyData);
    setIsProcessing(false);
  }, [selectedListReportId, isLoadingInitialData, listFormReports, listForms]);

  useEffect(() => {
    if (!selectedReportId || isLoadingForms) {
      setTableData((prevData) =>
        prevData.map((row) => ({
          ...row,
          id: "-",
          dateCreated: "Belum diisi",
          dateModified: "Belum diisi",
          releaseBy: "Belum diisi",
          checkedBy: "Belum diisi",
          approvedBy: "Belum diisi",
          status: "Belum diisi",
          progress: 0,
        }))
      );
      return;
    }

    setIsProcessing(true);
    const relevantForms = forms.filter(
      (form) => form.id_report == selectedReportId
    );

    const submittedFormMap = new Map(
      relevantForms.map((item) => {
        const key = `${item.id_list_form}-${item.row}`;
        return [key, item];
      })
    );

    setTableData((prevData) =>
      prevData.map((row) => {
        const lookupKey = `${row.id_list_form}-${row.row}`;
        const submittedForm = submittedFormMap.get(lookupKey);
        if (submittedForm) {
          return {
            ...row,
            id: submittedForm.id,
            dateCreated: submittedForm.date_created,
            dateModified: submittedForm.date_modified,
            releaseBy: submittedForm.released_by,
            checkedBy: submittedForm.checked_by,
            approvedBy: submittedForm.approved_by,
            status: ["Approved", "In Review", "Rejected", "Draft"][
              Math.floor(Math.random() * 4)
            ],
            progress: Math.floor(Math.random() * 101),
          };
        }
        return {
          ...row,
          id: "-",
          dateCreated: "Belum diisi",
          dateModified: "Belum diisi",
          releaseBy: "Belum diisi",
          checkedBy: "Belum diisi",
          approvedBy: "Belum diisi",
          status: "Belum diisi",
          progress: 0,
        };
      })
    );
    setIsProcessing(false);
  }, [selectedReportId, forms, isLoadingForms]);

  useEffect(() => {
    if (selectedListReportId) {
      sessionStorage.setItem("selectedListReportId", selectedListReportId);
    } else {
      sessionStorage.removeItem("selectedListReportId");
    }
  }, [selectedListReportId]);

  useEffect(() => {
    if (selectedReportId) {
      sessionStorage.setItem("selectedReportId", selectedReportId);
    } else {
      sessionStorage.removeItem("selectedReportId");
    }
  }, [selectedReportId]);

  const handleListReportChange = (event) => {
    setShowReportNotFoundError(false);
    setSelectedListReportId(event.target.value);
    setSelectedReportId("");
  };

  const handleReportIdChange = (event) => {
    setSelectedReportId(event.target.value);
  };

  const columns = useMemo(
    () => [
      { accessorKey: "id", header: "Id", enableEditing: false, size: 80 },
      {
        accessorKey: "formName",
        header: "Form Name",
        enableEditing: false,
        // size: 300,
        muiEditTextFieldProps: {
          required: true,
          error: !!validationErrors?.formName,
          helperText: validationErrors?.formName,
          onFocus: () =>
            setValidationErrors({
              ...validationErrors,
              formName: undefined,
            }),
        },
      },
      {
        accessorKey: "dateCreated",
        header: "Date Created",
        enableEditing: false,
        size: 150,
        Cell: ({ cell }) => formatDate(cell.getValue()),
      },
      {
        accessorKey: "dateModified",
        header: "Date Modified",
        enableEditing: false,
        size: 150,

        Cell: ({ cell }) => formatDate(cell.getValue()),
      },
      { accessorKey: "status", header: "Status", size: 120 },
      {
        accessorKey: "progress",
        header: "Progress",
        enableEditing: false,
        size: 100,
      },
      {
        accessorKey: "releaseBy",
        header: "Release By",
        enableEditing: false,
        size: 150,
      },
      {
        accessorKey: "checkedBy",
        header: "Checked By",
        enableEditing: false,
        size: 150,
      },
      {
        accessorKey: "approvedBy",
        header: "Approved By",
        enableEditing: false,
        size: 150,
      },
    ],
    []
  );

  const handleEdit = async (row) => {
    const { id, id_list_form, row: rowNumber } = row.original;
    const destinationRoute = formRouteMap[id_list_form];

    if (!destinationRoute) {
      alert(`Rute untuk Form ID ${id_list_form} tidak didefinisikan.`);
      return;
    }

    if (id !== "-") {
      navigate(destinationRoute, {
        state: { formId: id },
      });
    } else {
      setIsCreating(true);
      try {
        const today = new Date().toISOString().split("T")[0];
        const payload = {
          id_list_form: id_list_form,
          id_report: selectedReportId,
          row: rowNumber,
          date_created: today,
          date_modified: today,
          created_by: 1,
        };

        const response = await fetch(
          `${import.meta.env.VITE_API_BASE_URL}/form`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          }
        );

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.message || "Gagal membuat form baru.");
        }

        const newForm = await response.json();
        const newFormId = newForm.data.id;

        // Jika berhasil, navigasi ke halaman form dengan ID yang baru dibuat
        navigate(destinationRoute, {
          state: { formId: newFormId },
        });
      } catch (error) {
        console.error("Gagal membuat form:", error);
        alert(`Terjadi kesalahan: ${error.message}`);
      } finally {
        setIsCreating(false);
        l;
      }
    }
  };

  const table = useMaterialReactTable({
    columns,
    data: tableData,
    enableEditing: true,
    getRowId: (row) => row.id,
    enableRowActions: true,
    enableStickyHeader: true,
    // positionActionsColumn: "last",
    initialState: { density: "compact" },

    muiTableBodyCellProps: {
      sx: {
        padding: "0px 10px",
      },
    },
    displayColumnDefOptions: {
      "mrt-row-actions": {
        header: "Action",
        size: 120,
      },
    },
    muiTableContainerProps: { sx: { maxHeight: "68vh" } },
    state: {
      isLoading: isLoadingInitialData || isProcessing,
      showProgressBars: isLoadingInitialData || isProcessing || isCreating, // Tambahkan isCreating
    },
    renderTopToolbarCustomActions: () => (
      <Box sx={{ padding: "10px", fontSize: 11, width: "100%" }}>
        <Box sx={{ display: "flex", gap: "1rem", alignItems: "center" }}>
          <FormControl size="small" sx={{ minWidth: 220 }}>
            <InputLabel sx={{ fontSize: 12 }}>Pilih Nama Report</InputLabel>
            <Select
              value={selectedListReportId}
              label="Pilih Nama Report"
              onChange={handleListReportChange}
              sx={{ fontSize: 12 }}
              disabled={isLoadingInitialData}
            >
              {listReports.map((report) => (
                <MenuItem
                  key={report.id}
                  value={report.id}
                  sx={{ fontSize: 12 }}
                >
                  {report.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl
            size="small"
            sx={{ minWidth: 150 }}
            disabled={
              !selectedListReportId ||
              isLoadingReports ||
              reportIdOptions.length === 0
            }
          >
            <InputLabel sx={{ fontSize: 12 }}>Pilih ID Report</InputLabel>
            <Select
              value={selectedReportId}
              label="Pilih ID Report"
              onChange={handleReportIdChange}
              sx={{ fontSize: 12 }}
            >
              {reportIdOptions.map((report) => (
                <MenuItem
                  key={report.id}
                  value={report.id}
                  sx={{ fontSize: 12 }}
                >
                  {report.id}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          {showReportNotFoundError && !isProcessing && (
            <Typography
              color="error"
              sx={{ fontSize: 11, alignSelf: "center", marginLeft: "-0.5rem" }}
            >
              Report tidak ditemukan, silahkan buat!
            </Typography>
          )}
          {(isLoadingInitialData || isProcessing) && (
            <CircularProgress size={24} />
          )}
        </Box>
      </Box>
    ),
    renderRowActions: ({ row, table }) => (
      <Box sx={{ display: "flex", gap: "0rem" }}>
        <Tooltip title="View">
          <IconButton disabled={isCreating}>
            <VisibilityIcon />
          </IconButton>
        </Tooltip>
        <Tooltip title="Edit">
          <IconButton onClick={() => handleEdit(row)} disabled={isCreating}>
            <EditIcon />
          </IconButton>
        </Tooltip>
      </Box>
    ),
  });

  return <MaterialReactTable table={table} />;
}

export default function TableForm() {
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
          warning: { main: "#ffa726" },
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
