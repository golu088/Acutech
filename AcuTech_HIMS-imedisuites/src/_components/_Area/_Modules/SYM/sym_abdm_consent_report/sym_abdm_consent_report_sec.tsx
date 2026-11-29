"use client";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import { Grid } from "@mui/joy";
import * as React from "react";
import Sym_abdm_consent_report_seg from "./sym_abdm_consent_report_seg";

const Sym_abdm_consent_report_sec = () => {
  return (
    <Grid container sx={containerSpacing2CSS}>
      <Grid xs={12}>
        <Sym_abdm_consent_report_seg />
      </Grid>
    </Grid>
  );
};
export default React.memo(Sym_abdm_consent_report_sec);
Sym_abdm_consent_report_sec.displayName = "Sym_abdm_consent_report_sec";
