import * as React from "react";
import {
  useForm,
  useFieldArray,
  FormProvider,
  FieldErrors,
} from "react-hook-form";
import LayoutSet1 from "../../../_Layouts/LayoutSet1";
import MedicalHistoryBox from "./emr_patient_medical_history/MedicalHistorySegmentBox";
import { GetHabitListByBookingIdEP } from "@acutech_WEP_FORMS/EMR/emr_prescriptionWEB/emr_prescriptionWEB";
import { Box, Stack } from "@mui/joy";
import { useQuery } from "@tanstack/react-query";
import CheckboxRF from "@acutech_lib/CheckboxRF";
import { toast } from "react-toastify";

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
  id?: string;
  booking_id?: number;
  remarks?: string;
  status?: boolean;
}

interface IDefault {
  p_history?: IHabitDetails[];
}

interface Props {
  selectedBookingId?: number;
  selectedPatientId?: number;
  selectedPrescriptionDetailId?: number;
}

const initValues = {};

const Emr_PersonalHistoryBox = (
  {
    ref,
    ...props
  }: Props & {
    ref: React.RefObject<unknown>;
  }
) => {
  const formMethods = useForm<IDefault>({
    mode: "onBlur",
    defaultValues: initValues,
  });

  const {
    getValues,
    reset,
    resetField,
    handleSubmit,
    watch,
    setValue,
    control,
    register,
    formState: { isValid: fromIsValid },
  } = formMethods;

  const { fields } = useFieldArray({
    control,
    name: "p_history",
  });

  const { data: personalHistoryList, refetch: refetch } = useQuery({
    queryKey: [
      props.selectedBookingId,
      props.selectedPatientId,
      "personalHistoryBox",
    ],
    queryFn: async () => {
      const data = await GetHabitListByBookingIdEP(
        Number(props.selectedBookingId),
        Number(props.selectedPatientId),
        Number(props.selectedPrescriptionDetailId)
      );
      return data;
    },
  });

  React.useImperativeHandle(
    ref,
    () => ({
      async submitData() {
        return await handleOnSubmitHabit();
      },
      reset: () => {
        reset();
        refetch();
      },
    }),
    [fields]
  );

  React.useEffect(() => {
    if (personalHistoryList) {
      setValue("p_history", personalHistoryList.data);
    } else {
      reset();
    }
  }, [personalHistoryList, props.selectedBookingId, props.selectedPatientId]);

  const handleOnSubmitHabit = async () => {
    let params: IHabitDetails[] = [];

    await handleSubmit(
      (param: IDefault) => {
        const vPersonalHis = param?.p_history;
        const length = vPersonalHis?.length ?? 0;

        for (let i = 0; i < length; i++) {
          let item: IHabitDetails | undefined = vPersonalHis && vPersonalHis[i];

          params.push({
            patient_habit_history_id: item?.patient_habit_history_id,
            booking_id: props.selectedBookingId,
            habit_master_id: item?.habit_master_id,
            result: item?.result?.toString(),
            result_date: new Date(),
            remarks: "",
            status: true,
          });
        }
      },
      (param: FieldErrors<IDefault>) => {
        const ar = param?.p_history![0];
        const fieldError = ar && ((Object.keys(ar)[0] as unknown) as IDefault);
        const eProperty = (fieldError as unknown) as keyof FieldErrors<
          IDefault
        >;
        const message = ar && ar[eProperty as keyof IHabitDetails]?.message;
        toast.error(message);
      }
    )();

    return params.filter((x: IHabitDetails) => x.result && x.result !== "");
  };

  return (
    <React.Fragment>
      <FormProvider {...formMethods}>
        <LayoutSet1 title="Habit" sx={{ minHeight: "unset" }}>
          <Box display="flex" flexDirection="column">
            <Stack
              direction={"row"}
              flexGrow={1}
              sx={{
                flexWrap: "wrap",
                columnGap: "10px",
                rowGap: "10px",
                paddingTop: "3px",
              }}
            >
              {fields.map((item: IHabitDetails, index) => {
                console.log("json_obj_habit-", item);
                return (
                  <CheckboxRF
                    name={`p_history[${index}].result`}
                    key={item.id}
                    label={item?.habit_label}
                    variant="outlined"
                    sx={{
                      marginRight: "5px",
                      fontWeight: "500",
                      fontSize: "14px",
                      alignSelf: "end",
                      marginBottom: "px",
                    }}
                  />
                );
              })}
            </Stack>
          </Box>
        </LayoutSet1>
      </FormProvider>
      {/* {medicalDiseaseBoxPopupProperty.isShowing && (
        <MedicalHistoryBox ></MedicalHistoryBox>
      )} */}
    </React.Fragment>
  );
};
export default Emr_PersonalHistoryBox;

Emr_PersonalHistoryBox.displayName = "Emr_PersonalHistoryBox";
