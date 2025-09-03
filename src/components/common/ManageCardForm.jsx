import React from "react";
import { Box, Button, Typography } from "@mui/material";
import tailwindColors from "../../tailwindColors";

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

const ManageCard = ({ formDetails, onUpdate }) => {
  const handleAction = (actionType) => {
    let actionText = '';
    if (actionType === 'released_by') actionText = 'Release';
    if (actionType === 'checked_by') actionText = 'Check';
    if (actionType === 'approved_by') actionText = 'Approve';

    const confirmationMessage = `Apakah Anda yakin akan me-${actionText.toLowerCase()} form ini?`;

    if (window.confirm(confirmationMessage)) {
      const userId = 1; 
      const currentDate = new Date().toISOString().split("T")[0];
      const dateField = actionType.replace("_by", "_date");
      const payload = {
        [actionType]: userId,
        [dateField]: currentDate,
      };
      onUpdate(payload);
    }
  };

  return (
    <CustomCard>
      <Typography
        variant="subtitle1"
        sx={{
          mb: 1,
          color: (theme) =>
            theme.palette.mode === "dark"
              ? tailwindColors["blue-light"][50]
              : tailwindColors["blue-light"][950],
        }}
      >
        Manage
      </Typography>
      <Box sx={{ display: "flex", gap: 1 }}>
        <Button
          variant="contained"
          size="small"
          disabled={!!formDetails?.released_by}
          onClick={() => handleAction("released_by")}
          sx={{
            backgroundColor: tailwindColors["blue-light"][800],
            color: tailwindColors.white,
            "&:hover": { backgroundColor: tailwindColors["blue-light"][600] },
            fontSize: 12,
            textTransform: "none",
          }}
        >
          Release
        </Button>
        <Button
          variant="contained"
          size="small"
          disabled={!!formDetails?.checked_by}
          onClick={() => handleAction("checked_by")}
          sx={{
            backgroundColor: tailwindColors["blue-light"][800],
            color: tailwindColors.white,
            "&:hover": { backgroundColor: tailwindColors["blue-light"][600] },
            fontSize: 12,
            textTransform: "none",
          }}
        >
          Check
        </Button>
        <Button
          variant="contained"
          size="small"
          disabled={!!formDetails?.approved_by}
          onClick={() => handleAction("approved_by")}
          sx={{
            backgroundColor: tailwindColors["blue-light"][800],
            color: tailwindColors.white,
            "&:hover": { backgroundColor: tailwindColors["blue-light"][600] },
            fontSize: 12,
            textTransform: "none",
          }}
        >
          Approve
        </Button>
      </Box>
    </CustomCard>
  );
};

export default ManageCard;
