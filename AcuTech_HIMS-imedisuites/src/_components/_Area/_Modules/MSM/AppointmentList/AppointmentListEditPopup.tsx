//@ts-nocheck
import {
  Box,
  Button,
  Grid,
  List,
  ListItem,
  Paper,
  Typography,
  NoSsr,
  ListItemAvatar,
  Stack,
  ListItemText,
  InputLabel,
  Tooltip,
  TextField,
  InputAdornment,
  IconButton,
  Divider,
  Avatar,
  MenuItem,
  FormControlLabel,
  Switch,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  DialogContentText,
} from "@mui/material";

import * as React from "react";
import AddIcon from "@mui/icons-material/Add";
import CloseIcon from "@mui/icons-material/Close";

import { useForm } from "react-hook-form";
import { toast } from "react-toastify";

import AppointmentListEditBox from "./AppointmentListEditBox";

//   import ServiceListEditBox from "./ServiceListEditBox";

function AppointmentListEditPopup(props: dialougePopupsProps) {
  const { onClose, open, handleClose } = props;

  return (
    <React.Fragment>
      <Dialog onClose={handleClose} open maxWidth="sm" fullWidth>
        <DialogTitle sx={{ color: "#20a6bb" }}>Open Investigation</DialogTitle>
        <DialogContent sx={{ p: 0, ml: 3, mr: 3, mb: 2 }}>
          <IconButton
            size="small"
            aria-label="close"
            onClick={handleClose}
            sx={{
              position: "absolute",
              right: 8,
              top: 4,
              color: (theme) => theme.palette.grey[500],
            }}
          >
            <CloseIcon />
          </IconButton>

          <AppointmentListEditBox handleClose={handleClose}></AppointmentListEditBox>
        </DialogContent>
      </Dialog>
    </React.Fragment>
  );
}
export default React.memo(AppointmentListEditPopup);
