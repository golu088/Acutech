import { button2CSS } from "@acutech_appearance/customStyle";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import InputRF from "@acutech_lib/InputRF";
import { Button, Grid } from "@mui/joy";
import * as React from "react";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import { toast } from "react-toastify";
import {
  ICreditDebitDefaultValue,
  IUpiDefaultValue,
} from "./ibms_payment_mode";
import { IMoneyReceiptFormTabDetails } from "../bms_money_receipts/Ibms_money_receipts_segment";

//Dynamic validation applied after money receipt

const defaultValue: IUpiDefaultValue = {
  txt_upi_id: "",
  txt_transaction_number: "",
};

interface IProps {
  showSaveButton?: boolean;
  buttonText?: string;
  payableAmount?: number;
  onHanldePayButtonClick?: (data: ICreditDebitDefaultValue) => void;
  tab_payment_details?: IMoneyReceiptFormTabDetails;
  upiData?: IUpiDefaultValue;
  selectedModeCode?: string;
}

const BMS_payment_mode_upi_or_segement = ({
  tab_payment_details,
  showSaveButton,
  buttonText = "SAVE",
  payableAmount,
  onHanldePayButtonClick,
  upiData,
  selectedModeCode,
  ref,
}: IProps & {
  ref?: React.RefObject<unknown>;
}) => {
  const columns = tab_payment_details?.columns;
  const formMethods = useForm<IUpiDefaultValue>({
    mode: "onBlur",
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
  React.useImperativeHandle(ref, () => ({
    getData: async () => {
      let params: IUpiDefaultValue = {};
      await handleSubmit(
        (param: IUpiDefaultValue) => {
          params = param;
        },
        (param: FieldErrors<IUpiDefaultValue>) => {
          const fieldError = Object.keys(
            param,
          )[0] as unknown as IUpiDefaultValue;
          const eProperty =
            fieldError as unknown as keyof FieldErrors<IUpiDefaultValue>;
          toast.error(param[eProperty]?.message);
        },
      )();
      return params;
    },
    crearAll: async () => {
      reset({ ...defaultValue });
    },
  }));
  React.useEffect(() => {
    if (upiData) {
      reset({
        txt_upi_id: upiData?.txt_upi_id,
        txt_transaction_number: upiData?.txt_transaction_number,
      });
    }
  }, [upiData]);
  return (
    <React.Fragment>
      <FormProvider {...formMethods}>
        <Grid container spacing={2}>
          {columns?.txt_upi_id?.column_visibility &&
            selectedModeCode === "UPI" && (
              <Grid xs={12}>
                <InputRF
                  name="txt_upi_id"
                  label={columns?.txt_upi_id?.column_display_name_1}
                ></InputRF>
              </Grid>
            )}

          {columns?.txt_upi_transaction_number?.column_visibility && (
            <Grid xs={12}>
              <InputRF
                name="txt_transaction_number"
                label={
                  columns?.txt_upi_transaction_number?.column_display_name_1
                }
              ></InputRF>
            </Grid>
          )}
          {showSaveButton && (
            <Grid xs={12}>
              <Button
                fullWidth
                variant="outlined"
                color="primary"
                size="sm"
                // onClick={() => { handleProceedClick(); }}
                sx={{ ...button2CSS, marginTop: "15px" }}
              >
                {buttonText} {payableAmount}
              </Button>
            </Grid>
          )}
        </Grid>
      </FormProvider>
    </React.Fragment>
  );
};

export default React.memo(BMS_payment_mode_upi_or_segement);
BMS_payment_mode_upi_or_segement.displayName =
  "BMS_payment_mode_upi_or_segement";
