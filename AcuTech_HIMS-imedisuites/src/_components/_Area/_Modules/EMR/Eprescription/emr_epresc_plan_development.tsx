import React from "react";
import { Button, Grid } from "@mui/joy";
import {
  containerSpacing1CSS,
} from "@acutech_appearance/customStyle";
import { FormProvider, useForm } from "react-hook-form";
import InputRF from "@acutech_lib/InputRF";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import {
  IPlaneDevColumnDetails,
  IPlaneDevHisTabDetails,
} from "./IEPrescriptionFormRule";
import ToggleButtonGroupRF from "@acutech_lib/ToggleButtonGroupRF";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import { IGynoHisRes } from "./IEprescription";

interface IDefaultValue {
  txt_indication: string;
  txt_protocol: string;
  tgl_btn_source_of_oocyte: string;
  tgl_btn_source_of_sperm: string;
  tgl_btn_plan_for_et: string;
  tgl_btn_pgt: string;
}

export interface IUnit {
  value: string;
  label: string;
}

const defaultValue: IDefaultValue = {
  txt_indication: "",
  txt_protocol: "",
  tgl_btn_source_of_oocyte: "",
  tgl_btn_source_of_sperm: "",
  tgl_btn_plan_for_et: "",
  tgl_btn_pgt: ""
};

interface IProps {
  tab_plan_and_dev?: IPlaneDevHisTabDetails;
  isFinal?: boolean;
  gynoHisData:IGynoHisRes | undefined;
}

