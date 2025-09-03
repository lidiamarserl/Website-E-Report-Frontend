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
// import { fakeData, statusOptions } from "../../data/MakeData";
import { useTheme } from "../../context/ThemeContext";
import { useNavigate } from "react-router-dom";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import VisibilityIcon from "@mui/icons-material/Visibility";
import AddCircleOutlineRoundedIcon from "@mui/icons-material/AddCircleOutlineRounded";

//random status sementara
const statusOptions = ['Draft', 'In Review', 'Approved', 'Rejected'];
const useFetchData = (queryKey, url) => {
  return useQuery({
    queryKey: [queryKey],
    queryFn: async () => {
      try {
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error(`Network response was not ok for ${url}`);
        }
        const json = await response.json();
        return json.data || [];
      } catch (error) {
        console.error(`Error fetching ${queryKey}:`, error);
        throw error;
      }
    },
    refetchOnWindowFocus: false,
  });
};

const formatDate = (dateString) => {
  if (!dateString) return '-';
  const date = new Date(dateString);
  const options = {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  };
  return new Intl.DateTimeFormat('id-ID', options).format(date);
};


function useGetProcessedReports() {
  const { data: reports = [], isLoading: isLoadingReports } = useFetchData('reports', `${import.meta.env.VITE_API_BASE_URL}/report`);
  const { data: listReports = [], isLoading: isLoadingListReports } = useFetchData('listReports', `${import.meta.env.VITE_API_BASE_URL}/list-report`);
  const { data: users = [], isLoading: isLoadingUsers } = useFetchData('users', `${import.meta.env.VITE_API_BASE_URL}/user`);
  const { data: listFormReports = [], isLoading: isLoadingListFormReports } = useFetchData('listFormReports', `${import.meta.env.VITE_API_BASE_URL}/list-form-report`);
  const { data: forms = [], isLoading: isLoadingForms } = useFetchData('forms', `${import.meta.env.VITE_API_BASE_URL}/form`);

  const isLoading = isLoadingReports || isLoadingListReports || isLoadingUsers || isLoadingListFormReports || isLoadingForms;

  const processedData = useMemo(() => {
    if (isLoading || !reports.length) return [];

    const listReportMap = new Map(listReports.map(item => [item.id, item.name]));
    const userMap = new Map(users.map(item => [item.id, item.username]));

    return reports.map(report => {
      const requiredForms = listFormReports.filter(lfr => lfr.id_list_report === report.id_list_report);
      const jumlah_b = requiredForms.length;
      const submittedForms = forms.filter(f => f.id_report === report.id);
      const requiredFormIds = new Set(requiredForms.map(rf => rf.id_list_form));
      const jumlah_c = submittedForms.filter(sf => requiredFormIds.has(sf.id_list_form)).length;

      return {
        id: report.id,
        id_list_report: report.id_list_report,
        reportName: listReportMap.get(report.id_list_report) || 'Unknown Report',
        dateCreated: report.date_created,
        dateModified: report.date_modified,
        status: statusOptions[Math.floor(Math.random() * statusOptions.length)],
        progress: `${jumlah_c} of ${jumlah_b}`, 
        releaseBy: userMap.get(report.created_by) || 'Unknown User',
        checkedBy: '-', 
        acceptedBy: '-', 
      };
    });
  }, [reports, listReports, users, listFormReports, forms, isLoading]);

  return { data: processedData, isLoading };
}

function useGetReportList() {
  return useFetchData('reportList', `${import.meta.env.VITE_API_BASE_URL}/list-report`);
}

