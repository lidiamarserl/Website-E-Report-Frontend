import React from 'react';
import {
  Box,
  Grid,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from '@mui/material';
import tailwindColors from '../../tailwindColors'; // Pastikan path ini benar

// Anda bisa memisahkan CustomCard ke file sendiri jika digunakan di banyak tempat
const CustomCard = ({ children }) => (
  <Box
    sx={{
      backgroundColor: (theme) => theme.palette.background.paper,
      boxShadow: 4,
      borderRadius: 2,
      p: 1.5,
      overflow: 'hidden',
    }}
  >
    {children}
  </Box>
);

const FormHeader = ({ headerData, formDetails, onHeaderChange }) => {
  return (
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
            sx={() => ({
              '& .MuiInputBase-root': {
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
            sx={() => ({
              '& .MuiInputBase-root': {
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
            sx={() => ({
              ...(formDetails?.shift && {
                '& .MuiInputBase-root': {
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
                onHeaderChange({ ...headerData, shift: e.target.value })
              }
              sx={{ fontSize: 11 }}
            >
              <MenuItem value="1" sx={{ fontSize: 11 }}>1</MenuItem>
              <MenuItem value="2" sx={{ fontSize: 11 }}>2</MenuItem>
              <MenuItem value="3" sx={{ fontSize: 11 }}>3</MenuItem>
              <MenuItem value="Non Shift" sx={{ fontSize: 11 }}>Non Shift</MenuItem>
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={12} sm={4} md={3}>
          <FormControl
            fullWidth
            size="small"
            disabled={!!formDetails?.group}
            sx={() => ({
              ...(formDetails?.group && {
                '& .MuiInputBase-root': {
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
                onHeaderChange({ ...headerData, group: e.target.value })
              }
              sx={{ fontSize: 11 }}
            >
              <MenuItem value="A" sx={{ fontSize: 11 }}>A</MenuItem>
              <MenuItem value="B" sx={{ fontSize: 11 }}>B</MenuItem>
              <MenuItem value="C" sx={{ fontSize: 11 }}>C</MenuItem>
              <MenuItem value="D" sx={{ fontSize: 11 }}>D</MenuItem>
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
            sx={() => ({
              '& .MuiInputBase-root': {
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
            sx={() => ({
              '& .MuiInputBase-root': {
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
            sx={() => ({
              '& .MuiInputBase-root': {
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
            sx={() => ({
              '& .MuiInputBase-root': {
                backgroundColor: tailwindColors.gray[100],
              },
            })}
          />
        </Grid>
      </Grid>
    </CustomCard>
  );
};

export default FormHeader;