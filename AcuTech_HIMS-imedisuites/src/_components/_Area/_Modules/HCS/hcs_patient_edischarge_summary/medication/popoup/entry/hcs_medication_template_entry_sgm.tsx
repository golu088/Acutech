import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import AutoCompleteRF from "@acutech_lib/AutoCompleteRF";
import InputRF from "@acutech_lib/InputRF";
import { GetEmployeesAgainstEmpTypeEP } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/ems_employees";
import { IEmployees1 } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/Iems_employeesWEB";
import {
  AutocompleteOption,
  AutocompleteRenderGroupParams,
  Grid,
  Input,
  styled,
  Typography,
} from "@mui/joy";
import { useQuery } from "@tanstack/react-query";
import React from "react";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import { v4 as uuidv4 } from "uuid";
import { toast } from "react-toastify";
import { vsTextFielderequired } from "@acutech_utils/validationSchema";
import { InsertUpdateMedicineTemplateEP } from "@acutech_WEP_MASTER/EMR/emr_medicine_WEB/emr_medicine_WEB";
import {
  IGetMedicineTemplateList,
  IInsertUpdateMedicineTemplate,
} from "@acutech_WEP_MASTER/EMR/emr_medicine_WEB/iemr_medicine_WEB";
import { IMedicationList } from "../../ihcs_medication_segment";

interface IDefaultValue {
  atc_available_for: IEmployees1 | null;
  medicine_template_header_id: number;
  txt_template_name: string;
  txt_template_display_name: string;
  txt_template_code: string;
  txt_template_description: string;
}

const defaultValue: IDefaultValue = {
  atc_available_for: null,
  medicine_template_header_id: 0,
  txt_template_name: "",
  txt_template_display_name: "",
  txt_template_code: "",
  txt_template_description: "",
};

const GroupItems = styled("ul")({
  padding: 0,
});

export interface ITempDetails {
  reference_id: string;
  medicine_template_header_id: number;
  medicine_template_name: string;
  medicine_template_display_name: string;
  medicine_template_code: string;
  description: string;
  available_for_emp_ids: string | null;
  status: boolean;
}

interface IProps {
  onHandleSgmProp: ({ isSaving }: { isSaving: boolean }) => void;
  itemList: IMedicationList[];
  onHandleModalClose: () => void;
  popup_template_data?: IGetMedicineTemplateList;
  refetchTemplateList: () => void;
}

