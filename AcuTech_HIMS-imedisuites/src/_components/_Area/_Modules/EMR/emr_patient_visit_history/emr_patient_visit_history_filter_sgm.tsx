"use client";
import * as React from "react";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import InputRF from "@acutech_lib/InputRF";
import { Button, Grid, IconButton, Stack } from "@mui/joy";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import { toast } from "react-toastify";
import { vsTextFielderequired } from "@acutech_utils/validationSchema";
import { v4 as uuidv4 } from "uuid";
import ToggleButtonGroupRF from "@acutech_lib/ToggleButtonGroupRF";
import { format } from "date-fns";
import ClearAllIcon from "@mui/icons-material/ClearAll";
import SearchIcon from "@mui/icons-material/Search";
import { SxProps } from "@mui/joy/styles/types";
import { IvisitHistoryFilterDefaultValue } from "./Iemr_patient_visit_history";

const defaultValue: IvisitHistoryFilterDefaultValue = {
  tgl_btn_bill_type: "OPD",
  txt_registration_number: "",
  dt_from_date: null,
  dt_to_date: null,
  txt_booking_number: "",
};
interface IProps {
  onHandleFilterBn: (data: IvisitHistoryFilterDefaultValue) => void;

  reg_number?: string;
  isLoading: boolean;
  flag?: string;
  clearAll?: () => void;
}

const Emr_patient_visit_history_filter_sgm = ({
  ref,
  onHandleFilterBn,
  reg_number,
  isLoading,
  flag,
  clearAll,
}: IProps & {
  ref?: React.RefObject<unknown>;
}) => {
  const formMethods = useForm<IvisitHistoryFilterDefaultValue>({
    mode: "onBlur",
    defaultValues: defaultValue,
  });
  console.log("Registration_no", reg_number);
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

  const billTypeWatch = watch("tgl_btn_bill_type");
  const fromDateWatch = watch("dt_from_date");
  const toDateWatch = watch("dt_to_date");

  const onHandleFilterClick = async () => {
    const vValues = getValues();

    await handleSubmit(
      (param: IvisitHistoryFilterDefaultValue) => {
        debugger;
        onHandleFilterBn &&
          onHandleFilterBn({
            ...param,
            uid: uuidv4(),
            dt_from_date:
              param?.dt_from_date === null
                ? ""
                : format(param?.dt_from_date as Date, "yyyy-MM-dd"),
            dt_to_date:
              param?.dt_to_date === null
                ? ""
                : format(param?.dt_to_date as Date, "yyyy-MM-dd"),
          });
      },
      (param: FieldErrors<IvisitHistoryFilterDefaultValue>) => {
        const fieldError = (Object.keys(
          param
        )[0] as unknown) as IvisitHistoryFilterDefaultValue;
        const eProperty = (fieldError as unknown) as keyof FieldErrors<
          IvisitHistoryFilterDefaultValue
        >;
        toast.error(param[eProperty]?.message);
      }
    )();
  };

  React.useEffect(() => {
    debugger;
    if (reg_number && reg_number !== "") {
      debugger;
      setValue("txt_registration_number", reg_number ?? "");

      const vValues = getValues();
      onHandleFilterBn && onHandleFilterBn({ ...vValues, uid: uuidv4() });
    }
  }, [reg_number]);
  const vdata = watch("txt_registration_number");
  console.log("vdata", vdata);

  React.useEffect(() => {
    if (flag && flag !== "") {
      setValue("tgl_btn_bill_type", flag?.toUpperCase());
    }
  }, [flag]);

  // React.useEffect(() => {
  //   fClearAll();
  // }, [billTypeWatch]);

  const fClearAll = () => {
    reset({ ...defaultValue, tgl_btn_bill_type: billTypeWatch });
    clearAll && clearAll();
  };

  const buttonSx: SxProps = {
    minHeight: "24.8px",
    height: "24.8px",
  };

  return (
    <FormProvider {...formMethods}>
      <Grid container sx={containerSpacing2CSS} xs={12}>
        {/* <Grid xs={12} sm={2.3} md={1.8} lg={1.1}>
          <ToggleButtonGroupRF
            name="tgl_btn_bill_type"
            label={"Bill Type"}
            isRequired
            variant={"soft"}
            color="primary"
            togglesx={{
              display: "flex",
              flex: "1 1 auto",
              "& .MuiButton-root": {
                flexGrow: 1,
              },
            }}
            size="sm"
          >
            <Button value="IPD" size="sm">
              IPD
            </Button>

            <Button value="OPD" size="sm">
              OPD
            </Button>
          </ToggleButtonGroupRF>
        </Grid> */}

        {billTypeWatch === "OPD" && (
          <React.Fragment>
            <Grid xs={12} sm={2.4} md={2.3} lg={1.9}>
              <DatePickerRF
                name="dt_from_date"
                label="From Date"
                maxDate={toDateWatch}
                formControlSx={{
                  "& .MuiInput-root": {
                    width: "100%",
                  },
                }}
              ></DatePickerRF>
            </Grid>

            <Grid xs={12} sm={2.4} md={2.3} lg={1.9}>
              <DatePickerRF
                name="dt_to_date"
                label="To Date"
                minDate={fromDateWatch}
                formControlSx={{
                  "& .MuiInput-root": {
                    width: "100%",
                  },
                }}
              ></DatePickerRF>
            </Grid>

            <Grid xs={12} sm={2.5} md={2.5} lg={2}>
              <InputRF
                name="txt_registration_number"
                label={"UHID No."}
                isRequired
                rules={{ ...vsTextFielderequired("Registration No.") }}
              ></InputRF>
            </Grid>
          </React.Fragment>
        )}

        {billTypeWatch === "IPD" && (
          <Grid xs={12} sm={6} md={3} lg={2}>
            <InputRF
              name="txt_admission_number"
              label={"Admission No."}
              isRequired
              rules={{ ...vsTextFielderequired("Admission No.") }}
            ></InputRF>
          </Grid>
        )}

        <Grid
          xs={12}
          sm={billTypeWatch === "IPD" ? 3 : 2}
          md={3}
          lg={2}
          sx={{
            display: "flex",
            marginTop: { xs: "13px" },
            justifyContent: { xs: "center" },
          }}
        >
          <Stack
            spacing={{ xs: 5, sm: 2 }}
            direction={"row"}
            sx={{
              justifyContent: { xs: "center", sm: "left" },
            }}
          >
            <Button
              title="Search"
              size="sm"
              color="primary"
              startDecorator={<SearchIcon></SearchIcon>}
              sx={buttonSx}
              loading={isLoading ?? false}
              onClick={onHandleFilterClick}
            >
              SEARCH
            </Button>

            <IconButton
              title="Clear All"
              variant="soft"
              color="danger"
              sx={buttonSx}
              onClick={fClearAll}
            >
              <ClearAllIcon></ClearAllIcon>
            </IconButton>
          </Stack>
        </Grid>
      </Grid>
    </FormProvider>
  );
};

export default React.memo(Emr_patient_visit_history_filter_sgm);
Emr_patient_visit_history_filter_sgm.displayName =
  "Emr_patient_visit_history_filter_sgm";
