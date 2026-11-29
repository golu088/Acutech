import React from "react";
import { IFAQTabDetails } from "./IEPrescriptionFormRule";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import { Button, Grid, Typography } from "@mui/joy";
import { IFAQItem, IGynoHisRes } from "./IEprescription";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import { FormProvider, useFieldArray, useForm, useWatch } from "react-hook-form";
import InputRF from "@acutech_lib/InputRF";
import SwitchRF from "@acutech_lib/SwitchRF";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import HistoryFieldRenderer from "./gyno_history/HistoryFieldRenderer";

interface IDefaultValue {
  chief_compain_history: IFAQItem[];
}
const defaultValue: IDefaultValue = {
  chief_compain_history: [],
};

interface IProps {
  tab_faq: IFAQTabDetails;
  isFinal?: boolean;
  gynoHisData:IGynoHisRes | undefined
}

const Emr_epresc_faq_sgm = ({ tab_faq,ref,gynoHisData,isFinal }: IProps & {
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

  const filterOption: IFAQItem[] = React.useMemo(() => {
    if (tab_faq?.tab_filter_values && tab_faq?.tab_filter_values !== "") {
      try {
        return JSON.parse(tab_faq.tab_filter_values);
      } catch (e) {
        console.error("Invalid JSON in tab_filter_values", e);
        return undefined;
      }
    }
    return undefined;
  }, [tab_faq?.tab_filter_values]);

  const { fields: historyList, append, update, prepend } = useFieldArray({
    control,
    name: "chief_compain_history",
  });

  React.useEffect(() => {
    if (filterOption) {
    const updated = filterOption.map((x: IFAQItem) => ({
    ...x,
    result: gynoHisData?.[x.key as 'patient_gynae_examination_id'] ?? "",
  }));

  setValue("chief_compain_history", updated);
}
  }, [filterOption,gynoHisData]);

  const getFormData = React.useCallback(() => {
  const value = getValues().chief_compain_history;
  const output = value.reduce((acc: Record<string, any>, item: IFAQItem) => {
    acc[item.key] = item.result;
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

  const tabExpend = tab_faq?.tab_column_default_value ?? "true";
  return (
    <React.Fragment>
      {tab_faq?.tab_visibility && (
        <LayoutSet2
          expanded={tabExpend === "true" ? true : false}
          unmountOnExit={false}
          title={tab_faq?.tab_display_name_1}
        >
          <Grid container spacing={1}>
            <FormProvider {...formMethods}>
              <Grid xs={12} container spacing={1}>
                {historyList?.map((item, index) => (
                  <HistoryFieldRenderer
                    key={item.id}
                    item={item}
                    index={index}
                    isFinal={isFinal ?? false}
                    control={control} historyList={historyList}                  />
                ))}
              </Grid>
            </FormProvider>
          </Grid>
        </LayoutSet2>
      )}
    </React.Fragment>
  );
};

export default React.memo(Emr_epresc_faq_sgm);
Emr_epresc_faq_sgm.displayName = "Emr_epresc_faq_sgm";