const Hcs_medication_template_entry_sgm = (
  {
    ref,
    onHandleSgmProp,
    itemList,
    onHandleModalClose,
    popup_template_data,
    refetchTemplateList
  }: IProps & {
    ref: React.RefObject<unknown>;
  }
) => {
  const formMethods = useForm<IDefaultValue>({
    defaultValues: defaultValue,
  });

  const {
    getValues,
    reset,
    handleSubmit,
    watch,
    setValue,
    control,
    setFocus,
    formState: { isValid: fromIsValid },
  } = formMethods;

  React.useEffect(() => {
    setFocus("txt_template_name");
  }, []);

  React.useEffect(() => {
    if (popup_template_data) {
      reset({
        ...defaultValue,
        txt_template_name: popup_template_data?.medicine_template_name,
        txt_template_display_name:
          popup_template_data?.medicine_template_display_name,
        txt_template_code: popup_template_data?.medicine_template_code,
        txt_template_description: popup_template_data?.description,
        medicine_template_header_id:
          popup_template_data?.medicine_template_header_id,
      });

      setFocus("txt_template_name");
    }
  }, [popup_template_data]);

  React.useImperativeHandle(ref, () => ({
    save: async () => {
      await handleSubmit(
        (param: IDefaultValue) => {
          saveTemplate(param);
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
    },
    reset: async () => {
      resetAll();
    },
  }));

  const resetAll = () => {
    reset({ ...defaultValue });
  };

  const getMedicineData = async (
    templateRefernceId: string,
    medicine_template_header_id: number = 0
  ) => {
    const medcineData =
      (await itemList) &&
      itemList?.map((x: IMedicationList, index: number) => {
        return {
          reference_id: uuidv4(),
          template_reference_id: templateRefernceId,
          medicine_template_line_id: x?.medicine_template_line_id ?? 0,
          medicine_template_header_id: medicine_template_header_id,
          sequence_no: index,
          item_id: x?.medicine?.item_id ?? 0,
          dose_qty: x?.dose?.dose_code ?? 0,
          dose_qty_unit: x?.drug_unit?.drug_unit_id,
          drug_route_id: x?.drug_route?.drug_route_id,
          dose_frequency_code: x?.frequency?.frequency_code,
          dose_duration: x?.duration?.duration_value,
          dose_duration_unit: x?.duration?.duration_unit_id,
          precautions: null,
          remarks: x?.remarks,
          dose_summary: null,
          sos: x?.frequency?.frequency_code === "SOS" ? true : false,
          routine_codes: x?.routine?.routine_values,
          meal: x?.when_to_take?.take_code,
          status: x?.status ?? true,
        };
      });
    return medcineData;
  };

  const saveTemplate = async (param: IDefaultValue) => {
    onHandleSgmProp && onHandleSgmProp({ isSaving: true });

    const templateRefId = uuidv4();

    const templateDetails: ITempDetails[] = [
      {
        reference_id: templateRefId,
        medicine_template_header_id: param?.medicine_template_header_id ?? 0,
        medicine_template_name: param?.txt_template_name,
        medicine_template_display_name: param?.txt_template_display_name,
        medicine_template_code: param?.txt_template_code,
        description: param?.txt_template_description,
        available_for_emp_ids: null,
        status: true,
      },
    ];

    const medicineDetails = await getMedicineData(
      templateRefId,
      param?.medicine_template_header_id
    );
    const isRename =
      popup_template_data &&
      popup_template_data?.medicine_template_header_id > 0;

    const jsonFilter = { flag: "ALL" };

    const data: IInsertUpdateMedicineTemplate = {
      json_template_header: JSON.stringify(templateDetails),
      json_template_line: JSON.stringify(
        isRename === true ? [] : medicineDetails
      ),
      status: true,
      user_id: 1,
      session_id: null,
      language_id: null,
      location_id: 3,
      org_id: 5,
      installation_id: 1,
      json_filter: JSON.stringify([jsonFilter]),
    };

    try {
      const res = await InsertUpdateMedicineTemplateEP(data);
      console.log("onHandleSgmProp-", res);

      const action = res ? (res?.action as string) : "";

      if (action === "success") {
        resetAll();
        onHandleModalClose();
      }
      toast[action as "success"](res.title);
    } catch (e) {
      toast.error("Something went wrong. Please try again");
    } finally {
      onHandleSgmProp && onHandleSgmProp({ isSaving: false });
      refetchTemplateList();
    }
  };

  const onHandleTemNameBlur = React.useCallback(() => {
    const vGetValue = getValues();
    const templateDisplayName = getValues().txt_template_display_name;
    const templateName = getValues().txt_template_name;

    if (
      vGetValue?.medicine_template_header_id < 1 &&
      !templateDisplayName &&
      templateDisplayName == ""
    ) {
      setValue("txt_template_display_name", templateName);
    }
  }, []);

  return (
    <FormProvider {...formMethods}>
      <Grid container sx={containerSpacing2CSS}>
        <Grid xs={12}>
          <InputRF
            name="txt_template_name"
            label={"Template Name"}
            autoComplete="off"
            onBlur={onHandleTemNameBlur}
            rules={{ ...vsTextFielderequired("Template Name") }}
          ></InputRF>
        </Grid>
        <Grid xs={12}>
          <InputRF
            name="txt_template_display_name"
            label={"Template Display Name"}
          ></InputRF>
        </Grid>

        <Grid xs={12}>
          <InputRF
            name="txt_template_code"
            label={"Template Code"}
            disabled={
              popup_template_data &&
              popup_template_data?.medicine_template_header_id > 0
            }
            autoComplete="off"
            rules={{ ...vsTextFielderequired("Template Code") }}
          ></InputRF>
        </Grid>

        <Grid xs={12}>
          <InputRF
            name="txt_template_description"
            label={"Description"}
          ></InputRF>
        </Grid>

        {/* <Grid xs={12}>
                  <AutoCompleteRF<IEmployees1>
                      name="atc_available_for"
                      label={'Available For'}
                      // sx={{
                      //     paddingLeft: (doctorWatch?.department_name && doctorWatch?.department_name !== '') ? '3px' : undefined
                      // }}
                      startDecorator={
                          doctorWatch?.department_name &&
                          <Typography
                              title="Department"
                              variant="soft"
                              color="primary"
                              level="body-sm"
                              sx={{
                                  border: 'none',
                                  borderTopLeftRadius: '5px',
                                  borderBottomLeftRadius: '5px',
                                  display: 'flex',
                                  justifyContent: 'center',
                                  alignItems: 'center',
                                  height: '100%',
                                  paddingLeft: '6px',
                                  paddingRight: '6px'
                              }}
                          >
                              {doctorWatch?.department_name}
                          </Typography>}
                      optionList={(doctorList?.data?.sort((a: IEmployees1, b: IEmployees1) => -b?.department_name?.localeCompare(a?.department_name))) ?? []}
                      getOptionLabel={(option: IEmployees1) => `${option.employee_name}`}
                      isOptionEqualToValue={(option: IEmployees1, value: IEmployees1) => option.employee_name === value.employee_name && option?.department_id === value?.department_id}
                      groupBy={(option: IEmployees1) => option.department_code}
                      slotProps={{
                          listbox: {
                              sx: {
                                  padding: 0
                              }
                          },
                      }}
                      renderGroup={(params: AutocompleteRenderGroupParams) => (
                          <li key={params.key}>
                              <Typography
                                  level="title-sm"
                                  variant="soft"
                                  sx={
                                      {
                                          position: 'sticky',
                                          top: '-1px',
                                          padding: '4px 10px',
                                          color: 'var(--Main-Header-Background)',
                                          fontWeight: 'bold',
                                          fontSize: '13px',
                                          textTransform: 'capitalize',
                                          zIndex: 1
                                      }
                                  }
                              >{params?.group?.toLowerCase()}</Typography>

                              <GroupItems>{params?.children}</GroupItems>
                          </li>
                      )}

                      renderOption={(propss: any, option: IEmployees1) => (
                          <AutocompleteOption {...propss} key={option.employee_id} >
                              {option.employee_name}
                          </AutocompleteOption>
                      )}
                      defaultValue={null}
                  ></AutoCompleteRF>
              </Grid> */}
      </Grid>
    </FormProvider>
  );
};
export default React.memo(Hcs_medication_template_entry_sgm);
Hcs_medication_template_entry_sgm.displayName =
  "Hcs_medication_template_entry_sgm";
