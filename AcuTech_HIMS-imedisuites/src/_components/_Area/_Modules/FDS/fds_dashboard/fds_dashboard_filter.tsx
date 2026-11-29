import { containerSpacing1CSS } from "@acutech_appearance/customStyle";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import DateTimePickerRF from "@acutech_lib/DateTimePickerRF";
import { Button, Grid } from "@mui/joy";
import { format, subDays } from "date-fns";
import * as React from "react";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import { toast } from "react-toastify";

interface IDefaultValue {
  fromDate: Date;
  toDate: Date;
}

const defaultValue: IDefaultValue = {
  fromDate: new Date(),
  toDate: new Date(),
};

interface IProps {
  onHandleSearchClick: (fromDate: Date, toDate: Date) => void;
}

const Fds_dashboard_filter = ({ onHandleSearchClick }: IProps) => {
  const formMethods = useForm<IDefaultValue>({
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

  const onHandleSearchBtnClick = async () => {
    const vValues = getValues();

    await handleSubmit(
      (param: IDefaultValue) => {
        onHandleSearchClick &&
          onHandleSearchClick(param?.fromDate, param?.toDate);
      },
      (param: FieldErrors<IDefaultValue>) => {
        const fieldError = (Object.keys(param)[0] as unknown) as IDefaultValue;
        const eProperty = (fieldError as unknown) as keyof FieldErrors<
          IDefaultValue
        >;
        toast.error(param[eProperty]?.message);
      }
    )();
  };

  return (
    <FormProvider {...formMethods}>
      <Grid
        container
        sx={{
          ...containerSpacing1CSS,
          "& .MuiInput-root": {
            width: "100%",
          },
        }}
      >
        <Grid xs={8} sm={8}>
          <DatePickerRF name="fromDate" disabled={true}></DatePickerRF>
        </Grid>

        {/* <Grid xs={12} sm={5} md={5}>
          <DateTimePickerRF name="toDate"></DateTimePickerRF>
        </Grid> */}

        {/* <Grid
          xs={12}
          sm={2}
          md={2}
          sx={{
            display: "flex",
            justifyContent: { xs: "center", sm: "left" },
          }}
        >
          <Button
            size="sm"
            onClick={onHandleSearchBtnClick}
            sx={{
              padding: "3px 13px",
              minHeight: "unset",
              height: "24px",
            }}
          >
            SEARCH
          </Button>
        </Grid> */}
      </Grid>
    </FormProvider>
  );
};

export default React.memo(Fds_dashboard_filter);
Fds_dashboard_filter.displayName = "Fds_dashboard_filter";
