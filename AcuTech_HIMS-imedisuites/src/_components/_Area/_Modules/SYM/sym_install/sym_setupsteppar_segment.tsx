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

interface Iprops {
  activeStep: number;
}

const Sym_setupsteppar_segment = ({ activeStep }: Iprops) => {

  return (
    <ActionContainer >
      <Stack sx={{ flexDirection: "row", justifyContent: "flex-end" }}>
        <Stepper sx={{ width: '100%' }}>
          <Step
            completed={activeStep >= 1}
            indicator={
              <StepIndicator color={activeStep > 0 ? "success" : "success"}>
                {activeStep >= 1 ? <Check /> : "1"}
              </StepIndicator>
            }
          >
            <Stack spacing={0.5} >
              <Typography color="success"  > Installation</Typography>
              <Typography color="success" level="body-sm"> Setup Installtion Details</Typography>
            </Stack>

          </Step>
          <Step
            completed={activeStep >= 2}
            indicator={
              <StepIndicator color={activeStep === 1 ? "success" : "success"}>
                {activeStep >= 2 ? <Check /> : "2"}
              </StepIndicator>}>
            <Stack spacing={0.5}>
              <Typography color={activeStep >= 1 ? "success" : "primary"}> Organization</Typography>
              <Typography level="body-sm" color={activeStep >= 1 ? "success" : "primary"}> Setup Organization </Typography>
            </Stack>
          </Step>
          <Step
            completed={activeStep >= 3}
            indicator={
              <StepIndicator color={activeStep === 2 ? "success" : "success"}>
                {activeStep >= 3 ? <Check /> : "3"}

              </StepIndicator>}>
            <Stack spacing={0.5}>
              <Typography color={activeStep >= 2 ? "success" : "primary"}> Location</Typography>
              <Typography level="body-sm" color={activeStep >= 2 ? "success" : "primary"}> Setup Location </Typography>
            </Stack>
          </Step>
        </Stepper>
      </Stack>
    </ActionContainer>

  );
};
export default Sym_setupsteppar_segment;
