
import * as React from "react";
import { useForm, useFieldArray, FormProvider, FieldErrors } from "react-hook-form";
import { GetDiseaseListEP } from "@acutech_WEP_FORMS/EMR/emr_prescriptionWEB/emr_prescriptionWEB";
import InputRF from "@acutech_lib/InputRF";
import LayoutSet1 from "../../../_Layouts/LayoutSet1";
import { useQuery } from "@tanstack/react-query";
import CheckboxRF from "@acutech_lib/CheckboxRF";
import { toast } from "react-toastify";
import { Box, Stack } from "@mui/joy";

export interface IDiseaseItem {
  emr_disease_master_id?: number;
  disease_name?: string;
  disease_description?: string;
  severity?: string;
  sequence_number?: number;
  showInPrescription?: boolean;
  disease_code?: string;
  disease_label?: string;
  emr_patient_disease_history_id?: number;
  result?: string;
  result_date?: Date;
  field_type?: string;
  id?: string;
  booking_id?: number;
  remarks?: string;
  status?: boolean;
}


interface Props {
  selectedBookingId?: number | undefined;
  selectedPatientId?: number | undefined;
  ref: any;
  visitDateBookingId?: number | undefined;
  selectedPrescriptionDetailId?: number | undefined;

}

interface IDefault {
  v_disease?: IDiseaseItem[];
}

const Emr_DiseaseEntryBox = (
  {
    ref,
    ...props
  }: Props & {
    ref: React.RefObject<unknown>;
  }
) => {

  const initValues = {};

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

  const { fields, append, prepend, remove, swap, move, insert } = useFieldArray({
    control,
    name: "v_disease",
  });


  const {
    isLoading,
    data: diseaseList,
    refetch: refetch
  } = useQuery({
    queryKey: [props.selectedBookingId, props.selectedPatientId, 'diseaseEntryBox'],
    refetchOnWindowFocus: true,
    queryFn: async () => {
      return await GetDiseaseListEP(1, 5, Number(props.selectedBookingId), Number(props.selectedPatientId), Number(props.selectedPrescriptionDetailId));
    },
  });

  React.useImperativeHandle(
    ref,
    () => ({
      async submitData() {
        return await handleOnSubmit();
      },
      reset: () => {
        reset();
        refetch();
      }
    }),
    [fields]
  );


  React.useEffect(() => {
    if (diseaseList) {
      console.log('v_disease-get', diseaseList.data);
      setValue("v_disease", diseaseList.data);
    } else {
      setValue("v_disease", []);
    }
  }, [diseaseList, props.selectedBookingId, props.selectedPatientId]);


  const handleOnSubmit = async () => {

    let params: IDiseaseItem[] = [];

    await handleSubmit(
      (param: IDefault) => {

        const vDiease = param?.v_disease;
        const length = vDiease?.length ?? 0;

        for (let i = 0; i < length; i++) {
          let item: IDiseaseItem | undefined = vDiease && vDiease[i];

          params.push({
            booking_id: props.selectedBookingId,
            disease_name: item?.disease_name,
            emr_patient_disease_history_id: item?.emr_patient_disease_history_id,
            emr_disease_master_id: item?.emr_disease_master_id,
            result: item?.result,
            disease_code: item?.disease_code,
            result_date: new Date(),
            remarks: "",
            status: true,
          });
        }
      },
      (param: FieldErrors<IDefault>) => {
        const ar = param?.v_disease![0];
        const fieldError = ar && Object.keys(ar)[0] as unknown as IDefault;
        const eProperty = fieldError as unknown as keyof FieldErrors<IDefault>;
        const message = ar && ar[eProperty as keyof IDiseaseItem]?.message;
        toast.error(message);
      }
    )();

    return params;

  };
  return (
    <React.Fragment>
      <FormProvider {...formMethods}>
        <LayoutSet1 title="Disease" isLoading={isLoading} sx={{ minHeight: 'unset' }}>
          <Box display="flex" flexDirection="row" flexGrow={1}>
            <Stack direction={'row'} flexGrow={1}
              sx={{
                flexWrap: 'wrap',
                columnGap: '10px',
                rowGap: '10px',
                paddingTop: '3px',
                paddingBottom: '3px'
              }}>
              {fields.map((item: IDiseaseItem, index) => {

                return (
                  <React.Fragment key={item.id}>
                    {item?.field_type && item?.disease_label && item?.disease_label !== '' && (
                      <React.Fragment>
                        {item?.field_type === "TEXTFIELD" ? (
                          <InputRF
                            name={`v_disease[${index}].result`}
                            label={item?.disease_label}
                            sx={{ pl: 0.5, width: '170px', maxWidth: '170px', marginRight: '10px' }}
                          />
                        ) : (
                          <CheckboxRF
                            name={`v_disease[${index}].result`}
                            label={item?.disease_label}
                            variant="outlined"
                            sx={{ marginRight: '5px', fontWeight: '500', fontSize: '14px', alignSelf: 'end', marginBottom: 'px' }}
                          />
                        )}
                      </React.Fragment>
                    )}
                  </React.Fragment>

                );
              })}
            </Stack>
          </Box>
        </LayoutSet1>
      </FormProvider>
    </React.Fragment>
  );
};
export default Emr_DiseaseEntryBox;
Emr_DiseaseEntryBox.displayName = 'Emr_DiseaseEntryBox';