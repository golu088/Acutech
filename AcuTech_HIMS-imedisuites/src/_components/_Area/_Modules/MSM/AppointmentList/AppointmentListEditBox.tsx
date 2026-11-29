// import {
//   Box,
//   Button,
//   Grid,
//   List,
//   ListItem,
//   Paper,
//   Typography,
//   NoSsr,
//   ListItemAvatar,
//   Stack,
//   ListItemText,
//   InputLabel,
//   Tooltip,
//   TextField,
//   InputAdornment,
//   IconButton,
//   Divider,
//   Avatar,
//   MenuItem,
//   FormControlLabel,
//   Switch,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   DialogContentText,
// } from "@mui/material";

import * as React from "react";
import AddIcon from "@mui/icons-material/Add";
import CloseIcon from "@mui/icons-material/Close";

import { FormProvider, useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { Grid } from "@mui/joy";


interface Props {
  handleClose: (data: JSON) => void;
}

interface IinitValues { }
const AppointmentListEditBox: React.FC<Props> = ({ handleClose }) => {
  const initValues: IinitValues = {};

  const formMethods = useForm({
    mode: "onBlur",
    defaultValues: initValues,
  });
  const { getValues, reset, handleSubmit, watch, setValue } = formMethods;

  return (
    <FormProvider {...formMethods}>
      <Grid container spacing={1}>
        <div className="ml-2 mt-2">hello investigation</div>
      </Grid>
    </FormProvider>
  );
};

export default React.memo(AppointmentListEditBox);