const Emr_epresc_plan_development = ({
  tab_plan_and_dev,
  isFinal,
  ref,
  gynoHisData,
}: IProps & {
  ref?: React.RefObject<unknown>;
}) => {
  const columns = tab_plan_and_dev?.columns;
  const tabExpend = tab_plan_and_dev?.tab_column_default_value ?? "true";

  const formMethods = useForm<IDefaultValue>({
    mode: "onBlur",
    defaultValues: defaultValue,
  });
  const { control, setValue, watch, getValues ,reset} = formMethods;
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
    }),
    [getFormData]
  );

  const useColumnFilterOptions = (
    columns: IPlaneDevColumnDetails | undefined,
    key: keyof IPlaneDevColumnDetails
  ): IUnit[] | undefined => {
    return React.useMemo(() => {
      const fValue = columns?.[key]?.column_filter_values;
      try {
        return fValue && fValue !== "" ? (JSON.parse(fValue) as IUnit[]) : [];
      } catch (e) {
        console.warn(`Invalid JSON in column_filter_values for key: ${key}`, e);
        return [];
      }
    }, [columns, key]);
  };

  //const getTreatmentType = useColumnFilterOptions(columns, "treatment_type");
  const getSourceOfOocyte = useColumnFilterOptions(
    columns,
    "tbl_btn_source_of_oocyte"
  );
  const getSourceOfSperm = useColumnFilterOptions(
    columns,
    "tbl_btn_source_of_sperm"
  );
  const getPlanForET = useColumnFilterOptions(columns, "tbl_btn_plan_for_et");
  const getPGT = useColumnFilterOptions(columns, "tbl_btn_pgt");


	  React.useEffect(() => {
      if (gynoHisData) {
        reset({
          ...defaultValue,
          txt_indication:  gynoHisData?.indication,
          txt_protocol:  gynoHisData?.protocol,
          tgl_btn_source_of_oocyte:  gynoHisData?.source_of_oocyte,
          tgl_btn_source_of_sperm:  gynoHisData?.source_of_sperm,
          tgl_btn_plan_for_et:  gynoHisData?.plan_for_et,
          tgl_btn_pgt:  gynoHisData?.pgt,
        });
      }
    }, [gynoHisData, reset]);

  return (
    <LayoutSet2
      expanded={tabExpend === "true" ? true : false}
      unmountOnExit={false}
      title={tab_plan_and_dev?.tab_display_name_1}
    >
      <FormProvider {...formMethods}>
        <Grid container sx={containerSpacing1CSS}>

         <Grid xs={12} container sx={containerSpacing1CSS}>
              <Grid xs={12}>
                <FormLabelAT>
                  {columns?.treatment_type?.column_display_name_2}
                </FormLabelAT>
              </Grid>
              {columns?.txt_indication?.column_visibility && (
                <Grid
                  xs={12}
                  md={6}
                  order={columns?.txt_indication?.column_sequence_no}
                >
                  <InputRF
                    name={"txt_indication"}
                    label={columns?.txt_indication?.column_display_name_1}
                    disabled={isFinal}
                  />
                </Grid>
              )}

              {columns?.txt_protocol?.column_visibility && (
                <Grid
                  xs={12}
                  md={6}
                  order={columns?.txt_protocol?.column_sequence_no}
                >
                  <InputRF
                    name={"txt_protocol"}
                    label={columns?.txt_protocol?.column_display_name_1}
                    disabled={isFinal}
                  />
                </Grid>
              )}

              {columns?.tbl_btn_source_of_oocyte?.column_visibility && (
                <Grid
                  xs={12}
                  sm={3}
                  md={1.3}
                  order={columns?.tbl_btn_source_of_oocyte?.column_sequence_no}
                >
                  <ToggleButtonGroupRF
                    name="tgl_btn_source_of_oocyte"
                    label={
                      columns?.tbl_btn_source_of_oocyte?.column_display_name_1
                    }
                    variant={"soft"}
                    color="primary"
                    disabled={isFinal}
                  >
                    {getSourceOfOocyte?.map((x: IUnit) => (
                      <Button key={x?.value} value={x?.value}>
                        {x?.label}
                      </Button>
                    ))}
                  </ToggleButtonGroupRF>
                </Grid>
              )}

              {columns?.tbl_btn_source_of_sperm?.column_visibility && (
                <Grid
                  xs={12}
                  sm={5}
                  md={3}
                  order={columns?.tbl_btn_source_of_sperm?.column_sequence_no}
                >
                  <ToggleButtonGroupRF
                    name="tgl_btn_source_of_sperm"
                    label={
                      columns?.tbl_btn_source_of_sperm?.column_display_name_1
                    }
                    variant={"soft"}
                    color="primary"
                    disabled={isFinal}
                  >
                    {getSourceOfSperm?.map((x: IUnit) => (
                      <Button key={x?.value} value={x?.value}>
                        {x?.label}
                      </Button>
                    ))}
                  </ToggleButtonGroupRF>
                </Grid>
              )}

              {columns?.tbl_btn_plan_for_et?.column_visibility && (
                <Grid
                  xs={12}
                  sm={3}
                  md={1.3}
                  order={columns?.tbl_btn_plan_for_et?.column_sequence_no}
                >
                  <ToggleButtonGroupRF
                    name="tgl_btn_plan_for_et"
                    label={columns?.tbl_btn_plan_for_et?.column_display_name_1}
                    variant={"soft"}
                    color="primary"
                    disabled={isFinal}
                  >
                    {getPlanForET?.map((x: IUnit) => (
                      <Button key={x?.value} value={x?.value}>
                        {x?.label}
                      </Button>
                    ))}
                  </ToggleButtonGroupRF>
                </Grid>
              )}

              {columns?.tbl_btn_pgt?.column_visibility && (
                <Grid
                  xs={12}
                  sm={3}
                  md={2}
                  order={columns?.tbl_btn_pgt?.column_sequence_no}
                >
                  <ToggleButtonGroupRF
                    name="tgl_btn_pgt"
                    label={columns?.tbl_btn_pgt?.column_display_name_1}
                    variant={"soft"}
                    color="primary"
                    disabled={isFinal}
                  >
                    {getPGT?.map((x: IUnit) => (
                      <Button key={x?.value} value={x?.value}>
                        {x?.label}
                      </Button>
                    ))}
                  </ToggleButtonGroupRF>
                </Grid>
              )}
            </Grid>
        </Grid>
      </FormProvider>
    </LayoutSet2>
  );
};

export default React.memo(Emr_epresc_plan_development);
Emr_epresc_plan_development.displayName = "Emr_presc_husband_details";
