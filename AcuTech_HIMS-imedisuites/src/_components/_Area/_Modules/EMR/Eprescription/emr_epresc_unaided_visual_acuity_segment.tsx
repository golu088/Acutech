/*
 * @Author: Pradum Kumar
 * @Date: 2024-06-16 17:13:22
 * @Last Modified by:   Pradum Kumar
 * @Last Modified time: 2024-06-16 17:13:22
 */

import * as React from "react";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import { Button, Grid, Stack } from "@mui/joy";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import ToggleButtonGroupRF from "@acutech_lib/ToggleButtonGroupRF";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import { useQuery } from "@tanstack/react-query";
import { IQuickCode } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/Isym_quick_codesWEB";
import {
  containerSpacing1CSS,
  eprescriptionUnaddedLabel1CSS,
  toggleButton1CSS,
  toggleLeftLabelSpacing1CSS,
} from "@acutech_appearance/customStyle";
import { IUnaidedTabDetails } from "./IEPrescriptionFormRule";
import { toast } from "react-toastify";
import { IUnaidedFieldData, IUnaidedFnlData } from "./IEprescription";
import { SxProps } from "@mui/joy/styles/types";

export interface IDefaultUnaidedVaValue {
  tgl_btn_visual_acutity_left: string;
  tgl_btn_visual_acutity_right: string;
  right_prescribed_ocular_id: number;
  left_prescribed_ocular_id: number;
}

const defaultValue: IDefaultUnaidedVaValue = {
  tgl_btn_visual_acutity_left: "",
  tgl_btn_visual_acutity_right: "",
  right_prescribed_ocular_id: 0,
  left_prescribed_ocular_id: 0,
};

interface IProps {
  tab_unaided_visual_acuity: IUnaidedTabDetails | undefined;
  selectedValue?: IDefaultUnaidedVaValue;
  isFinal?: boolean;
}

