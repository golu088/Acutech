import React from "react";
import { Button, Grid } from "@mui/joy";
import { containerSpacing1CSS } from "@acutech_appearance/customStyle";
import { FormProvider, useFieldArray, useForm } from "react-hook-form";
import InputRF from "@acutech_lib/InputRF";
import SwitchRF from "@acutech_lib/SwitchRF";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import ToggleButtonGroupRF from "@acutech_lib/ToggleButtonGroupRF";
import { ISegmentColumnValue } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";
import { IGynoHisItem, IGynoHisRes } from "../IEprescription";
import { IMenstrualHistoryTab } from "../IEPrescriptionFormRule";

interface IDefaultValue {
  gyno_history: IGynoHisItem[];
}
const defaultValue: IDefaultValue = {
  gyno_history: [],
};

interface IProps{
tab_menstrual_history: IMenstrualHistoryTab  | undefined;
gynoHisData: IGynoHisRes | undefined;
isFinal:boolean;
}


const Emr_presc_menstrual_history = ({tab_menstrual_history,ref,gynoHisData,isFinal}:IProps & {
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

  const filterOption: IGynoHisItem[] = React.useMemo(() => {
    if (
      tab_menstrual_history?.tab_filter_values &&
      tab_menstrual_history?.tab_filter_values !== ""
    ) {
      try {
        return JSON.parse(tab_menstrual_history?.tab_filter_values);
      } catch (e) {
        console.error("Invalid JSON in column_filter_values", e);
        return undefined;
      }
    }
    return undefined;
  }, [tab_menstrual_history?.tab_filter_values]);

  const { fields: historyList, append, update, prepend } = useFieldArray({
    control,
    name: "gyno_history",
  });

    React.useEffect(() => {
      if (filterOption) {
      const updated = filterOption.map((x: IGynoHisItem) => ({
      ...x,
      result: gynoHisData?.[x.key as 'patient_gynae_examination_id'] ?? "",
    }));
  
    setValue("gyno_history", updated);
  }
    }, [filterOption,gynoHisData]);


    const getFormData = React.useCallback(() => {
    const value = getValues().gyno_history;
    const output = value.reduce((acc: Record<string, any>, item: IGynoHisItem) => {
      acc[item.key] = item?.result;
      return acc;
    }, {});
    return output;
  }, [getValues]);
  
  
    React.useImperativeHandle(
      ref,
      () => ({
        getData: async () => {
          return await getFormData()
        },
        clearAll: async () => {
          reset();
        },
      }),
      [getFormData]
    );
  

  return (
     <FormProvider {...formMethods}>
              <Grid container sx={containerSpacing1CSS}>

                {historyList &&
                  historyList?.map((x: IGynoHisItem, index: number) => {
                    if (x?.type === "TEXT") {
                      return (
                        <Grid xs={12} sm={4} md={3} key={x?.id}>
                          <InputRF
                            name={`gyno_history.${index}.result`}
                            label={x?.label}
                            autoComplete="off"
                            endDecorator={x?.enddecorator}
                            disabled={isFinal}
                          ></InputRF>
                        </Grid>
                      );
                    } else if (x?.type === "NUMERIC") {
                      return (
                        <Grid xs={12} sm={4} md={2} key={x?.id}>
                          <InputRF
                            name={`gyno_history.${index}.result`}
                            label={x?.label}
                            autoComplete="off"
                            type="number"
                            slotProps={{
                              input: {
                                inputMode: "numeric",
                                pattern: "[0-9]*",
                              },
                            }}
                            endDecorator={x?.enddecorator}
                            disabled={isFinal}
                          ></InputRF>
                        </Grid>
                      );
                    } else if (x?.type === "CHECKBOX") {
                      return (
                        <Grid
                          xs={12}
                          sm={4}
                          md={2}
                          key={x?.id}
                          sx={{
                            "& .MuiSwitch-root": {
                              alignSelf: "flex-start",
                            },
                          }}
                        >
                          <FormLabelAT>{x?.label}</FormLabelAT>
                          <SwitchRF
                            name={`gyno_history.${index}.result`}
                            startDecorator={x?.startdecorator}
                            endDecorator={x?.enddecorator}
                            disabled={isFinal}
                          ></SwitchRF>
                        </Grid>
                      );
                    } else if (x?.type === "TOGGLE") {

                      return (
                        <Grid
                          xs={12}
                          sm={4}
                          md={x?.key === "menstrual_pain"?3:2}
                          key={x?.id}
                          sx={{
                            "& .MuiSwitch-root": {
                              alignSelf: "flex-start",
                            },
                          }}
                        >
                          <ToggleButtonGroupRF
                            name={`gyno_history.${index}.result`}
                            label={x?.label}
                            variant={"soft"}
                            color="primary"
                            disabled={isFinal}
                          >
                            {x?.options?.map((data, index) => (
                              <Button key={data} value={data}>
                                {data}
                              </Button>
                            ))}
                          </ToggleButtonGroupRF>
                        </Grid>
                      );
                    } else {
                      return (
                        <Grid xs={12} sm={4} md={1.5} key={x?.id}
                        sx={{
                          display:'flex',
                          alignItems:"end"
                        }}
                        >
                          <FormLabelAT>{x?.label}</FormLabelAT>
                        </Grid>
                      );
                    }
                  })}
              </Grid>
            </FormProvider>
  )
}

export default React.memo(Emr_presc_menstrual_history);
Emr_presc_menstrual_history.displsyName = "Emr_presc_menstrual_history";
