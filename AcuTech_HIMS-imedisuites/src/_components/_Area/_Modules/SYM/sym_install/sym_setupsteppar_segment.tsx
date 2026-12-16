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
            // indicator={
            //   <StepIndicator variant="soft" color="success">
            //     <Check />
            completed={activeStep > 0}
            indicator={
              <StepIndicator color={activeStep > 0 ? "success" : "primary"}>
                {activeStep > 0 ? <Check /> : "1"}
              </StepIndicator>
            }
          >
            <Stack spacing={0.5} >
              <Typography color="success"  > Installation</Typography>
              <Typography color="success" level="body-sm"> Setup Installtion Details</Typography>
            </Stack>

          </Step>
          <Step
            // indicator={<StepIndicator variant="soft" color="primary">2
            completed={activeStep > 1}
            indicator={
              <StepIndicator color={activeStep === 1 ? "primary" : "neutral"}>
                {activeStep > 1 ? <Check /> : "2"}
              </StepIndicator>}>
            <Stack spacing={0.5}>
              <Typography color="primary"> Organization</Typography>
              <Typography level="body-sm" color="primary"> Setup Organization </Typography>
            </Stack>
          </Step>
          <Step indicator={
            <StepIndicator color={activeStep === 2 ? "primary" : "neutral"}>
              3
              {/* indicator={<StepIndicator variant="soft" color="neutral">3 */}


            </StepIndicator>}>
            <Stack spacing={0.5}>
              <Typography > Location</Typography>
              <Typography level="body-sm"> Setup Location </Typography>
            </Stack>
          </Step>
        </Stepper>
      </Stack>
    </ActionContainer>

  );
};
export default Sym_setupsteppar_segment;
