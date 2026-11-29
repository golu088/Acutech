import React from "react";
import { Button, Grid, Typography } from "@mui/joy";
import { containerSpacing1CSS } from "@acutech_appearance/customStyle";
import { FormProvider, useForm, useFieldArray } from "react-hook-form";
import InputRF from "@acutech_lib/InputRF";
import SwitchRF from "@acutech_lib/SwitchRF";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import { ISegmentColumnValue } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";
import { IGynoHisRes, IHusBandItem } from "../IEprescription";
import { IHusbandDetailsTab } from "../IEPrescriptionFormRule";
import { IGetSpouseDetailsAgainstRegEP } from "@acutech_WEP_FORMS/FDS/fds_patientsWEB/Ifds_patientsWEB";

interface IDefaultValue {
  husband_details: IHusBandItem[];
}

const defaultValue: IDefaultValue = {
  husband_details: [],
};

interface IProps {
  husbandDetailsTab: IHusbandDetailsTab | undefined;
  spouseData: IGetSpouseDetailsAgainstRegEP | undefined;
  gynoHisData: IGynoHisRes | undefined;
  isFinal:boolean;
}

const Emr_presc_husband_details = ({
  husbandDetailsTab,
  ref,
  spouseData,
  gynoHisData
  ,isFinal = false
}: IProps & {
  ref?: React.RefObject<unknown>;
}) => {
  const formMethods = useForm<IDefaultValue>({
    mode: "onBlur",
    defaultValues: defaultValue,
  });

  const { control, setValue, getValues } = formMethods;

  const filterOption: IHusBandItem[] = React.useMemo(() => {
    if (
      husbandDetailsTab?.tab_filter_values &&
      husbandDetailsTab?.tab_filter_values !== ""
    ) {
      try {
        return JSON.parse(husbandDetailsTab.tab_filter_values);
      } catch (e) {
        console.error("Invalid JSON in tab_filter_values", e);
        return [];
      }
    }
    return [];
  }, [husbandDetailsTab?.tab_filter_values]);

  const { fields: husbandList } = useFieldArray({
    control,
    name: "husband_details",
  });

      React.useEffect(() => {
        if (filterOption) {
          const updated = filterOption.map((x: IHusBandItem) => ({
            ...x,
            result:
              gynoHisData?.[x.key as "patient_gynae_examination_id"] ?? "",
          }));
          setValue("husband_details", updated);
        }
      }, [filterOption, gynoHisData]);

  const getFormData = React.useCallback(() => {
    const value = getValues().husband_details;
    const output = value.reduce(
      (acc: Record<string, any>, item: IHusBandItem) => {
        acc[item.key] = item?.result;
        return acc;
      },
      {}
    );
    return output;
  }, [getValues]);

  React.useImperativeHandle(
    ref,
    () => ({
      getData: async () => {
        return await getFormData();
      },
    }),
    [getFormData]
  );

  console.log("husband_details-", husbandList);
React.useEffect(() => {
  if (!spouseData || husbandList.length === 0) return;

  const currentFields = getValues("husband_details");
  const index = currentFields?.findIndex((field) => field.key === "age");

  if (index !== -1) {
    const age = spouseData.age?.toString() ?? "";
    setValue(`husband_details.${index}.result`, age);
  }

  // occupation
  const indexOcc = currentFields?.findIndex((field) => field.key === "occupation");

  if (indexOcc !== -1) {
    const obj = currentFields?.find((field) => field.key === "occupation");
    if (!obj?.result || obj?.result === "") {
      const occupation = spouseData.occupation?.toString() ?? "";
      setValue(`husband_details.${indexOcc}.result`, occupation);
    }
  }


}, [spouseData, husbandList.length, getValues, setValue]);

  return (
    <FormProvider {...formMethods}>
      <Grid container sx={containerSpacing1CSS}>
        {husbandList?.map((x: IHusBandItem, index: number) => {
          const fieldName = `husband_details.${index}.result`;

          switch (x?.type) {
            case "TEXT":
              return (
                <Grid xs={12} sm={6} md={x?.key === "age"?1:2} key={x?.key}>
                  <InputRF
                    name={fieldName}
                    disabled={x?.key === "age" || isFinal}
                    label={x?.label}
                    autoComplete="off"
                    placeholder={x?.placeholder}
                    startDecorator={x?.startdecorator}
                    endDecorator={x?.key !== "age" && x?.enddecorator}
                  />
                </Grid>
              );

            case "NUMERIC":
              return (
                <Grid xs={12} sm={6} md={x?.key === "age"?1:2} key={x?.key}>
                  <InputRF
                    name={fieldName}
                    disabled={x?.key === "age" || isFinal}
                    label={x?.label}
                    autoComplete="off"
                    type="number"
                    slotProps={{
                      input: {
                        inputMode: "numeric",
                        pattern: "[0-9]*",
                      },
                    }}
                    endDecorator={x?.key !== "age" && x?.enddecorator}
                  />
                </Grid>
              );

            case "CHECKBOX":
              return (
                <Grid
                  xs={12}
                  sm={6}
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

export default React.memo(Emr_presc_husband_details);
Emr_presc_husband_details.displayName = "Emr_presc_husband_details";
