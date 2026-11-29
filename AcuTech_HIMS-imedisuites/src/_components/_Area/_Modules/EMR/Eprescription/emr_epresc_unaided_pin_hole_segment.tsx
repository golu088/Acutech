/*
 * @Author: Pradum Kumar 
 * @Date: 2024-06-16 17:13:09 
 * @Last Modified by:   Pradum Kumar 
 * @Last Modified time: 2024-06-16 17:13:09 
 */

import * as React from 'react';
import LayoutSet2 from '../../../../_Layouts/LayoutSet2';
import { Button, Grid, Stack } from '@mui/joy';
import { FormLabelAT } from '@acutech_lib/FormLabelAT';
import ToggleButtonGroupRF from '@acutech_lib/ToggleButtonGroupRF';
import { FieldErrors, FormProvider, useForm } from 'react-hook-form';
import { GetQuickCodesEP } from '@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB';
import { useQuery } from '@tanstack/react-query';
import { IQuickCode } from '@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/Isym_quick_codesWEB';
import { containerSpacing1CSS, eprescriptionUnaddedLabel1CSS, toggleButton1CSS, toggleLeftLabelSpacing1CSS } from '@acutech_appearance/customStyle';
import { IUnaidedTabDetails } from './IEPrescriptionFormRule';
import { IUnaidedFieldData, IUnaidedFnlData } from './IEprescription';
import { toast } from 'react-toastify';

export interface IDefaultValuePinWithHole {
  tgl_btn_pin_hole_left: string;
  tgl_btn_pin_hole_right: string;
  right_prescribed_ocular_id: number;
  left_prescribed_ocular_id: number;

}

const defaultValue: IDefaultValuePinWithHole = {
  tgl_btn_pin_hole_left: '',
  tgl_btn_pin_hole_right: '',
  right_prescribed_ocular_id: 0,
  left_prescribed_ocular_id: 0
};

interface IProps {
  tab_unaided_with_pin_hole: IUnaidedTabDetails | undefined;
  selectedValue?: IDefaultValuePinWithHole;
  isFinal?: boolean;

}


const Emr_epresc_unaided_pin_hole_segment = (
  {
    ref,
    tab_unaided_with_pin_hole,
    selectedValue,
    isFinal
  }: IProps & {
    ref: React.RefObject<unknown>;
  }
) => {

  console.log('selectedValue-', selectedValue);

  const columns = tab_unaided_with_pin_hole?.columns;

  const formMethods = useForm<IDefaultValuePinWithHole>({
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


  const {
    isLoading: isOpthoFingerLoading,
    error: opthoFingerError,
    data: opthoFingerList,
    isFetching: isOpthoFingerFetching } = useQuery({
      queryKey: ['Emr_epresc_unaided_pin_hole_segment'],
      refetchOnWindowFocus: false,
      queryFn: async () =>
        await GetQuickCodesEP('OPTHO_FINGER_COUNT_DISTANCE', true, 5, 1)
    });


  React.useImperativeHandle(ref, () => ({

    getData: async () => {

      let params: IUnaidedFnlData = {
        isValid: false
      };

      await handleSubmit(
        (param: IDefaultValuePinWithHole) => {
          const data: IUnaidedFieldData[] = [
            {
              patient_prescribed_ocular_id: param.right_prescribed_ocular_id,
              for: "RIGHT_UNAIDED_PIN_HOLE",
              ocular_examination_date: new Date(),
              ocular_examination: param.tgl_btn_pin_hole_right,
              entry_mode: 'TRIBUTE',
              status: 1
            },
            {
              patient_prescribed_ocular_id: param.left_prescribed_ocular_id,
              for: "LEFT_UNAIDED_PIN_HOLE",
              ocular_examination_date: new Date(),
              ocular_examination: param.tgl_btn_pin_hole_left,
              entry_mode: 'TRIBUTE',
              status: 1
            },

          ];

          params = {
            isValid: true,
            data: data
          };

        },
        (param: FieldErrors<IDefaultValuePinWithHole>) => {
          params = {
            isValid: true,
            data: undefined
          };
          const fieldError = Object.keys(param)[0] as unknown as IDefaultValuePinWithHole;
          const eProperty = fieldError as unknown as keyof FieldErrors<IDefaultValuePinWithHole>;
          toast.error(param[eProperty]?.message);
        }
      )();
      return params;
    },
    clearAll: async () => {
      reset({ ...defaultValue });
    }

  }));

  const tabExpend = tab_unaided_with_pin_hole?.tab_column_default_value;


  return (
    <React.Fragment>
      {tab_unaided_with_pin_hole?.tab_visibility && (
        <LayoutSet2
          isLoading={isOpthoFingerLoading}
          unmountOnExit={false}
          expanded={tabExpend === 'true' ? true : false} title={tab_unaided_with_pin_hole.tab_display_name_1}>
          <FormProvider {...formMethods}>

            <Grid container sx={containerSpacing1CSS} >

              {columns?.tgl_btn_pin_hole_right?.column_visibility && (
                <Grid xs={12} md={6} order={columns?.tgl_btn_pin_hole_right?.column_sequence_no}>
                  <Stack direction={'row'} sx={toggleLeftLabelSpacing1CSS}>
                    <FormLabelAT sx={eprescriptionUnaddedLabel1CSS}>{columns?.tgl_btn_pin_hole_right?.column_display_name_2}</FormLabelAT>
                    <ToggleButtonGroupRF
                      name={"tgl_btn_pin_hole_right"}
                      label={columns?.tgl_btn_pin_hole_right?.column_display_name_1}
                      color='primary'
                      readonly={isFinal}
                      variant='soft'
                      togglesx={toggleButton1CSS}>
                      {
                        opthoFingerList?.data?.map((x: IQuickCode, index: number) => {
                          return (
                            <Button key={x.quick_code_value_id} size='sm' value={x.value}>{x.description}</Button>
                          );
                        })
                      }
                    </ToggleButtonGroupRF>
                  </Stack>
                </Grid>
              )}

              {columns?.tgl_btn_pin_hole_left?.column_visibility && (
                <Grid xs={12} md={6} order={columns?.tgl_btn_pin_hole_left?.column_sequence_no}>
                  <Stack direction={'row'} sx={toggleLeftLabelSpacing1CSS}>
                    <FormLabelAT sx={eprescriptionUnaddedLabel1CSS}>{columns?.tgl_btn_pin_hole_left?.column_display_name_2}</FormLabelAT>
                    <ToggleButtonGroupRF
                      name={"tgl_btn_pin_hole_left"}
                      label={columns?.tgl_btn_pin_hole_left?.column_display_name_1}
                      color='primary'
                      variant='soft'
                      readonly={isFinal}
                      togglesx={toggleButton1CSS}>
                      {
                        opthoFingerList?.data?.map((x: IQuickCode, index: number) => {
                          return (
                            <Button key={x.quick_code_value_id} size='sm' value={x.value}>{x.description}</Button>
                          );
                        })
                      }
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

export default React.memo(Emr_epresc_unaided_pin_hole_segment);
Emr_epresc_unaided_pin_hole_segment.displayName = 'Emr_epresc_unaided_pin_hole_segment';