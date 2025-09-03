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
  FormControlLabel,
  Checkbox,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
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
import AddBoxIcon from "@mui/icons-material/AddBox";
import CancelPresentationIcon from "@mui/icons-material/CancelPresentation";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";
import AddTaskIcon from "@mui/icons-material/AddTask";
import SaveAsIcon from "@mui/icons-material/SaveAs";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import CancelScheduleSendIcon from "@mui/icons-material/CancelScheduleSend";
import DeleteForeverIcon from "@mui/icons-material/DeleteForever";
import { isEqual } from "lodash";
import tailwindColors from "../../../tailwindColors";
import ManageCard from "../../../components/common/ManageCardForm";
import useUpdateForm from "../../../hooks/useUpdateForms";
import FormTitle from "../../../components/common/FormTitle";
import FormHeader from "../../../components/common/FormHeader";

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
      boxShadow: 4,
      borderRadius: 2,
      p: 1.5,
      overflow: "hidden",
    }}
  >
    {children}
  </Box>
);

const initialNewRowState = {
  productType: "",
  packingCode1: "",
  packingCode2: "",
  jamMulai: "",
  jamSelesai: "",
  qty1: "",
  qty2: "",
  mx: false,
  cs: false,
  fh: false,
  keterangan: "",
};

const useSubmitDumpingData = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ createPayload, updatePayload }) => {
      const promises = [];
      if (createPayload.length > 0) {
        promises.push(
          fetch(`${import.meta.env.VITE_API_BASE_URL}/table/cocoa-record`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(createPayload),
          })
        );
      }
      if (updatePayload.length > 0) {
        promises.push(
          fetch(`${import.meta.env.VITE_API_BASE_URL}/table/cocoa-record`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(updatePayload),
          })
        );
      }
      const responses = await Promise.all(promises);
      for (const response of responses) {
        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.message || "Gagal menyimpan data");
        }
      }
      return Promise.all(responses.map((res) => res.json()));
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["dumpingData"]);
      alert("Data berhasil disimpan!");
    },
    onError: (error) => {
      alert(`Gagal menyimpan data: ${error.message}`);
    },
  });
};

const useDeleteDumpingData = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ ids }) => {
      const response = await fetch(
        `${import.meta.env.VITE_API_BASE_URL}/table/cocoa-record`,
        {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ids }), // Sesuai dengan backend Anda yang menerima {ids: [...]}
        }
      );
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Gagal menghapus data");
      }
      return response.json();
    },
    onSuccess: (data, variables) => {
      // Setelah berhasil, invalidasi query agar data tabel di-refresh
      queryClient.invalidateQueries({
        queryKey: ["table/cocoa-record", variables.formId],
      });
      alert("Baris berhasil dihapus dari database!");
    },
    onError: (error) => {
      alert(`Gagal menghapus data: ${error.message}`);
    },
  });
};

const useSubmitConditionData = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (payload) => {
      const { id, ...data } = payload;
      const method = id ? "PUT" : "POST";
      const body = id ? payload : [data];

      const response = await fetch(
        `${import.meta.env.VITE_API_BASE_URL}/table/condition`,
        {
          method,
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        }
      );
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Gagal menyimpan data kondisi");
      }
      return response.json();
    },
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["conditionData", variables.id_form],
      });
      alert("Data kondisi berhasil disimpan!");
    },
    onError: (error) => {
      alert(`Gagal menyimpan data kondisi: ${error.message}`);
    },
  });
};