function useCreateReport() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (newReport) => {
      const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/report`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newReport),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Gagal menyimpan laporan baru.');
      }

      return response.json();
    },onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['reports'] });
    },
    onError: (error) => {
      console.error("Error saat membuat laporan:", error);
    }
  });
}

function TableComponent() {
  const [validationErrors, setValidationErrors] = useState({});
  const { data: processedReports, isLoading: isLoadingData, isError } = useGetProcessedReports();
  const navigate = useNavigate();

  const getInitialFormValues = () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0'); 
    const day = String(today.getDate()).padStart(2, '0');
    const todayFormatted = `${year}-${month}-${day}`;
    
    return {
      id_list_report: "",
      createdBy: "admin", 
      dateCreated: todayFormatted,
      date_modified: todayFormatted, 
    };
  };
  const [customFormValues, setCustomFormValues] = useState(getInitialFormValues());
  const { data: reportList = [], isLoading: isLoadingReports } = useGetReportList();

  const { mutateAsync: createReport, isPending: isCreatingReport } = useCreateReport();
  const { mutateAsync: updateUser, isPending: isUpdatingUser } = useUpdateUser();
  const { mutateAsync: deleteUser, isPending: isDeletingUser } = useDeleteUser();


  const columns = useMemo(
    () => [
      {
        accessorKey: "id",
        header: "Id",
        enableEditing: false,
        size: 80,
      },
      {
        accessorKey: "reportName",
        header: "Report Name",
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
        Cell: ({ cell }) => formatDate(cell.getValue()),
        size: 150,
      },
      {
        accessorKey: "dateModified",
        header: "Date Modified",
        enableEditing: false,
        Cell: ({ cell }) => formatDate(cell.getValue()),
        size: 150,
      },
      {
        accessorKey: "status",
        header: "Status",
        editVariant: "select",
        editSelectOptions: statusOptions,
        size: 120,
        Cell: ({ cell }) => {
          const status = cell.getValue();
          const colors = {
            Approved: "success",
            "In Review": "primary",
            Rejected: "error",
            Draft: "warning",
          };
          return (
            <Chip
              label={status}
              color={colors[status] || "default"}
              size="small"
            />
          );
        },
      },
      {
        accessorKey: "progress",
        header: "Progres",
        enableEditing: false,
        size: 120,
        Cell: ({ cell }) => (
            <Box sx={{ minWidth: 35 }}>{cell.getValue()}</Box>
        ),
      },
      {
        accessorKey: "releaseBy",
        header: "Release By",
        enableEditing: false,
        size: 120,
      },
      {
        accessorKey: "checkedBy",
        header: "Checked By",
        enableEditing: false,
        size: 120,
      },
      {
        accessorKey: "acceptedBy",
        header: "Accepted By",
        enableEditing: false,
        size: 120,
      },
    ],
    [validationErrors]
  );


  const handleCreateUser = async ({ table }) => {
    if (!customFormValues.id_list_report) {
      alert("Report Name harus dipilih.");
      return;
    }

    const payload = {
      id_list_report: customFormValues.id_list_report,
      created_by: 1,
      date_created: customFormValues.dateCreated,
      date_modified: customFormValues.date_modified,
    };

    try {
      await createReport(payload);
      alert('Laporan berhasil disimpan!');
      console.log(payload);
      
      table.setCreatingRow(null); 
    } catch (error) {
      alert(`Gagal menyimpan laporan: ${error.message}`);
      console.log(payload);
    }
    
  };

  const handleSaveUser = async ({ values, table }) => {
    setValidationErrors({});
    await updateUser(values);
    table.setEditingRow(null);
  };

  const openDeleteConfirmModal = (row) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      deleteUser(row.original.id);
    }
  };

  const table = useMaterialReactTable({
    columns,
    data: processedReports,
    createDisplayMode: "modal",
    editDisplayMode: "modal",
    enableEditing: true,
    getRowId: (row) => row.id,

    enableRowActions: true,
    // positionActionsColumn: "last",

    displayColumnDefOptions: {
      "mrt-row-actions": {
        header: "Action",
        // size: 120,
      },
    },

    enableDensityToggle: false,
    initialState: { density: "compact" },
    muiTableBodyCellProps: {
      sx: {
        padding: "0px 10px",
      },
    },
    muiToolbarAlertBannerProps: isError
      ? {
          color: "error",
          children: "Error loading data",
        }
      : undefined,
    muiTableContainerProps: {
      sx: {
        minHeight: "450px",
      },
    },
    onCreatingRowCancel: () => {
      setValidationErrors({});
      setCustomFormValues(getInitialFormValues());
    },
    onCreatingRowSave: handleCreateUser, 
    onEditingRowCancel: () => setValidationErrors({}),
    onEditingRowSave: handleSaveUser,

    renderCreateRowDialogContent: ({ table, row }) => (
      <>
        <DialogTitle variant="h3">Add New Report</DialogTitle>
        <DialogContent sx={{ display: "flex", flexDirection: "column", gap: "1.5rem", paddingTop: '20px !important' }}>
          <FormControl fullWidth>
            <InputLabel id="form-name-select-label">Report Name</InputLabel>
            <Select
              labelId="form-name-select-label"
              label="Report Name"
              value={customFormValues.id_list_report}
              onChange={(e) => setCustomFormValues({ ...customFormValues, id_list_report: e.target.value })}
              disabled={isLoadingReports}
            >
              {isLoadingReports && <MenuItem disabled>Loading reports...</MenuItem>}
              {reportList.map((report) => (
                <MenuItem key={report.id} value={report.id}>
                {report.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <TextField label="Created By" value={customFormValues.createdBy} disabled variant="outlined" />
          <TextField
            label="Date Created"
            type="date"
            value={customFormValues.dateCreated}
            disabled
            InputLabelProps={{ shrink: true }}
            variant="outlined"
          />
        </DialogContent>
        <DialogActions>
          <MRT_EditActionButtons variant="text" table={table} row={row} />
        </DialogActions>
      </>
    ),

    renderRowActions: ({ row, table }) => (
      <Box sx={{ display: "flex", gap: "0rem" }}>
        <Tooltip title="View">
          <IconButton onClick={() => alert(`Viewing ${row.original.reportName}`)}>
            <VisibilityIcon />
          </IconButton>
        </Tooltip>
        <Tooltip title="Edit">
          <IconButton onClick={() => navigate('/form-view',{
            state: { 
              listReportId: row.original.id_list_report, 
              reportId: row.original.id 
            }
          })}>
            <EditIcon/>
          </IconButton>
        </Tooltip>
        {/* <Tooltip title="Delete">
          <IconButton color="error" onClick={() => openDeleteConfirmModal(row)}>
            <DeleteIcon />
          </IconButton>
        </Tooltip> */}
      </Box>
    ),
    renderTopToolbarCustomActions: ({ table }) => (
      <Button
        variant="contained"
        onClick={() => table.setCreatingRow(true) }
        sx={{
          fontSize: "11px",
          fontFamily: "Plus Jakarta Sans, sans-serif",
          fontWeight: "bold",
        }}
      >
        Add Report
      </Button>
    ),
    state: {
      isLoading: isLoadingData,
      isSaving: isCreatingReport || isUpdatingUser || isDeletingUser,
      showAlertBanner: isError,
      showProgressBars: isLoadingData || isCreatingReport,
    },
  });

  return <MaterialReactTable table={table} />;
}


function useUpdateUser() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (report) => {
      console.log("Updating report (mock):", report);
      await new Promise((resolve) => setTimeout(resolve, 1000));
      return Promise.resolve();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['reports'] });
    }
  });
}

function useDeleteUser() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (reportId) => {
      console.log("Deleting report (mock):", reportId);
      await new Promise((resolve) => setTimeout(resolve, 1000));
      return Promise.resolve();
    },
    onSuccess: () => {
       queryClient.invalidateQueries({ queryKey: ['reports'] });
    }
  });
}


export default function TableReport() {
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
