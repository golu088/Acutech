import React from "react";
import { Stack, Typography } from "@mui/joy";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import { SxProps } from "@mui/joy/styles/types";

interface IProps {
  label?: string;
  qty: string | undefined;
  unitLabel?: string;
  sx?:SxProps
}

const TotalAvailableQty: React.FC<IProps> = ({
  label = "Total Available Qty",
  qty,
  unitLabel ,
  sx
}) => {
  return (
    <Stack sx={{justifyContent: "flex-start",...sx }} flexDirection={"row"}>
      <FormLabelAT sx={{ alignSelf: "flex-end" }}>
        {label} :
      </FormLabelAT>

      <Typography
        level="title-sm"
        color="primary"
        sx={{ alignSelf: "flex-end", fontWeight: "bold", ml: "5px" ,fontSize:'11px'}}
      >
        {qty} {unitLabel && unitLabel !== "" ?`(${unitLabel})`:''}
      </Typography>
    </Stack>
  );
};

export default React.memo(TotalAvailableQty);
