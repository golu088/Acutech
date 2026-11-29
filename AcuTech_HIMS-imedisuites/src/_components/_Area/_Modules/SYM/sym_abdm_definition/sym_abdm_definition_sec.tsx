"use client";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import { Grid } from "@mui/joy";
import * as React from "react";
import Sym_add_concept_code_seg from "./sym_add_concept_code_seg";
import { AllCommunityModule, ModuleRegistry } from "ag-grid-community";
ModuleRegistry.registerModules([AllCommunityModule]);

const Sym_abdm_definition_sec = () => {
  return (
    <Grid container sx={containerSpacing2CSS}>
      <Grid sm={12}>
        <Sym_add_concept_code_seg></Sym_add_concept_code_seg>
      </Grid>
    </Grid>
  );
};
export default React.memo(Sym_abdm_definition_sec);
Sym_abdm_definition_sec.displayName = "Sym_abdm_definition_sec";
