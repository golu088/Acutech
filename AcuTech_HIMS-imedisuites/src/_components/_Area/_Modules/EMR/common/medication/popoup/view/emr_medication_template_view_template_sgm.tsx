import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import { IMedicineTemplateHeader } from "@acutech_WEP_MASTER/EMR/emr_medicine_WEB/iemr_medicine_WEB";
import { Grid, Stack, Typography } from "@mui/joy";
import { SxProps } from "@mui/joy/styles/types";
import * as React from "react";

const CustomTypograpgy = React.memo(
  ({
    label,
    value,
    sxLabel,
    sxStack,
    sxValue,
  }: {
    label: string;
    value: string;
    sxLabel?: SxProps;
    sxStack?: SxProps;
    sxValue?: SxProps;
  }) => {
    const commonStyle: SxProps = {
      fontSize: "11px",
      fontWeight: "bold",
    };
    CustomTypograpgy.displayName = "CustomTypograpgy";

    return (
      <Stack
        direction={"row"}
        spacing={0.4}
        sx={{
          alignSelf: "flex-start",
          ...sxStack,
        }}
      >
        <Typography
          sx={{ ...commonStyle, minWidth: "111px", color: "black", ...sxLabel }}
          level="body-xs"
        >
          {label}
        </Typography>
        <Typography
          sx={{ ...commonStyle, minWidth: "5px", color: "black" }}
          level="body-xs"
        >
          :
        </Typography>
        <Typography
          sx={{ ...commonStyle, color: "#000000d4", ...sxValue }}
          level="body-xs"
        >
          {value}
        </Typography>
      </Stack>
    );
  }
);

interface IProps {
  template_header_details: IMedicineTemplateHeader;
}

const Emr_medication_template_view_template_sgm = ({
  template_header_details,
}: IProps) => {
  return (
    <Grid container sx={containerSpacing2CSS}>
      <Grid xs={12} sm={6} md={4.5}>
        <CustomTypograpgy
          label={"Template Name"}
          value={template_header_details?.medicine_template_name ?? ""}
        ></CustomTypograpgy>
      </Grid>

      <Grid xs={12} sm={6} md={4.5}>
        <CustomTypograpgy
          label={"Temp Display Name"}
          value={template_header_details?.medicine_template_display_name ?? ""}
        ></CustomTypograpgy>
      </Grid>

      <Grid xs={12} sm={6} md={3}>
        <CustomTypograpgy
          label={"Template Code"}
          value={template_header_details?.medicine_template_code ?? ""}
        ></CustomTypograpgy>
      </Grid>

      <Grid xs={12} sm={6} md={9}>
        <CustomTypograpgy
          label={"Description"}
          value={template_header_details?.description ?? ""}
        ></CustomTypograpgy>
      </Grid>

      <Grid xs={12} sm={6} md={3}>
        <CustomTypograpgy
          label={"Template Status"}
          value={
            template_header_details?.status === true ? "Active" : "Inactive"
          }
        ></CustomTypograpgy>
      </Grid>
    </Grid>
  );
};

export default React.memo(Emr_medication_template_view_template_sgm);