export default function CocoaCakeDumpingRecord() {
  const { theme: globalTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();
  const effectRan = useRef(false);
  const initialFormId = location.state?.formId;
  const creationData = location.state?.creationData;
  const [currentFormId, setCurrentFormId] = useState(initialFormId);

  const [headerData, setHeaderData] = useState({
    tanggalDibuat: "",
    tanggalModifikasi: "",
    shift: "",
    group: "",
    operator: "-",
    checkedBy: "-",
    approvedBy: "-",
    releasedBy: "-",
  });

  const [titleData, setTitleData] = useState({
    reportName: "",
    reportId: "",
    formName: "",
  });

  const [tableData, setTableData] = useState([]);
  const [newRowData, setNewRowData] = useState(initialNewRowState);
  const [editingRow, setEditingRow] = useState(null);
  const [originalTableData, setOriginalTableData] = useState([]);

  const [conditionData, setConditionData] = useState({
    id: null,
    condition: "", // 'Normal' or 'Abnormal'
    description: "",
  });

  const { data: formDetails, isLoading: isLoadingFormDetails } = useFetchData(
    "form",
    currentFormId,
    !!currentFormId
  );
  const { data: users = [] } = useFetchData("user");

  const { data: allDumpingData = [], isLoading: isLoadingTable } = useFetchData(
    "table/cocoa-record",
    null
  );

  const { data: allConditionData = [] } = useFetchData(
    "table/condition",
    null,
    !!currentFormId
  );

  const { data: allListReports = [] } = useFetchData("list-report");
  const { data: allListForms = [] } = useFetchData("list-form");
  const reportId = formDetails?.id_report || creationData?.id_report;
  const { data: reportDetails } = useFetchData("report", reportId, !!reportId);

  const filteredDumpingData = useMemo(() => {
    if (!currentFormId || allDumpingData.length === 0) return [];
    return allDumpingData.filter((item) => item.id_form == currentFormId);
  }, [currentFormId, allDumpingData]);

  const { mutate: submitData, isPending: isSubmitting } =
    useSubmitDumpingData();
  const { mutate: deleteRow, isPending: isDeleting } = useDeleteDumpingData();
  const { mutate: submitCondition, isPending: isSubmittingCondition } =
    useSubmitConditionData();
  const { mutate: updateFormAction, isPending: isUpdatingForm } =
    useUpdateForm();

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
          created_by: 1,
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
          alert(
            `Terjadi kesalahan: ${error.message}\n\nAnda akan dikembalikan ke halaman sebelumnya.`
          );
          navigate(-1);
        }
      };

      createNewFormEntry();
      effectRan.current = true;
    }
  }, [creationData, initialFormId, location.pathname, navigate]);

  useEffect(() => {
    if (currentFormId && formDetails && users.length > 0) {
      const userMap = new Map(users.map((u) => [u.id, u.username]));
      const formatDate = (dateStr) => {
        if (!dateStr) return null;
        return new Date(dateStr).toLocaleDateString("id-ID", {
          day: "numeric",
          month: "numeric",
          year: "numeric",
        });
      };

      const formatUserAndDate = (userId, dateString) => {
        const user = userMap.get(userId);
        const date = formatDate(dateString);

        if (user && date) {
          return `${user} - ${date}`;
        }
        return "-";
      };

      setHeaderData({
        tanggalDibuat: formatDate(formDetails.date_created),
        tanggalModifikasi: formatDate(formDetails.date_modified),
        shift: formDetails.shift || "",
        group: formDetails.group || "",
        operator: userMap.get(formDetails.created_by) || "-",
        releasedBy: formatUserAndDate(
          formDetails.released_by,
          formDetails.released_date
        ),
        checkedBy: formatUserAndDate(
          formDetails.checked_by,
          formDetails.checked_date
        ),
        approvedBy: formatUserAndDate(
          formDetails.approved_by,
          formDetails.approved_date
        ),
      });
    } else if (creationData) {
      const today = new Date().toLocaleDateString("id-ID", {
        day: "numeric",
        month: "numeric",
        year: "numeric",
      });
      setHeaderData((prev) => ({
        ...prev,
        tanggalDibuat: today,
        tanggalModifikasi: today,
        operator: "-",
        releasedBy: "- / -",
        checkedBy: "- / -",
        approvedBy: "- / -",
      }));
    }
  }, [currentFormId, creationData, formDetails, users]);

  useEffect(() => {
    if (filteredDumpingData.length > 0) {
      const transformedData = filteredDumpingData.map((item) => ({
        id: item.id,
        no: item.no,
        productType: item.product_type,
        packingCode: item.packing_code,
        jamMulai: item.time_start,
        jamSelesai: item.time_end,
        qty: `${item.quantity1 || ""}/${item.quantity2 || ""}`,
        mx: item.mx === "true",
        cs: item.cs === "true",
        fh: item.fh === "true",
        keterangan: item.description,
      }));
      setTableData(transformedData);
      setOriginalTableData(JSON.parse(JSON.stringify(transformedData)));
    } else {
      setTableData([]);
      setOriginalTableData([]);
    }
  }, [filteredDumpingData]);

  useEffect(() => {
    if (
      reportDetails &&
      (formDetails || creationData) &&
      allListReports.length > 0 &&
      allListForms.length > 0
    ) {
      const listReport = allListReports.find(
        (lr) => lr.id === reportDetails.id_list_report
      );
      const listForm = allListForms.find(
        (lf) =>
          lf.id === formDetails?.id_list_form ||
          lf.id === creationData?.id_list_form
      );

      setTitleData({
        reportName: listReport?.name || "",
        reportId: reportDetails?.id || "",
        formName: listForm?.name || "",
      });
    }
  }, [reportDetails, allListReports, allListForms, formDetails, creationData]);

  useEffect(() => {
    if (currentFormId && allConditionData.length > 0) {
      const existingData = allConditionData.find(
        (d) => d.id_form == currentFormId && d.id_list_table === 46
      );
      if (existingData) {
        setConditionData({
          id: existingData.id,
          condition: existingData.condition,
          description: existingData.description,
        });
      }
    }
  }, [currentFormId, allConditionData]);

  const columns = useMemo(
    () => [
      { accessorKey: "no", header: "No.", size: 30 },
      { accessorKey: "productType", header: "Product Type", size: 90 },
      { accessorKey: "packingCode", header: "Packing Code", size: 95 },
      { accessorKey: "jamMulai", header: "Mulai", size: 50 },
      { accessorKey: "jamSelesai", header: "Selesai", size: 60 },
      { accessorKey: "qty", header: "Qty", size: 50 },
      {
        accessorKey: "mx",
        header: "Mx",
        size: 20,
        Cell: ({ cell }) => <Checkbox checked={cell.getValue()} readOnly />,
      },
      {
        accessorKey: "cs",
        header: "Cs",
        size: 20,
        Cell: ({ cell }) => <Checkbox checked={cell.getValue()} readOnly />,
      },
      {
        accessorKey: "fh",
        header: "FH",
        size: 20,
        Cell: ({ cell }) => <Checkbox checked={cell.getValue()} readOnly />,
      },
      { accessorKey: "keterangan", header: "Keterangan", size: 400 },
    ],
    []
  );

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewRowData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (e) => {
    const { name, checked } = e.target;
    setNewRowData((prev) => ({ ...prev, [name]: checked }));
  };

  const handleClear = () => {
    setNewRowData(initialNewRowState);
  };

  const handleAdd = () => {
    if (
      !newRowData.productType ||
      !newRowData.jamMulai ||
      !newRowData.jamSelesai
    ) {
      alert("Field harus diisi dengan lengkap");
      return;
    }
    if (newRowData.jamSelesai < newRowData.jamMulai) {
      alert("Jam Selesai tidak boleh lebih kecil dari Jam Mulai.");
      return;
    }

    const newEntry = {
      no: tableData.length + 1,
      productType: newRowData.productType,
      packingCode: `${newRowData.packingCode1}-${newRowData.packingCode2}`,
      jamMulai: newRowData.jamMulai,
      jamSelesai: newRowData.jamSelesai,
      qty: `${newRowData.qty1}/${newRowData.qty2}`,
      mx: newRowData.mx,
      cs: newRowData.cs,
      fh: newRowData.fh,
      keterangan: newRowData.keterangan,
    };

    setTableData((prev) => [...prev, newEntry]);
    handleClear();
  };

  const handleSetEditRow = (row) => {
    const [packingCode1, packingCode2] = row.original.packingCode.split("-");
    const [qty1, qty2] = row.original.qty.split("/");

    setNewRowData({
      productType: row.original.productType,
      packingCode1: packingCode1 || "",
      packingCode2: packingCode2 || "",
      jamMulai: row.original.jamMulai,
      jamSelesai: row.original.jamSelesai,
      qty1: qty1 || "",
      qty2: qty2 || "",
      mx: row.original.mx,
      cs: row.original.cs,
      fh: row.original.fh,
      keterangan: row.original.keterangan,
    });
    setEditingRow(row.original); // Simpan data baris asli yang sedang diedit
  };

  const handleCancelEdit = () => {
    setEditingRow(null);
    setNewRowData(initialNewRowState);
  };

  const handleUpdateRow = () => {
    if (newRowData.jamSelesai < newRowData.jamMulai) {
      alert("Jam Selesai tidak boleh lebih kecil dari Jam Mulai.");
      return;
    }

    const updatedEntry = {
      ...editingRow, // Pertahankan ID dan No dari baris asli
      productType: newRowData.productType,
      packingCode: `${newRowData.packingCode1}-${newRowData.packingCode2}`,
      jamMulai: newRowData.jamMulai,
      jamSelesai: newRowData.jamSelesai,
      qty: `${newRowData.qty1}/${newRowData.qty2}`,
      mx: newRowData.mx,
      cs: newRowData.cs,
      fh: newRowData.fh,
      keterangan: newRowData.keterangan,
    };

    setTableData((prev) =>
      prev.map((row) => (row.no === editingRow.no ? updatedEntry : row))
    );

    handleCancelEdit(); // Keluar dari mode edit setelah update
  };

  const handleDeleteRow = (rowToDelete) => {
    if (
      !window.confirm(
        `Apakah Anda yakin ingin menghapus baris nomor ${rowToDelete.original.no}?`
      )
    ) {
      return;
    }

    const { id, no } = rowToDelete.original;

    if (id) {
      deleteRow({ ids: [id], formId: currentFormId });
    } else {
      setTableData((prev) =>
        prev
          .filter((row) => row.no !== no)
          .map((row, index) => ({ ...row, no: index + 1 }))
      );
    }
  };

  const handleClearNewRows = () => {
    setTableData(originalTableData);
  };

  const handleSubmit = () => {
    if (!currentFormId) {
      alert("Form ID tidak valid. Tidak bisa menyimpan data.");
      return;
    }

    const recordsToCreate = [];
    const recordsToUpdate = [];

    tableData.forEach((row) => {
      const originalRow = originalTableData.find((oRow) => oRow.id === row.id);

      if (!row.id) {
        recordsToCreate.push(row);
      } else if (originalRow && !isEqual(row, originalRow)) {
        recordsToUpdate.push(row);
      }
    });

    const transformToPayload = (row) => {
      const [qty1, qty2] = row.qty.split("/");
      return {
        id: row.id,
        id_list_table: 10,
        id_form: currentFormId,
        no: row.no,
        product_type: row.productType,
        packing_code: row.packingCode,
        time_start: row.jamMulai,
        time_end: row.jamSelesai,
        quantity1: qty1 || null,
        quantity2: qty2 || null,
        mx: String(row.mx),
        cs: String(row.cs),
        fh: String(row.fh),
        description: row.keterangan || "-",
      };
    };

    const createPayload = recordsToCreate.map(transformToPayload);
    const updatePayload = recordsToUpdate.map(transformToPayload);

    if (createPayload.length === 0 && updatePayload.length === 0) {
      alert("Tidak ada data baru atau perubahan untuk disimpan.");
      return;
    }

    submitData({ createPayload, updatePayload });
  };

  const handleConditionChange = (event) => {
    setConditionData((prev) => ({ ...prev, condition: event.target.name }));
  };

  const handleConditionDescriptionChange = (event) => {
    setConditionData((prev) => ({ ...prev, description: event.target.value }));
  };

  const handleClearCondition = () => {
    setConditionData((prev) => ({ ...prev, condition: "", description: "" }));
  };

  const handleSubmitCondition = () => {
    if (!conditionData.condition) {
      alert("Kondisi (Normal/Abnormal) harus dipilih.");
      return;
    }
    const payload = {
      id: conditionData.id,
      id_list_table: 46,
      id_form: currentFormId,
      variable: "Tangkapan Magnet",
      condition: conditionData.condition,
      description: conditionData.description || "-",
    };
    submitCondition(payload);
  };

  const handleFormAction = (payload) => {
    updateFormAction({ formId: currentFormId, payload });
  };

  const table = useMaterialReactTable({
    columns,
    data: tableData,
    enableEditing: false,
    enableColumnResizing: false,
    layoutMode: "grid",
    enableFullScreenToggle: false,
    enableToolbarInternalActions: false,
    enableSorting: false,
    enableColumnActions: false,
    enableRowActions: true,
    muiTableContainerProps: {
      sx: {
        overflow: "auto",
      },
    },
    muiTableBodyCellProps: {
      sx: {
        padding: "0px 5px",
      },
    },
    muiTableHeadCellProps: {
      sx: {
        padding: "0px 5px",
        backgroundColor: "transparent",
        // textAlign: 'left',
        // fontWeight: 'bold'
      },
    },
    // initialState: { density: "compact" },
    displayColumnDefOptions: {
      "mrt-row-actions": {
        header: "",
        size: 60,
      },
    },
    muiTablePaperProps: {
      sx: {
        backgroundColor: "background.paper",
      },
    },
    muiTopToolbarProps: {
      sx: {
        backgroundColor: "transparent",
      },
    },
    muiBottomToolbarProps: {
      sx: {
        backgroundColor: "background.paper",
        // height:70,
      },
    },
    muiTableHeadProps: {
      sx: {
        backgroundColor: "transparent",
      },
    },
    renderRowActions: ({ row, table }) => (
      <Box sx={{ display: "flex", gap: "0rem" }}>
        <Tooltip title="Edit">
          <IconButton onClick={() => handleSetEditRow(row)}>
            <EditIcon />
          </IconButton>
        </Tooltip>
        <Tooltip title="Delete">
          <IconButton color="error" onClick={() => handleDeleteRow(row)}>
            <DeleteIcon />
          </IconButton>
        </Tooltip>
      </Box>
    ),
    // renderRowActions: ({ row }) => (
    //   <Box sx={{ display: "flex", gap: "0rem" }}>
    //     <Tooltip title="Edit">
    //       <IconButton onClick={() => handleSetEditRow(row)}>
    //         <EditIcon />
    //       </IconButton>
    //     </Tooltip>
    //     <Tooltip title="Delete">
    //       <IconButton color="error" onClick={() => handleDeleteRow(row)}>
    //         <DeleteIcon />
    //       </IconButton>
    //     </Tooltip>
    //   </Box>
    // ),

    renderTopToolbarCustomActions: () => (
      <Box sx={{ p: 1, width: "100%" }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
            mb: 0,
          }}
        >
          <Typography
            variant="subtitle1"
            sx={{
              mb: 0,
              color: (theme) =>
                theme.palette.mode === "dark"
                  ? tailwindColors["blue-light"][50]
                  : tailwindColors["blue-light"][950],
            }}
          >
            {editingRow
              ? `Edit Data Baris No. ${editingRow.no}`
              : "Input Data Dumping"}
          </Typography>

          <Box sx={{ display: "flex", gap: 1 }}>
            {editingRow ? (
              <>
                <Button
                  variant="contained"
                  onClick={handleUpdateRow}
                  size="small"
                  sx={{
                    backgroundColor: tailwindColors.success[800],
                    color: tailwindColors.white,
                    "&:hover": { backgroundColor: tailwindColors.success[600] },
                    fontSize: 12,
                    textTransform: "none",
                  }}
                >
                  Update
                </Button>
                <Button
                  variant="outlined"
                  onClick={handleCancelEdit}
                  size="small"
                  sx={{
                    color: tailwindColors.error[700],
                    borderColor: tailwindColors.error[300],
                    "&:hover": {
                      backgroundColor: tailwindColors.error[50],
                      borderColor: tailwindColors.error[400],
                    },
                    fontSize: 12,
                    textTransform: "none",
                  }}
                >
                  Cancel
                </Button>

                {/* <Tooltip title="Update">
                  <IconButton
                    onClick={handleUpdateRow}
                    sx={{ color: tailwindColors.success[600] }}
                  >
                    <SaveAsIcon />
                  </IconButton>
                </Tooltip>
                <Tooltip title="Cancel">
                  <IconButton
                    onClick={handleCancelEdit}
                    sx={{ color: tailwindColors.error[700] }}
                  >
                    <CancelScheduleSendIcon />
                  </IconButton>
                </Tooltip> */}
              </>
            ) : (
              <>
                <Button
                  variant="contained"
                  onClick={handleAdd}
                  size="small"
                  sx={{
                    backgroundColor: tailwindColors["blue-light"][800],
                    color: tailwindColors.white,
                    "&:hover": {
                      backgroundColor: tailwindColors["blue-light"][600],
                    },
                    fontSize: 12,
                    textTransform: "none",
                  }}
                >
                  Add
                </Button>
                <Button
                  variant="outlined"
                  onClick={handleClear}
                  size="small"
                  sx={{
                    color: tailwindColors.gray[700],
                    borderColor: tailwindColors.gray[300],
                    "&:hover": {
                      backgroundColor: tailwindColors.gray[50],
                      borderColor: tailwindColors.gray[400],
                    },
                    fontSize: 12,
                    textTransform: "none",
                  }}
                >
                  Clear
                </Button>
                {/* <Tooltip title="Add">
                  <IconButton
                    onClick={handleAdd}
                    sx={{ color: tailwindColors.brand[600] }}
                  >
                    <AddTaskIcon />
                  </IconButton>
                </Tooltip>
                <Tooltip title="Clear">
                  <IconButton
                    onClick={handleClear}
                    sx={{ color: tailwindColors.gray[700] }}
                  >
                    <DeleteForeverIcon />
                  </IconButton>
                </Tooltip> */}
              </>
            )}
          </Box>
        </Box>
        <Box
          sx={{
            display: "flex",
            gap: 1,
            flexWrap: "wrap",
            alignItems: "center",
            mb: 0,
          }}
        >
          <FormControl
            size="small"
            sx={{ minWidth: { xs: 80, sm: 100 }, fontSize: 12 }}
          >
            <InputLabel sx={{ fontSize: 12 }}>Product Type</InputLabel>
            <Select
              name="productType"
              value={newRowData.productType}
              label="Product Type"
              onChange={handleInputChange}
              sx={{ fontSize: 12 }}
            >
              <MenuItem value="GHC2111SDT" sx={{ fontSize: 12 }}>
                GHC2111SDT
              </MenuItem>
              <MenuItem value="GHC2011SDT" sx={{ fontSize: 12 }}>
                GHC2011SDT
              </MenuItem>
              <MenuItem value="CC111GHP" sx={{ fontSize: 12 }}>
                CC111GHP
              </MenuItem>
            </Select>
          </FormControl>
          <Box sx={{ display: "flex", alignItems: "center", gap: 0 }}>
            <TextField
              name="packingCode1"
              label="Packing Code"
              variant="outlined"
              size="small"
              value={newRowData.packingCode1}
              onChange={handleInputChange}
              sx={{ width: { xs: 80, sm: 90 } }}
              InputProps={{ sx: { fontSize: 12 } }}
              InputLabelProps={{ sx: { fontSize: 12 } }}
            />
            <Typography>-</Typography>
            <TextField
              name="packingCode2"
              variant="outlined"
              size="small"
              value={newRowData.packingCode2}
              onChange={handleInputChange}
              sx={{ width: 120 }}
              InputProps={{ sx: { fontSize: 12 } }}
              InputLabelProps={{ sx: { fontSize: 12 } }}
              sx={{ width: { xs: 80, sm: 90 } }}
            />
          </Box>
          <TextField
            name="jamMulai"
            label="Jam Mulai"
            type="time"
            size="small"
            InputLabelProps={{ shrink: true, sx: { fontSize: 12 } }}
            inputProps={{ style: { fontSize: 12 } }}
            value={newRowData.jamMulai}
            onChange={handleInputChange}
            sx={{ width: { xs: 60, sm: 80 } }}
          />
          <TextField
            name="jamSelesai"
            label="Jam Selesai"
            type="time"
            size="small"
            InputLabelProps={{ shrink: true, sx: { fontSize: 12 } }}
            inputProps={{ style: { fontSize: 12 } }}
            value={newRowData.jamSelesai}
            onChange={handleInputChange}
            sx={{ width: { xs: 60, sm: 80 } }}
          />
          <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
            <TextField
              name="qty1"
              label="Qty"
              variant="outlined"
              size="small"
              value={newRowData.qty1}
              onChange={handleInputChange}
              // sx={{ width: "70px" }}
              InputProps={{ sx: { fontSize: 12 } }}
              InputLabelProps={{ sx: { fontSize: 12 } }}
              sx={{ width: { xs: 40, sm: 50 } }}
            />
            <Typography sx={{ mx: -0.5 }}>/</Typography>
            <TextField
              name="qty2"
              variant="outlined"
              size="small"
              value={newRowData.qty2}
              onChange={handleInputChange}
              sx={{ width: "70px" }}
              InputProps={{ sx: { fontSize: 12 } }}
              InputLabelProps={{ sx: { fontSize: 12 } }}
              sx={{ width: { xs: 40, sm: 60 } }}
            />
          </Box>
          <FormControlLabel
            control={
              <Checkbox
                name="mx"
                checked={newRowData.mx}
                onChange={handleCheckboxChange}
                //  sx={{ p: 0.5 }}
              />
            }
            label="Mx"
            sx={{ "& .MuiTypography-root": { fontSize: 11 } }}
          />
          <FormControlLabel
            control={
              <Checkbox
                name="cs"
                checked={newRowData.cs}
                onChange={handleCheckboxChange}
                sx={{ p: 0.5 }}
              />
            }
            label="Cs"
            sx={{ "& .MuiTypography-root": { fontSize: 11 } }}
          />
          <FormControlLabel
            control={
              <Checkbox
                name="fh"
                checked={newRowData.fh}
                onChange={handleCheckboxChange}
                sx={{ p: 0.5 }}
              />
            }
            label="Fh"
            sx={{ "& .MuiTypography-root": { fontSize: 11 } }}
          />
          <TextField
            name="keterangan"
            label="Keterangan"
            variant="outlined"
            size="small"
            value={newRowData.keterangan}
            onChange={handleInputChange}
            sx={{ flexGrow: 1 }}
            InputProps={{ sx: { fontSize: 12 } }}
            InputLabelProps={{ sx: { fontSize: 12 } }}
          />
        </Box>
      </Box>
    ),

    renderBottomToolbarCustomActions: () => (
      <Box sx={{ display: "flex", gap: 1, p: 1 }}>
        <Button
          variant="contained"
          onClick={handleSubmit}
          disabled={isSubmitting}
          sx={{
            backgroundColor: tailwindColors["blue-light"][800],
            color: tailwindColors.white,
            "&:hover": { backgroundColor: tailwindColors["blue-light"][600] },
            fontSize: 12,
            textTransform: "none",
          }}
        >
          Submit
        </Button>
        <Button
          variant="outlined"
          onClick={handleClearNewRows}
          sx={{
            color: tailwindColors.error[700],
            borderColor: tailwindColors.error[300],
            "&:hover": {
              backgroundColor: tailwindColors.error[50],
              borderColor: tailwindColors.error[400],
            },
            fontSize: 12,
            textTransform: "none",
          }}
        >
          Clear
        </Button>
      </Box>
      // <Box sx={{ display: "flex", gap: 1, p: 1 }}>
      //   <Tooltip title="Submit">
      //     <span>
      //       <IconButton
      //         onClick={handleSubmit}
      //         disabled={isSubmitting}
      //         sx={{ color: tailwindColors.brand[600] }}
      //       >
      //         <CloudUploadIcon />
      //       </IconButton>
      //     </span>
      //   </Tooltip>
      //   <Tooltip title="Clear New Rows">
      //     <IconButton
      //       onClick={handleClearNewRows}
      //       sx={{ color: tailwindColors.gray[700] }}
      //     >
      //       <DeleteForeverIcon />
      //     </IconButton>
      //   </Tooltip>
      // </Box>
    ),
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
          secondary: {
            main: globalTheme === "dark" ? "#b0bec5" : "#78909c",
          },
          warning: { main: "#ffa726" },
        },
      }),
    [globalTheme]
  );

  return (
    <>
      {/* <PageMeta />
      <PageBreadcrumb pageTitle="Cocoa Cake Dumping Record" /> */}
      <Typography
        variant="subtitle1"
        sx={{
          mb: 1.5,
          fontSize: 11,
          color: (theme) =>
            theme.palette.mode === "dark"
              ? tailwindColors["blue-light"][50]
              : tailwindColors["blue-light"][950],
        }}
      >
        {titleData.reportName && titleData.formName
          ? `Report ${titleData.reportName}/no.${titleData.reportId} --- Form ${
              titleData.formName
            }/no.${currentFormId || ""}`
          : "Loading..."}
      </Typography>
      
      <ThemeProvider theme={theme}>
        <div className="col-span-12 space-y-2 xl:col-span-5">
          <CustomCard>
            <Grid container spacing={1}>
              <Grid item xs={12} sm={4} md={3}>
                <TextField
                  label="Tanggal Dibuat"
                  value={headerData.tanggalDibuat}
                  InputProps={{ readOnly: true, sx: { fontSize: 11 } }}
                  InputLabelProps={{ sx: { fontSize: 11 } }}
                  variant="outlined"
                  size="small"
                  fullWidth
                  sx={(theme) => ({
                    "& .MuiInputBase-root": {
                      backgroundColor: tailwindColors.gray[100],
                    },
                  })}
                />
              </Grid>
              <Grid item xs={12} sm={4} md={3}>
                <TextField
                  label="Tanggal Diubah"
                  value={headerData.tanggalModifikasi}
                  InputProps={{ readOnly: true, sx: { fontSize: 11 } }}
                  InputLabelProps={{ sx: { fontSize: 11 } }}
                  variant="outlined"
                  size="small"
                  fullWidth
                  sx={(theme) => ({
                    "& .MuiInputBase-root": {
                      backgroundColor: tailwindColors.gray[100],
                    },
                  })}
                />
              </Grid>
              <Grid item xs={12} sm={4} md={3}>
                <FormControl
                  fullWidth
                  size="small"
                  disabled={!!formDetails?.shift}
                  sx={(theme) => ({
                    ...(formDetails?.shift && {
                      "& .MuiInputBase-root": {
                        backgroundColor: tailwindColors.gray[100],
                      },
                    }),
                  })}
                >
                  <InputLabel sx={{ fontSize: 11 }}>Shift</InputLabel>
                  <Select
                    value={headerData.shift}
                    label="Shift"
                    onChange={(e) =>
                      setHeaderData({ ...headerData, shift: e.target.value })
                    }
                    sx={{ fontSize: 11 }}
                  >
                    <MenuItem value="1" sx={{ fontSize: 11 }}>
                      1
                    </MenuItem>
                    <MenuItem value="2" sx={{ fontSize: 11 }}>
                      2
                    </MenuItem>
                    <MenuItem value="3" sx={{ fontSize: 11 }}>
                      3
                    </MenuItem>
                    <MenuItem value="Non Shift" sx={{ fontSize: 11 }}>
                      Non Shift
                    </MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} sm={4} md={3}>
                <FormControl
                  fullWidth
                  size="small"
                  disabled={!!formDetails?.group}
                  sx={(theme) => ({
                    ...(formDetails?.group && {
                      "& .MuiInputBase-root": {
                        backgroundColor: tailwindColors.gray[100],
                      },
                    }),
                  })}
                >
                  <InputLabel sx={{ fontSize: 11 }}>Group</InputLabel>
                  <Select
                    value={headerData.group}
                    label="Group"
                    onChange={(e) =>
                      setHeaderData({ ...headerData, group: e.target.value })
                    }
                    sx={{ fontSize: 11 }}
                  >
                    <MenuItem value="A" sx={{ fontSize: 11 }}>
                      A
                    </MenuItem>
                    <MenuItem value="B" sx={{ fontSize: 11 }}>
                      B
                    </MenuItem>
                    <MenuItem value="C" sx={{ fontSize: 11 }}>
                      C
                    </MenuItem>
                    <MenuItem value="D" sx={{ fontSize: 11 }}>
                      D
                    </MenuItem>
                  </Select>
                </FormControl>
              </Grid>

              <Grid item xs={12} sm={4} md={4}>
                <TextField
                  label="Operator"
                  value={headerData.operator}
                  InputProps={{ readOnly: true, sx: { fontSize: 11 } }}
                  InputLabelProps={{ sx: { fontSize: 11 } }}
                  variant="outlined"
                  size="small"
                  fullWidth
                  sx={(theme) => ({
                    "& .MuiInputBase-root": {
                      backgroundColor: tailwindColors.gray[100],
                    },
                  })}
                />
              </Grid>
              <Grid item xs={12} sm={4} md={4}>
                <TextField
                  label="Released by"
                  value={headerData.releasedBy}
                  InputProps={{ readOnly: true, sx: { fontSize: 11 } }}
                  InputLabelProps={{ sx: { fontSize: 11 } }}
                  variant="outlined"
                  size="small"
                  fullWidth
                  sx={(theme) => ({
                    "& .MuiInputBase-root": {
                      backgroundColor: tailwindColors.gray[100],
                    },
                  })}
                />
              </Grid>

              <Grid item xs={12} sm={4} md={4}>
                <TextField
                  label="Checked By"
                  value={headerData.checkedBy}
                  InputProps={{ readOnly: true, sx: { fontSize: 11 } }}
                  InputLabelProps={{ sx: { fontSize: 11 } }}
                  variant="outlined"
                  size="small"
                  fullWidth
                  sx={(theme) => ({
                    "& .MuiInputBase-root": {
                      backgroundColor: tailwindColors.gray[100],
                    },
                  })}
                />
              </Grid>
              <Grid item xs={12} sm={4} md={4}>
                <TextField
                  label="Approved By"
                  value={headerData.approvedBy}
                  InputProps={{ readOnly: true, sx: { fontSize: 11 } }}
                  InputLabelProps={{ sx: { fontSize: 11 } }}
                  variant="outlined"
                  size="small"
                  fullWidth
                  sx={(theme) => ({
                    "& .MuiInputBase-root": {
                      backgroundColor: tailwindColors.gray[100],
                    },
                  })}
                />
              </Grid>
            </Grid>
          </CustomCard>

          <Paper
            elevation={4}
            sx={{
              borderRadius: 3,
              overflow: "hidden",
              bgcolor: "background.paper",
            }}
          >
            <MaterialReactTable table={table} />
          </Paper>

          <Grid container spacing={2}>
            <CustomCard>
              <Grid item xs={12} md={6}>
                <Typography
                  variant="subtitle1"
                  sx={{
                    mb: 0,
                    color: (theme) =>
                      theme.palette.mode === "dark"
                        ? tailwindColors["blue-light"][50]
                        : tailwindColors["blue-light"][950],
                  }}
                >
                  Kondisi Magnet
                </Typography>
                <TableContainer
                  component={Paper}
                  sx={{ boxShadow: 1, borderRadius: 1 }}
                >
                  <Table size="small">
                    <TableHead>
                      <TableRow>
                        <TableCell>Magnet</TableCell>
                        <TableCell align="center">Normal</TableCell>
                        <TableCell align="center">Abnormal</TableCell>
                        <TableCell>Keterangan</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      <TableRow>
                        <TableCell component="th" scope="row">
                          Tangkapan Magnet
                        </TableCell>
                        <TableCell align="center">
                          <Checkbox
                            name="Normal"
                            checked={conditionData.condition === "Normal"}
                            onChange={handleConditionChange}
                          />
                        </TableCell>
                        <TableCell align="center">
                          <Checkbox
                            name="Abnormal"
                            checked={conditionData.condition === "Abnormal"}
                            onChange={handleConditionChange}
                          />
                        </TableCell>
                        <TableCell>
                          <TextField
                            value={conditionData.description}
                            onChange={handleConditionDescriptionChange}
                            variant="standard"
                            fullWidth
                            InputProps={{ disableUnderline: true }}
                          />
                        </TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </TableContainer>
                <Box sx={{ display: "flex", gap: 1, mt: 1 }}>
                  <Button
                    variant="contained"
                    onClick={handleSubmitCondition}
                    disabled={isSubmittingCondition}
                    size="small"
                    sx={{
                      backgroundColor: tailwindColors["blue-light"][800],
                      color: tailwindColors.white,
                      "&:hover": {
                        backgroundColor: tailwindColors["blue-light"][600],
                      },
                      fontSize: 12,
                      textTransform: "none",
                    }}
                  >
                    Submit
                  </Button>
                  <Button
                    variant="outlined"
                    onClick={handleClearCondition}
                    size="small"
                    sx={{
                      color: tailwindColors.error[700],
                      borderColor: tailwindColors.error[300],
                      "&:hover": {
                        backgroundColor: tailwindColors.error[50],
                        borderColor: tailwindColors.error[400],
                      },
                      fontSize: 12,
                      textTransform: "none",
                    }}
                  >
                    Clear
                  </Button>
                </Box>
              </Grid>
            </CustomCard>

            <Grid item xs={12} md={6}>
              <Box sx={{ display: "flex", gap: 0 }}>
                <Box sx={{ width: "80%" }}>
                  <Typography
                    variant="subtitle1"
                    sx={{
                      mb: 0,
                      fontSize: 12,
                      color: (theme) =>
                        theme.palette.mode === "dark"
                          ? tailwindColors["blue-light"][50]
                          : tailwindColors["blue-light"][950],
                    }}
                    gutterBottom
                  >
                    Note:
                  </Typography>
                  <Typography
                    variant="subtitle2"
                    sx={{
                      mb: 0,
                      fontSize: 10.5,
                      color: (theme) =>
                        theme.palette.mode === "dark"
                          ? tailwindColors.gray[50]
                          : tailwindColors.gray[700],
                    }}
                    component="div"
                  >
                    <ul>
                      <li>Ceklis pada bagain:</li>
                      <li>
                        - Normal jika: semua yang tertangkap pada magnet normal
                        seperti biasanya
                        {/* <li>
                           semua yang tertangkap pada magnet normal seperti biasanya
                        </li>  */}
                      </li>
                      <li>
                        - Abnormal jika: yang tertangkap pada magnet tidak
                        normal seperti biasanya (batu, mur, machine part, dll)
                        {/* <li> 
                          yang tertangkap pada magnet tidak normal seperti biasanya (batu, mur, machine part, dll)
                        </li> */}
                      </li>
                    </ul>
                  </Typography>
                </Box>

                <Box sx={{ width: "20%" }}>
                  <Typography
                    variant="subtitle1"
                    sx={{
                      fontSize: 12,
                      mb: 0,
                      color: (theme) =>
                        theme.palette.mode === "dark"
                          ? tailwindColors["blue-light"][50]
                          : tailwindColors["blue-light"][950],
                    }}
                    gutterBottom
                  >
                    Keterangan:
                  </Typography>
                  <Typography
                    variant="subtitle2"
                    sx={{
                      mb: 0,
                      fontSize: 10.5,
                      color: (theme) =>
                        theme.palette.mode === "dark"
                          ? tailwindColors.gray[50]
                          : tailwindColors.gray[700],
                    }}
                    component="div"
                  >
                    <ul>
                      <li>MX = Mixer</li>
                      <li>CS = Cake SILO</li>
                      <li>FH = Feeder Hopper</li>
                    </ul>
                  </Typography>
                </Box>
              </Box>
            </Grid>
          </Grid>

          <ManageCard formDetails={formDetails} onUpdate={handleFormAction} />

          {/* <CustomCard>
            <Typography
              variant="subtitle1"
              sx={{
                mb: 0,
                color: (theme) =>
                  theme.palette.mode === "dark"
                    ? tailwindColors["blue-light"][50]
                    : tailwindColors["blue-light"][950],
              }}
            >
              Manage
            </Typography>
            <Typography variant="body2">
              Area ini akan diisi dengan deskripsi atau komponen lain nanti.
            </Typography>
          </CustomCard> */}
        </div>
      </ThemeProvider>
    </>
  );
}
