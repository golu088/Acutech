"use client";
import * as React from "react";
import { Button, Stack, Modal, ModalDialog, DialogTitle, Grid } from "@mui/joy";
import InputRF from "@acutech_lib/InputRF";
import { FormProvider, useForm } from "react-hook-form";
import SelectRF from "@acutech_lib/SelectRF";
import SwitchRF from "@acutech_lib/SwitchRF";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import { iconSize_15px } from "@acutech_appearance/iconSize";
import SaveIcon from "@mui/icons-material/Save";
import { Close } from "@mui/icons-material";
type AdditionalFieldType = "txt_location";
interface IProp {
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  open: boolean;
  templateName: string;
  billingLineId: number;
  handleSaveTemplete: (
    temName: string,
    viewStatus: boolean,
    status: boolean,
    billingLineId: number,
  ) => Promise<void>;
}
interface ISubmit {
  txt_template_name: string;
  swt_status: boolean;
  swt_all: boolean;
}
const initValues: ISubmit = {
  txt_template_name: "",
  swt_status: true,
  swt_all: true,
};

const Dms_radiology_test_result_entry_save_tamplate_popup_segment = ({
  ref,
  ...props
}: IProp & {
  ref?: React.RefObject<unknown>;
}) => {
  const open = props?.open;
  const setOpen = props?.setOpen;
  const formMethods = useForm<ISubmit>({
    defaultValues: initValues,
  });
  const {
    getValues,
    reset,
    handleSubmit,
    getFieldState,
    watch,
    setFocus,
    register,
    setValue,
    formState: { isValid: fromIsValid },
    trigger,
  } = formMethods;
  React.useEffect(() => {
    if (props?.templateName) {
      setValue("txt_template_name", props?.templateName);
    }
  }, [props.templateName]);
  return (
    <FormProvider {...formMethods}>
      <Modal open={open} onClose={() => setOpen(false)} disableRestoreFocus>
        <ModalDialog sx={{ width: "22%" }}>
          {/* <DialogTitle>Template</DialogTitle> */}
          <Grid container sx={containerSpacing2CSS}>
            <Grid sm={12}>
              <InputRF
                name="txt_template_name"
                label="Template Name"
                autoFocus
                autoComplete="off"
              />
            </Grid>
            <Grid sm={12}>
              <Stack
                direction={"row"}
                sx={{
                  display: "flex",
                }}
              >
                <FormLabelAT>All/Self : </FormLabelAT>
                <SwitchRF
                  name="swt_all"
                  size="sm"
                  startDecorator="All"
                  endDecorator="Self"
                  sx={{
                    display: "flex",
                    alignSelf: "start",
                    marginLeft: "5px",
                  }}
                />
              </Stack>
            </Grid>
            <Grid sm={12}>
              <Stack
                direction={"row"}
                sx={{
                  display: "flex",
                }}
              >
                <FormLabelAT>Status : </FormLabelAT>
                <SwitchRF
                  name="swt_status"
                  size="sm"
                  sx={{
                    display: "flex",
                    alignSelf: "start",
                    marginLeft: "5px",
                  }}
                />
              </Stack>
            </Grid>
            <Grid
              sm={12}
              xs={12}
              sx={{ display: "flex", justifyContent: "center" }}
              gap={1}
            >
              <Button
                onClick={() => props?.setOpen(false)}
                size="sm"
                startDecorator={<Close sx={iconSize_15px} />}
                variant="soft"
                color="danger"
              >
                Close
              </Button>
              <Button
                onClick={() => {
                  props?.handleSaveTemplete(
                    getValues("txt_template_name"),
                    getValues("swt_all"),
                    getValues("swt_status"),
                    props?.billingLineId,
                  );
                }}
                startDecorator={<SaveIcon sx={iconSize_15px} />}
              >
                Submit
              </Button>
            </Grid>
          </Grid>
        </ModalDialog>
      </Modal>
    </FormProvider>
  );
};

export default React.memo(
  Dms_radiology_test_result_entry_save_tamplate_popup_segment,
);
Dms_radiology_test_result_entry_save_tamplate_popup_segment.displayName =
  "Dms_radiology_test_result_entry_save_tamplate_popup_segment";
