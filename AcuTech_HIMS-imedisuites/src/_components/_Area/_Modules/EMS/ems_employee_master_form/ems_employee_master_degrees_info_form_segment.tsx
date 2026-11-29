import AutoCompleteRF from "@acutech_lib/AutoCompleteRF";
import { AutocompleteOption, Grid } from "@mui/joy";
import * as React from "react";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import { ApiBaseAddress } from "../../../../../_app_config/acutech_system_config";
import { vGlobalAPIPath } from "@acutech_WEP/Base/baseEndPoints";
import {
  IEmployee,
  IRegistrationFormTabDetails,
  IsegmentDisable,
} from "./Iems_employee_master_form_rule";
import { useQuery } from "@tanstack/react-query";
import { GetCommonValuesEP } from "@acutech_WEP_GLOBAL/EMS/ems_commonsWEB/ems_commonsWEB";
import { v4 as uuidv4 } from "uuid";
import { toast } from "react-toastify";
import { useEMPSection } from "./ems_employee_master_form_section_store";
import ClickAwayListener from "react-click-away-listener";
type Idegrees = {
  provider_degree_id: number;
  degree_display_name: string;
  reference_id: string;
  emp_degree_id: number;
};
interface IDefaultValue {
  reference_id: string;
  employee_degree_info: Idegrees[];
}

interface Iprops {
  tab_degrees_Info: IRegistrationFormTabDetails | undefined;
  pindex: number;
  vEmployeeData: IDefaultValue[];
  updateProperties: IsegmentDisable;
}
const Ems_employee_master_degrees_info_form_segment = ({
  ref,
  ...props
}: Iprops & {
  ref: React.RefObject<unknown>;
}) => {
  type Itop100Films = {
    Name: string;
    Id: number;
  };
  const employeeSectionStore = useEMPSection();
  const pIndex = props.pindex;
  const defaultValue: IDefaultValue = {
    reference_id: "",
    employee_degree_info: [],
  };
  const formMethods = useForm({
    defaultValues: defaultValue,
  });
  const {
    getValues,
    reset,
    handleSubmit,
    watch,
    setValue,
    control,
    formState: { isValid: fromIsValid },
  } = formMethods;

  const {
    isLoading: isstateLoading,
    error: stateError,
    data: stateList,
    isFetching: stateFetching,
  } = useQuery({
    queryKey: ["state_name"],
    refetchOnWindowFocus: false,
    queryFn: async () => await GetCommonValuesEP("DEGREES", true),
  });

  React.useImperativeHandle(ref, () => ({
    getData: async () => {
      let params: IDefaultValue = defaultValue;
      await handleSubmit(
        (param: IDefaultValue) => {
          params = { ...param };
        },
        (param: FieldErrors<IDefaultValue>) => {
          const fieldError = (Object.keys(
            param
          )[0] as unknown) as IDefaultValue;
          const eProperty = (fieldError as unknown) as keyof FieldErrors<
            IDefaultValue
          >;
          toast.error(param[eProperty]?.message);
        }
      )();
      return params;
    },
    clearAll: async () => {
      reset({ ...defaultValue });
    },
  }));

  React.useEffect(() => {
    //  const Vreference_id=employeeSectionStore.getreference_id();

    reset({
      // reference_id:Vreference_id?.reference_id,
      employee_degree_info: props?.vEmployeeData,
    });
  }, [props?.vEmployeeData, props?.updateProperties?.isCancel]);

  const onClickAway = async () => {
    React.startTransition(() => {
      const Vvalue = getValues();
      if (Vvalue.employee_degree_info?.length > 0) {
        employeeSectionStore.setPersonalInfo(pIndex, Vvalue);
      }
    });
  };

  return (
    <FormProvider {...formMethods}>
      <ClickAwayListener onClickAway={onClickAway}>
        <Grid container>
          <Grid xs={12} md={12} sm={12}>
            <AutoCompleteRF<Idegrees>
              name={"employee_degree_info"}
              label="Degrees Name"
              multiple
              // onBlur={handleOnBlur}
              disabled={props?.updateProperties?.isDisable}
              // optionList={[]}
              apiFn={() => {
                //     return `${ApiBaseAddress}${vGlobalAPIPath}/v1/FDS/fds_doctors/GetDoctorsAgainstSpecialization?specialization_type_code=${"DOC"}&specialization_id= 3`;
                // }}
                return `${ApiBaseAddress}${vGlobalAPIPath}/v1/EMS/ems_commons/GetCommonValue?flag_for=${"DEGREES"}&status=true`;
              }}
              getOptionLabel={(option: Idegrees) =>
                `${option.degree_display_name}`
              }
              isOptionEqualToValue={(option: Idegrees, value: Idegrees) =>
                option.degree_display_name === value.degree_display_name
              }
              renderOption={(propss: any, option: Idegrees) => (
                <AutocompleteOption {...propss} key={option.provider_degree_id}>
                  {option.degree_display_name}
                </AutocompleteOption>
              )}
              defaultValue={null}
            ></AutoCompleteRF>
          </Grid>
        </Grid>
      </ClickAwayListener>
    </FormProvider>
  );
};
export default React.memo(Ems_employee_master_degrees_info_form_segment);
Ems_employee_master_degrees_info_form_segment.displayName =
  "Ems_employee_master_degrees_info_form_segment";
