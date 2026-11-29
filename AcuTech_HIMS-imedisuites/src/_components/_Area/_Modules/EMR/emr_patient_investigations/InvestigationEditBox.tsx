import {
  Button,
  Grid,
  Chip,
  AutocompleteOption,
  Box,
  AutocompleteRenderGetTagProps,
} from "@mui/joy";
import * as React from "react";
import { FormProvider, useForm } from "react-hook-form";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { toast } from "react-toastify";
//import useUser from "../../../Repository/Auth/useUser";
import SaveIcon from "@mui/icons-material/Save";
import { UspSaveInvestigationEP } from "@acutech_WEP_FORMS/EMR/emr_investigationWEB/emr_investigationWEB";
import { button1CSS } from "@acutech_appearance/customStyle";
import Close from "@mui/icons-material/Close";
import { useQuery } from "@tanstack/react-query";
import { GetItemsAgainstDepartmentEP } from "@acutech_WEP_GLOBAL/EMR/emr_investigationWEB/emr_investigationWEB";
import AutoCompleteRF from "@acutech_lib/AutoCompleteRF";
import DateTimePickerWithJoyField from "@acutech_lib/DateTimePickerWithJoyField";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";

export interface IDepartmentItem {
  item_id: number;
  item_description: string;
  item_name: string;
  item_type: string;
  department_id: number;
  department_code: string;
  department_name: string;
  primary_uom_id: number;
  isDisabled: number;
}

interface Props {
  handleClose?: (data: JSON) => void;
  handleOnBack?: () => void;
  handleOnUpdate?: (prescriptionDetailId:number) => void;
  selectedBookingId?: number;
  selectedPatientId?: number;
  selectedInvetigationId?: [];
  currentPatientInvestigationId?: number;
  rowData?: [];
  selectedPrescriptionDetailId?: number;
  selectedDepartmentId:number

  // selectedVital;
}
interface IinitValue {
  patient_vital_id?: number | null;
  prescribed_date?: Date;
  weight?: number | null;
  weight_id?: number;
  height?: number | null;
  height_id?: number;
  temperature?: number | null;
  temperature_id?: number;
  bp_systolic?: number | null;
  bp_dystolic?: number | null;
  pulse?: number | null;
  rsp_rate?: number | null;
  oxygen_percent?: number | null;
  ac_investigation_list: IDepartmentItem[] | null | undefined;
}

const InvestigationListEditBox: React.FC<Props> = ({
  handleOnBack,
  handleOnUpdate,
  selectedBookingId,
  selectedPatientId,
  currentPatientInvestigationId,
  selectedInvetigationId,
  rowData,
  selectedPrescriptionDetailId,
  selectedDepartmentId
}) => {
  console.log("selectedInvetigationId-", selectedInvetigationId);

  const initValue: IinitValue = {
    prescribed_date: new Date(),
    ac_investigation_list: selectedInvetigationId ?? [],

    //  result_value: null,
  };
  const formMethods = useForm({
    mode: "onBlur",
    defaultValues: initValue,
  });

  const { getValues, reset, handleSubmit, watch, setValue } = formMethods;
  const [isLoading, setIsLoading] = React.useState(false);



  const {
    isLoading: isInvestigationLoading,
    error: investigationError,
    data: investigationList,
    isFetching: isInvestigationFetching,
    isError: isInvestigationError,
  } = useQuery({
    queryKey: ["GetnveEditEPEQK"],
    queryFn: async () => {
      return await GetItemsAgainstDepartmentEP("PATHOLOGY,X-RAY", 5, 1);
    },
  });

  const handleOnSave = async () => {
    const filledValues = getValues();
    let json_obj = [
      {
        mode: "AUTOCOMPLETE",
        prescribed_date: filledValues.prescribed_date,
        status: true,
        // patient_investigation_id: 0,
        investigations: getValues("ac_investigation_list")?.map(function (x) {
          var info = { item_id: x.item_id, item_name: x.item_name };
          return info;
        }),
      },
    ];
    setIsLoading(true);



    let result = await UspSaveInvestigationEP(
      1,
      5,
      Number(selectedPatientId),
      Number(selectedBookingId),
      Number(currentPatientInvestigationId),
      0,
      Number(selectedPrescriptionDetailId),
      json_obj,
      JSON.stringify({"department_id":selectedDepartmentId})
    );

    setIsLoading(false);

    if (result) {
      console.log("result", result);
      if (result.action === "success") {
        toast.success(result.error);

        const prescId = result?.v_prescription_detail_id ?? 0;

        handleOnUpdate && handleOnUpdate(prescId);
        // getInvestigationListEP(selectedPatientId, user?.org_id);
      } else {
        toast.error(result.error);
      }
    } else {
    }
  };


  return (
    <FormProvider {...formMethods}>
      <Box>
        <Grid container sx={{ minHeight: "50vh" }} spacing={1}>
          <Grid xs={12} sx={{ maxHeight: "50px" }}>
            <Box sx={{ marginBottom: "10px" }}>
              <FormLabelAT>Prescribed Date</FormLabelAT>
              <DateTimePickerWithJoyField
                formControlSx={{
                  width: "100%",
                  height: "35px",
                  fontSize: "15px",
                  '& .MuiInput-root': {
                    width: '100%'
                  }
                }}
                defaultValue={new Date()}
                name="prescribed_date"
                maxDate={new Date()}
              ></DateTimePickerWithJoyField>
            </Box>

            <AutoCompleteRF<IDepartmentItem>
              name={"ac_investigation_list"}
              filterSelectedOptions={true}
              multiple
              sx={{ minHeight: "45px" }}
              isVirtualization
              optionList={investigationList ?? []}
              getOptionLabel={(option: IDepartmentItem) => option.item_name}
              renderOption={(propss: any, option: IDepartmentItem) => (
                // <AutocompleteOption {...propss} key={option.item_id}>
                //   {option.item_name}
                // </AutocompleteOption>
                <React.Fragment> {option.item_name}</React.Fragment>
              )}
              isOptionEqualToValue={(
                option: IDepartmentItem,
                value: IDepartmentItem
              ) => option.item_name === value.item_name}
              renderTags={(
                tags: any,
                getTagProps: AutocompleteRenderGetTagProps
              ) =>
                tags.map((item: IDepartmentItem, index: number) => (
                  <Chip
                    variant="solid"
                    color="primary"
                    endDecorator={<Close fontSize="small" />}
                    {...getTagProps({ index })}
                    key={item.item_id}
                    disabled={item.isDisabled == 1}
                  >
                    {item.item_name}
                  </Chip>
                ))
              }
            />


          </Grid>
        </Grid>

        <Grid container spacing={2}>
          <Grid xs={12} sm={6} sx={{ width: "-webkit-fill-available" }}>
            <Button
              size="sm"
              fullWidth
              sx={{ ...button1CSS, mr: 1 }}
              startDecorator={<ArrowBackIcon fontSize="small"></ArrowBackIcon>}
              onClick={() => {
                handleOnBack && handleOnBack();
              }}
            >
              Back
            </Button>
          </Grid>
          <Grid xs={12} sm={6} sx={{ width: "-webkit-fill-available" }}>
            <Button
              fullWidth
              loading={isLoading}
              sx={{
                ...button1CSS,
              }}
              color="primary"
              onClick={() => handleOnSave()}
              size="sm"
              startDecorator={<SaveIcon fontSize="small"></SaveIcon>}
            >
              Save
            </Button>
          </Grid>
        </Grid>
      </Box>
    </FormProvider>
  );
};

export default React.memo(InvestigationListEditBox);
