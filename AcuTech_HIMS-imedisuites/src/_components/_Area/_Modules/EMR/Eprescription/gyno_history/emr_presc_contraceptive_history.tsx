import React from "react";
import { Grid, Option } from "@mui/joy";
import { containerSpacing1CSS } from "@acutech_appearance/customStyle";
import { FormProvider, useForm } from "react-hook-form";
import InputRF from "@acutech_lib/InputRF";
import SwitchRF from "@acutech_lib/SwitchRF";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import { IGynoHisRes } from "../IEprescription";
import SelectRF from "@acutech_lib/SelectRF";
import { IContraceptiveHistoryColumn } from "../IEPrescriptionFormRule";

export interface IDefaultValue {
  swt_previous_contraceptive: boolean;
  txt_type: string;
  txt_duration: string;
  txt_duration_since_stop: string;
  ddl_since_stop_duration_unit: string;
}
const defaultValue: IDefaultValue = {
  swt_previous_contraceptive: false,
  txt_type: "",
  txt_duration: "",
  txt_duration_since_stop: "",
  ddl_since_stop_duration_unit: "",
};

interface IProps {
  formColumn: IContraceptiveHistoryColumn | undefined;
  gynoHisData: IGynoHisRes | undefined;
  isFinal:boolean;
}

interface IUnit{
  value:string,
  label:string
}

const Emr_presc_contraceptive_history = ({
  formColumn,
  ref,
  gynoHisData
  ,isFinal = false
}: IProps & {
  ref?: React.RefObject<unknown>;
}) => {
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

  const previousContraceptiveWatch = watch("swt_previous_contraceptive");

  const getFormData = React.useCallback(() => {
    const value = getValues();
    return value;
  }, [getValues]);

  React.useImperativeHandle(
    ref,
    () => ({
      getData: async () => {
        return await getFormData();
      },
      clearAll: async () => {
        reset();
      },
    }),
    [getFormData]
  );

  const getDuration = React.useMemo(() => {
    const fValue =
      formColumn?.lbl_since_stop_duration_unit?.column_filter_values;
    const filterOption: IUnit[] =
      fValue && fValue !== "" ? JSON.parse(fValue) : undefined;
    return filterOption as IUnit[];
  }, [formColumn?.lbl_since_stop_duration_unit?.column_filter_values]);

  React.useEffect(()=>{
    setValue("ddl_since_stop_duration_unit",formColumn?.lbl_since_stop_duration_unit?.column_default_value ?? "MONTHS")
  },[formColumn?.lbl_since_stop_duration_unit?.column_default_value])

  React.useEffect(()=>{
    if(gynoHisData){
      reset({
        ...defaultValue,
        swt_previous_contraceptive: gynoHisData?.previous_contraceptive,
        txt_type: gynoHisData?.type,
        txt_duration: gynoHisData?.duration,
        txt_duration_since_stop: gynoHisData?.duration_since_stop,
        ddl_since_stop_duration_unit: gynoHisData?.since_stop_duration_unit,
      });
    }
  },[gynoHisData,reset])

  return (
    <FormProvider {...formMethods}>
      <Grid container sx={containerSpacing1CSS}>
        {formColumn?.lbl_previous_contraceptive?.column_visibility && (
          <Grid
            xs={12}
            sm={4}
            md={2}
            sx={{
              "& .MuiSwitch-root": {
                alignSelf: "flex-start",
              },
              order: formColumn?.lbl_previous_contraceptive?.column_sequence_no,
            }}
          >
            <FormLabelAT>
              {
                formColumn?.lbl_previous_contraceptive
                  ?.column_display_name_1
              }
            </FormLabelAT>
            <SwitchRF
              name={"swt_previous_contraceptive"}
              startDecorator={"NO"}
              endDecorator={"YES"}
              disabled={isFinal}
            ></SwitchRF>
          </Grid>
        )}

        {previousContraceptiveWatch === true && (
          <React.Fragment>
            {formColumn?.lbl_type?.column_visibility && (
              <Grid
                xs={12}
                sm={4}
                md={3}
                order={formColumn?.lbl_type?.column_sequence_no}
              >
                <InputRF
                  name={`txt_type`}
                  label={formColumn?.lbl_type?.column_display_name_1}
                  autoComplete="off"
                  disabled={isFinal}
                ></InputRF>
              </Grid>
            )}

            {formColumn?.lbl_duration?.column_visibility && (
              <Grid
                xs={12}
                sm={4}
                md={3}
                order={formColumn?.lbl_duration?.column_sequence_no}
              >
                <InputRF
                  name={`txt_duration`}
                  label={
                    formColumn?.lbl_duration?.column_display_name_1
                  }
                  autoComplete="off"
                  disabled={isFinal}
                ></InputRF>
              </Grid>
            )}
          </React.Fragment>
        )}

        {formColumn?.lbl_duration_since_stop?.column_visibility && (
          <Grid
            xs={12}
            sm={4}
            md={3}
            order={formColumn?.lbl_duration_since_stop?.column_sequence_no}
          >
            <InputRF
              name={`txt_duration_since_stop`}
              label={
                formColumn?.lbl_duration_since_stop
                  ?.column_display_name_1
              }
              disabled={isFinal}
              autoComplete="off"
              endDecorator={
                formColumn?.lbl_since_stop_duration_unit?.column_visibility && (
                  <SelectRF name="ddl_since_stop_duration_unit" disabled={isFinal}>
                    {getDuration?.map((x:IUnit)=>(
                    <Option key={x?.value} value={x?.value}>{x?.label}</Option>
                    ))}
                    
                  </SelectRF>
                )
              }
            ></InputRF>
          </Grid>
        )}
      </Grid>
    </FormProvider>
  );
};

export default React.memo(Emr_presc_contraceptive_history);
Emr_presc_contraceptive_history.displsyName = "Emr_presc_contraceptive_history";
