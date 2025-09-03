import React from 'react';
import { Typography } from '@mui/material';
import tailwindColors from '../../tailwindColors'; // Pastikan path ini benar

const FormTitle = ({ title, formId }) => {
  return (
    <Typography
      variant="subtitle1"
      sx={{
        mb: 1.5,
        fontSize: 11,
        color: (theme) =>
          theme.palette.mode === 'dark'
            ? tailwindColors['blue-light'][50]
            : tailwindColors['blue-light'][950],
      }}
    >
      {title.reportName && title.formName
        ? `Report ${title.reportName} / no.${title.reportId} --- Form ${
            title.formName
          } / no.${formId || ''}`
        : 'Loading...'}
    </Typography>
  );
};

export default FormTitle;