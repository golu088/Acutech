"use client";
import * as React from "react";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { Grid, Typography } from "@mui/joy";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import { IBillDetailsTabDetails } from "./IBms_bill_elect_item_sec";
import ReceiptIcon from "@mui/icons-material/Receipt";
interface IProps {
  tab_bill_details: IBillDetailsTabDetails;
}
const Bms_bill_details_seg = (props: IProps) => {
  const columns = props?.tab_bill_details?.columns;
  return (
    <LayoutSet1
      title={props?.tab_bill_details?.tab_display_name_1}
      widgetIcon={<ReceiptIcon sx={{ color: "#007475" }}></ReceiptIcon>}
    >
      <Grid container sx={containerSpacing2CSS}>
        {columns?.temp_bill_no?.column_visibility && (
          <Grid
            xs={12}
            sm={4}
            sx={{ order: columns?.temp_bill_no?.column_sequence_no }}
          >
            <Typography fontSize={"sm"} fontWeight="bold">
              {columns?.temp_bill_no?.column_display_name_1} {": 1234"}
            </Typography>
          </Grid>
        )}
        {columns?.bill_on?.column_visibility && (
          <Grid
            xs={12}
            sm={4}
            sx={{ order: columns?.bill_on?.column_sequence_no }}
          >
            <Typography fontSize={"sm"} fontWeight="bold">
              {columns?.bill_on?.column_display_name_1} {": 05 sep 2024"}
            </Typography>
          </Grid>
        )}
        {columns?.bill_by?.column_visibility && (
          <Grid
            xs={12}
            sm={4}
            sx={{ order: columns?.bill_by?.column_sequence_no }}
          >
            <Typography fontSize={"sm"} fontWeight="bold">
              {columns?.bill_by?.column_display_name_1}
              {": Aman"}
            </Typography>
          </Grid>
        )}
      </Grid>
    </LayoutSet1>
  );
};
export default React.memo(Bms_bill_details_seg);
Bms_bill_details_seg.displayName = "Bms_bill_details_seg";
