/*
 * @Author: Pradum Kumar 
 * @Date: 2024-06-16 17:12:19 
 * @Last Modified by:   Pradum Kumar 
 * @Last Modified time: 2024-06-16 17:12:19 
 */
import * as React from "react";
import { useForm, FormProvider, FieldErrors } from "react-hook-form";
import { AutocompleteOption, AutocompleteRenderGetTagProps, Chip } from "@mui/joy";
import { useQuery } from "@tanstack/react-query";
import AutoCompleteRF from "@acutech_lib/AutoCompleteRF";
import Close from "@mui/icons-material/Close";
import { ISegmentColumnValue } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";
import { toast } from "react-toastify";
import { GetHabitsEP } from "@acutech_WEP_GLOBAL/EMR/emr_habitsWEB/emr_habitsWEB";


export interface IHabitDetails {
  habit_master_id?: number;
  habit_name?: string;
  habit_description?: string;
  habit_code?: string;
  habit_label?: string;
  field_type?: string;
  patient_habit_history_id?: number;
  result?: string;
  result_date?: Date;
  isChecked?: boolean;
  status?: boolean;
}

export interface IHabitResult {
  habit_master_id?: number;
  result?: boolean;
  result_date?: Date;
  status?: boolean;
}
export interface IDefault {
  atc_oral_habit: IHabitDetails[];
}

const defaultValue: IDefault = {
  atc_oral_habit: [],
};

interface IProps {
  atc_oral_habit: ISegmentColumnValue | undefined;
  selected_habit: IHabitDetails[] | undefined;
  is_final?: boolean;
}

const Emr_epresc_habit_segment = (
  {
    ref,
    atc_oral_habit,
    selected_habit,
    is_final
  }: IProps & {
    ref: React.RefObject<unknown>;
  }
) => {

  const formMethods = useForm<IDefault>({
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


  const { data: habitList } = useQuery({
    queryKey: ['Emr_epresc_habit_segment', 'habit_master'],
    refetchOnWindowFocus: false,
    queryFn: async () => await GetHabitsEP(0, 'ORAL', true, 5, 1)
  });


  React.useEffect(() => {
    setValue("atc_oral_habit", selected_habit ? selected_habit : []);
  }, [selected_habit]);


  React.useImperativeHandle(
    ref,
    () => ({
      getData() {
        return handleOnSubmitHabit();
      },

      clearAll: () => {
        reset({ ...defaultValue });
      }
    }),
    [watch("atc_oral_habit")]
  );

  const handleOnSubmitHabit = async () => {

    let params: IHabitResult[] | undefined = [];
    await handleSubmit(
      (param: IDefault) => {

        const oralHabit: IHabitResult[] = param.atc_oral_habit.map((x: IHabitDetails) =>
        ({
          patient_habit_history_id: x.patient_habit_history_id ?? 0,
          habit_master_id: x.habit_master_id as number,
          result: (Number(x.habit_master_id)) > 0 ? true : false,
          status: true,
          result_date: new Date()
        }));
        params = oralHabit;
      },
      (param: FieldErrors<IDefault>) => {
        params = undefined;
        const fieldError = Object.keys(param)[0] as unknown as IDefault;
        const eProperty = fieldError as unknown as keyof FieldErrors<IDefault>;
        toast.error(param[eProperty]?.message);
      }
    )();
    return params;

  };

  return (
    <React.Fragment>
      <FormProvider {...formMethods}>
        <AutoCompleteRF<IHabitDetails>
          name={'atc_oral_habit'}
          label={atc_oral_habit?.column_display_name_1}
          filterSelectedOptions={true}
          multiple
          sx={{ minHeight: '45px' }}
          disabled={is_final}
          optionList={habitList?.data ? habitList?.data : []}
          getOptionLabel={(option: IHabitDetails) => option.habit_name ?? ""}
          renderOption={(propss: any, option: IHabitDetails) => (
            <AutocompleteOption {...propss} key={option.habit_master_id}>
              {option.habit_name}
            </AutocompleteOption>
          )}
          isOptionEqualToValue={(option: IHabitDetails, value: IHabitDetails) => option.habit_name === value.habit_name}
          renderTags={(tags: any, getTagProps: AutocompleteRenderGetTagProps) =>
            tags.map((item: IHabitDetails, index: number) => (
              <React.Fragment key={item.habit_master_id}>
                <Chip
                  variant="solid"
                  color="primary"
                  endDecorator={<Close fontSize="small" />}
                  {...getTagProps({ index })}>

                  {item.habit_name}
                </Chip>
              </React.Fragment>

            ))
          }
        />
      </FormProvider >
    </React.Fragment>
  );
};
export default Emr_epresc_habit_segment;
Emr_epresc_habit_segment.displayName = 'Emr_epresc_habit_segment';
