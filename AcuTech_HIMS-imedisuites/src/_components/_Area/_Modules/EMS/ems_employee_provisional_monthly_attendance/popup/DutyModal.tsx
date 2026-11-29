import * as React from "react";
import {
  Modal,
  ModalDialog,
  DialogTitle,
  DialogActions,
  Grid,
  Button,
  Option,
  ModalClose,
  Divider,
} from "@mui/joy";
import { QuickCode } from "@acutech_modules/BMS/bms_item_price_list_entry_form/Ibms_item_price_list_entry_form";
import InputRF from "@acutech_lib/InputRF";
import SelectRF from "@acutech_lib/SelectRF";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import { vsCheckSelect } from "@acutech_utils/validationSchema";
import { toast } from "react-toastify";

interface IDefaultValue {
  txt_duty_notes: string;
  ddl_duty_assigned: number | null;
}

const defaultValue: IDefaultValue = {
  txt_duty_notes: "",
  ddl_duty_assigned: null,
};

const DutyModal = ({
  onClose,
  onHandleCheckIn,
  dutyAssignedList
}: {
  onClose: () => void;
  onHandleCheckIn: (dutyNumber: number, duty_notes: string) => void;
  dutyAssignedList: QuickCode[];}) => {
  const formMethods = useForm<IDefaultValue>({
    mode: "all",
    defaultValues: defaultValue,
  });

  const {
    getValues,
    reset,
    handleSubmit,
    watch,
    setValue,
    control,
    register,
    formState: { isValid: fromIsValid },
  } = formMethods;

  return (
    <Modal open={true} onClose={onClose}>
      <ModalDialog
        sx={{
          padding: "10px",
        }}
      >
        <ModalClose />
        <DialogTitle>Assign Duty</DialogTitle>
        <Divider />

        <FormProvider {...formMethods}>
          <Grid container spacing={2}>
            <Grid xs={12}>
              <SelectRF
                name={`ddl_duty_assigned`}
                label="Duty Assigned"
                isRefresh
                rules={{ ...vsCheckSelect("Duty Assigned") }}
              >
                {dutyAssignedList?.map((item: QuickCode, i: number) => (
                  <Option key={i} value={Number(item.value)}>
                    {item.description}
                  </Option>
                ))}
              </SelectRF>
            </Grid>

            <Grid xs={12}>
              <InputRF
                name={`txt_duty_notes`}
                label="Duty Assigned Notes"
                autoComplete="off"
              />
            </Grid>
          </Grid>
        </FormProvider>

        <DialogActions>
          <Button
            variant="solid"
            onClick={async () => {
              await handleSubmit(
                (param: IDefaultValue) => {
                  onHandleCheckIn &&
                    onHandleCheckIn(
                      param?.ddl_duty_assigned ?? 1,
                      param?.txt_duty_notes
                    );
                },
                (param: FieldErrors<IDefaultValue>) => {
                  const fieldError = (Object.keys(
                    param
                  )[0] as unknown) as IDefaultValue;
                  const eProperty = (fieldError as unknown) as keyof FieldErrors<
                    IDefaultValue
                  >;
                  toast.error(param[eProperty]?.message);
                }
              )();
            }}
          >
            Check-in
          </Button>
          <Button variant="outlined" color="danger" onClick={onClose}>
            Close
          </Button>
        </DialogActions>
      </ModalDialog>
    </Modal>
  );
};

export default DutyModal;