const Emr_epresc_unaided_visual_acuity_segment = (
  {
    ref,
    tab_unaided_visual_acuity,
    selectedValue,
    isFinal
  }: IProps & {
    ref: React.RefObject<unknown>;
  }
) => {
  const columns = tab_unaided_visual_acuity?.columns;

  const formMethods = useForm<IDefaultUnaidedVaValue>({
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

  React.useEffect(() => {
    reset({ ...defaultValue, ...selectedValue });
  }, [selectedValue]);

  React.useImperativeHandle(
    ref,
    () => ({
      getData: async () => {
        let params: IUnaidedFnlData = {
          isValid: false,
        };

        await handleSubmit(
          (param: IDefaultUnaidedVaValue) => {
            const data: IUnaidedFieldData[] = [
              {
                patient_prescribed_ocular_id:
                  param.right_prescribed_ocular_id,
                for: "RIGHT_UNAIDED_VISUAL_ACUITY",
                ocular_examination_date: new Date(),
                ocular_examination: param.tgl_btn_visual_acutity_right,
                entry_mode: "TRIBUTE",
                status: 1,
              },
              {
                patient_prescribed_ocular_id: param.left_prescribed_ocular_id,
                for: "LEFT_UNAIDED_VISUAL_ACUITY",
                ocular_examination_date: new Date(),
                ocular_examination: param.tgl_btn_visual_acutity_left,
                entry_mode: "TRIBUTE",
                status: 1,
              },
            ];
            params = {
              isValid: true,
              data: data,
            };
          },
          (param: FieldErrors<IDefaultUnaidedVaValue>) => {
            params = {
              isValid: true,
              data: undefined,
            };

            const fieldError = (Object.keys(
              param
            )[0] as unknown) as IDefaultUnaidedVaValue;
            const eProperty = (fieldError as unknown) as keyof FieldErrors<
              IDefaultUnaidedVaValue
            >;
            toast.error(param[eProperty]?.message);
          }
        )();
        return params;
      },
      clearAll: async () => {
        reset({ ...defaultValue });
      },
    }),
    []
  );

  const {
    isLoading: isOpthoFingerLoading,
    error: opthoFingerError,
    data: opthoFingerList,
    isFetching: isOpthoFingerFetching,
  } = useQuery({
    queryKey: ["Emr_epresc_unaided_visual_acuity_segment"],
    refetchOnWindowFocus: false,
    queryFn: async () =>
      await GetQuickCodesEP("OPTHO_FINGER_COUNT_DISTANCE", true, 5, 1),
  });

  const tabExpend = tab_unaided_visual_acuity?.tab_column_default_value;

  const buttonStyle: SxProps = {
    borderColor: "grey",
    color: "grey",
  };

  const rightFcCountWatch = watch("tgl_btn_visual_acutity_right");
  const leftFcCountWatch = watch("tgl_btn_visual_acutity_left");

  const rightFingerCount: IQuickCode = opthoFingerList?.data?.find(
    (x: IQuickCode) => x.value === rightFcCountWatch
  );
  const leftFingerCount: IQuickCode = opthoFingerList?.data?.find(
    (x: IQuickCode) => x.value === leftFcCountWatch
  );

  return (
    <React.Fragment>
      {tab_unaided_visual_acuity?.tab_visibility && (
        <LayoutSet2
          expanded={tabExpend === "true" ? true : false}
          title={tab_unaided_visual_acuity?.tab_display_name_1 ?? ""}
          unmountOnExit={false}
          isLoading={isOpthoFingerLoading}
        >
          <FormProvider {...formMethods}>
            <Grid container sx={containerSpacing1CSS}>
              {columns?.tgl_btn_visual_acutity_right?.column_visibility && (
                <Grid
                  xs={12}
                  md={6}
                  order={
                    columns?.tgl_btn_visual_acutity_right?.column_sequence_no
                  }
                >
                  <Stack direction={"row"} sx={toggleLeftLabelSpacing1CSS}>
                    <FormLabelAT sx={eprescriptionUnaddedLabel1CSS}>
                      {
                        columns?.tgl_btn_visual_acutity_right
                          ?.column_display_name_2
                      }
                    </FormLabelAT>
                    <ToggleButtonGroupRF
                      name={"tgl_btn_visual_acutity_right"}
                      label={
                        columns?.tgl_btn_visual_acutity_right
                          ?.column_display_name_1
                      }
                      color="primary"
                      variant="soft"
                      readonly={isFinal}
                      togglesx={toggleButton1CSS}
                    >
                      {opthoFingerList?.data?.map(
                        (x: IQuickCode, index: number) => {
                          return (
                            <Button
                              key={x.quick_code_value_id}
                              size="sm"
                              value={x.value}
                            >
                              {x.description}
                            </Button>
                          );
                        }
                      )}
                    </ToggleButtonGroupRF>
                  </Stack>
                </Grid>
              )}

              {columns?.tgl_btn_visual_acutity_left?.column_visibility && (
                <Grid
                  xs={12}
                  md={6}
                  order={
                    columns?.tgl_btn_visual_acutity_left?.column_sequence_no
                  }
                >
                  <Stack direction={"row"} sx={toggleLeftLabelSpacing1CSS}>
                    <FormLabelAT sx={eprescriptionUnaddedLabel1CSS}>
                      {
                        columns?.tgl_btn_visual_acutity_left
                          ?.column_display_name_2
                      }
                    </FormLabelAT>
                    <ToggleButtonGroupRF
                      name={"tgl_btn_visual_acutity_left"}
                      label={
                        columns?.tgl_btn_visual_acutity_left
                          ?.column_display_name_1
                      }
                      color="primary"
                      variant="soft"
                      readonly={isFinal}
                      togglesx={toggleButton1CSS}
                    >
                      {opthoFingerList?.data?.map(
                        (x: IQuickCode, index: number) => {
                          return (
                            <Button
                              size="sm"
                              key={x.quick_code_value_id}
                              value={x.value}
                            >
                              {x.description}
                            </Button>
                          );
                        }
                      )}
                    </ToggleButtonGroupRF>
                  </Stack>
                </Grid>
              )}
            </Grid>
          </FormProvider>
        </LayoutSet2>
      )}
    </React.Fragment>
  );
};

export default React.memo(Emr_epresc_unaided_visual_acuity_segment);
Emr_epresc_unaided_visual_acuity_segment.displayName =
  "Emr_epresc_unaided_visual_acuity_segment";
