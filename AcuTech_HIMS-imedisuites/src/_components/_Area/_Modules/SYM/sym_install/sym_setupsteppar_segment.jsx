"use client";
import * as React from "react";


import Stepper from '@mui/joy/Stepper';
import Step from '@mui/joy/Step';
import StepIndicator from '@mui/joy/StepIndicator';
import Box from '@mui/joy/Box';
import Stack from '@mui/joy/Stack';
import ActionContainer from "@acutech_CONTAINTER/ActionContainer";
import Typography from "@mui/joy/Typography";
import Check from '@mui/icons-material/Check';
const Sym_setupsteppar_segment = () => {
  return (
    <ActionContainer >
      <Stack sx={{ flexDirection: "row", justifyContent: "flex-end" }}>
        <Stepper sx={{ width: '100%' }}>
          <Step
            indicator={
              <StepIndicator variant="soft" color="success">
                <Check />
              </StepIndicator>
            }
          >
            <stack spacing={0.5} >
              <Typography color="success" level="title-xs"> Installation</Typography>
              <Typography color="success" level="body-xs"> Setup Installtion Details</Typography>
            </stack>

          </Step>
          <Step indicator={<StepIndicator variant="soft" color="primary">2</StepIndicator>}>
            <stack spacing={0.5}>
              <Typography level="title-xs" color="primary"> Organization</Typography>
              <Typography level="body-xs" color="primary"> Setup Organization </Typography>
            </stack>
          </Step>
          <Step indicator={<StepIndicator variant="soft" color="neutral">3</StepIndicator>}>
            <stack spacing={0.5}>
              <Typography level="title-xs"> Location</Typography>
              <Typography level="body-xs"> Setup Location </Typography>
            </stack>
          </Step>
        </Stepper>
      </Stack>
    </ActionContainer>

  );
};
export default Sym_setupsteppar_segment;
