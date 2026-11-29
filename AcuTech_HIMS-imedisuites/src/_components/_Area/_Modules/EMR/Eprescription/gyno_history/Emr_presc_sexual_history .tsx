import React from "react";
import { Button, Grid, Option } from "@mui/joy";
import { containerSpacing1CSS } from "@acutech_appearance/customStyle";
import { FormProvider, useFieldArray, useForm } from "react-hook-form";
import InputRF from "@acutech_lib/InputRF";
import SwitchRF from "@acutech_lib/SwitchRF";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import ToggleButtonGroupRF from "@acutech_lib/ToggleButtonGroupRF";
import { ISegmentColumnValue } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";
import { IGynoHisRes, ISexualHis } from "../IEprescription";
import SelectRF from "@acutech_lib/SelectRF";
import { ISexualHistoryTab } from "../IEPrescriptionFormRule";

interface IDefaultValue {
  sexual_history: ISexualHis[];
}

const defaultValue: IDefaultValue = {
  sexual_history: [],
};

interface IProps {
sexualHistoryTab?:ISexualHistoryTab;
gynoHisData: IGynoHisRes | undefined;
isFinal:boolean;
}

const Emr_presc_sexual_history = ({ sexualHistoryTab,ref,gynoHisData,isFinal = false }: IProps & {
  ref?: React.RefObject<unknown>;
}) => {
  const formMethods = useForm<IDefaultValue>({
    mode: "onBlur",
    defaultValues: defaultValue,
  });

  const { control, setValue,getValues } = formMethods;

  const filterOption: ISexualHis[] = React.useMemo(() => {
    if (
      sexualHistoryTab?.tab_filter_values &&
      sexualHistoryTab?.tab_filter_values !== ""
    ) {
      try {
        return JSON.parse(sexualHistoryTab.tab_filter_values);
      } catch (e) {
        console.error("Invalid JSON in tab_filter_values", e);
        return [];
      }
    }
    return [];
  }, [sexualHistoryTab?.tab_filter_values]);

  const { fields: historyList } = useFieldArray({
    control,
    name: "sexual_history",
  });


    React.useEffect(() => {
      if (filterOption) {
        const updated = filterOption.map((x: ISexualHis) => ({
          ...x,
          result: gynoHisData?.[x.key as "patient_gynae_examination_id"] ?? "",
        }));
        setValue("sexual_history", updated);
      }
    }, [filterOption, gynoHisData]);

      const getFormData = React.useCallback(() => {
      const value = getValues().sexual_history;
      const output = value.reduce((acc: Record<string, any>, item: ISexualHis) => {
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
          }
        }),
        [getFormData]
      );

      console.log('sexual_history-',historyList);
      

  return (
    <FormProvider {...formMethods}>
      <Grid container sx={containerSpacing1CSS}>
        
        {historyList?.map((x: ISexualHis, index: number) => {
          const fieldName = `sexual_history.${index}.result`;

          switch (x?.type) {
            case "TEXT":
              return (
                <Grid xs={12} sm={4} md={3} key={x?.key}>
                  <InputRF
                    name={fieldName}
                    label={x?.label}
                    autoComplete="off"
                    placeholder={x?.placeholder}
                    startDecorator={x?.startdecorator}
                    endDecorator={x?.enddecorator}
                    disabled={isFinal}
                  />
                </Grid>
              );

            case "NUMERIC_SELECT":
              return (
                <Grid xs={12} sm={4} md={3} key={x?.key}>
                  <InputRF
                    name={fieldName+'.value'}
                    label={x?.label}
                    autoComplete="off"
                    type="number"
                    disabled={isFinal}
                    slotProps={{
                      input: {
                        inputMode: "numeric",
                        pattern: "[0-9]*",
                      },
                    }}
                    endDecorator={
                      <SelectRF name={fieldName+'.unit'} disabled={isFinal}>
                        {x?.options?.map((x:string)=>(
                        <Option key={x} value={x} >{x}</Option>

                        ))}
                      </SelectRF>
                    }
                  />
                </Grid>
              );

            case "CHECKBOX":
              return (
                <Grid
                  xs={12}
                  sm={4}
                  md={2}
                  key={x?.key}
                  sx={{
                    "& .MuiSwitch-root": {
                      alignSelf: "flex-start",
                    },
                  }}
                >
                  <FormLabelAT>{x?.label}</FormLabelAT>
                  <SwitchRF
                    name={fieldName}
                    startDecorator={x?.startdecorator}
                    endDecorator={x?.enddecorator}
                    disabled={isFinal}
                  />
                </Grid>
              );

            default:
              return (
                <Grid
                  xs={12}
                  sm={4}
                  md={1.5}
                  key={x?.key}
                  sx={{
                    display: "flex",
                    alignItems: "end",
                  }}
                >
                  <FormLabelAT>{x?.label}</FormLabelAT>
                </Grid>
              );
          }
        })}
      </Grid>
    </FormProvider>
  );
};

export default React.memo(Emr_presc_sexual_history);
Emr_presc_sexual_history.displayName = "Emr_presc_sexual_history";
