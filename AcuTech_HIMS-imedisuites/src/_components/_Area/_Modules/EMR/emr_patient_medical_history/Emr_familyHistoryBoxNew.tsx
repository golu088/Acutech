"use client";
import * as React from "react";

import {
  AutocompleteOption, Button, Divider, Grid,
  IconButton,
  List,
  ListItem,
  ListItemContent, Sheet,
  Stack,
  Tooltip,
  Typography
} from "@mui/joy";
import EditIcon from "@mui/icons-material/Edit";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import { IPrecautionsTabDetails } from "@acutech_modules/EMR/Eprescription/IEPrescriptionFormRule";
import { containerSpacing1CSS, containerSpacing2CSS } from "@acutech_appearance/customStyle";
import AutoCompleteRF from "@acutech_lib/AutoCompleteRF";
import { useQuery } from "@tanstack/react-query";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import AutoCompleteInputBox from "@acutech_lib/AutoCompleteInputBox";
import { IUserInputMethod } from "../../../../Interface/IAutoCompleteInputBoxt";
import { GetMedicinesEP } from "@acutech_WEP_GLOBAL/EMR/EMR_MedicineWEB/EMR_MedicineWEB";
import { GetDefaultAdverseAgainstMedicineEP } from "@acutech_WEP_MASTER/EMR/emr_medication_adverse_effectWEB/emr_medication_adverse_effect_WEB";
import { GetAllAdverseEffectListEP } from "@acutech_WEP_MASTER/EMR/emr_adverse_effectWEB/emr_adverse_effect_WEB";

import { v4 as uuidv4 } from "uuid";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import { IEprescriptionInputData } from "../Eprescription/IEprescription";
import { GetMetaDataEP } from "@acutech_WEP_GLOBAL/EMR/EMR_MetadataWEB/EMR_MetadataWEB";
import { IQuickCode } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/Isym_quick_codesWEB";
import { IMetaData } from "@acutech_WEP_GLOBAL/EMR/EMR_MetadataWEB/IEMR_MetadataWEB";
import DOBDatePickerRF from "@acutech_lib/DOBDatePickerRF";
import { vsCheckAutoComplete } from "@acutech_utils/validationSchema";
import SwitchRF from "@acutech_lib/SwitchRF";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import { toast } from "react-toastify";
import { format } from "date-fns";
import { GlobalDateFormat, toSqlDate } from "@acutech_utils/appConstants";


export interface IFamHisDefaultValue {
  patient_family_history_id?:number;
  atc_relation: IQuickCode | null;
  atc_family_history: IMetaData | null;
  family_date_of_birth?: Date | null;
  contribute_in_death: boolean;
  ref_id: string;
}

const defaultValue: IFamHisDefaultValue = {
  patient_family_history_id:0,
  atc_relation: null,
  atc_family_history: null,
  family_date_of_birth: null,
  contribute_in_death: false,
  ref_id: "",
};
interface AdverseEffect {
  patient_mediciation_id: number | null;
  medication_adverse_effect_id: number | null;
  medicine_id: number;
  status: boolean;
  patient_medication_adverse_effect_id: number;
  adverse_effect_id: number;
  adverse_effect: string;
  adverse_effect_code: string;
}


interface IProps {
  disabled?: boolean;
  json_family_history?: IFamHisDefaultValue[];
  tab_details?: IPrecautionsTabDetails;
  onHandleDataChenge?: (data: IFamHisDefaultValue[]) => void;
}

const Emr_familyHistoryBoxNew = (
  {
    ref,
    disabled = false,
    json_family_history,
    tab_details,
    onHandleDataChenge,
  }: IProps & {
    ref: React.RefObject<unknown>;
  }
) => {
  const columns = tab_details?.columns;
  const [refreshToken, setRefreshToken] = React.useState(uuidv4());
  const [
    medicinesegmentProperty,
    setmedicineSegmentProperties,
  ] = React.useState<IFamHisDefaultValue[]>([]);

  const formMethods = useForm<IFamHisDefaultValue>({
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
    setError,
    formState: { isValid: fromIsValid },
  } = formMethods;

  const vmedref_id = watch("ref_id");


  React.useEffect(() => {
    if (json_family_history && json_family_history.length > 0) {
      setmedicineSegmentProperties(json_family_history);
    } else {
      setmedicineSegmentProperties([]);
    }
  }, [json_family_history]);

  React.useImperativeHandle(ref, () => ({
    getData: async () => {
      const formattedData = formatFamilyHistoryData(medicinesegmentProperty);

      const res = {
        is_validated: formattedData?.length > 0,
        data: formattedData,
      };
      return res;
    },
  }),[medicinesegmentProperty]);

  const formatFamilyHistoryData = (list: IFamHisDefaultValue[]) => {
    return list.map((item) => ({
      ...item,
      atc_relation: item.atc_relation
        ? { value: item.atc_relation.code }
        : null,

      atc_family_history: item.atc_family_history
        ? { metadata_id: item.atc_family_history.metadata_id }
        : null,
        family_date_of_birth:toSqlDate(item.family_date_of_birth),
    }));
  };

  const {
    isLoading: isMetaDataLoading,
    error: metaDataError,
    data: metaDataList,
    isFetching: isMetaDataFetching,
    isError: isMetaDataError,
  } = useQuery({
    queryKey: ["family_history"],
    queryFn: async () => {
      let res = await GetMetaDataEP("CONDITION", 5, 1);
      return (res?.data as []).slice(0, 1000);
    },
  });

  const {
    isLoading: isrelationLoading,
    error: relationGroupError,
    data: relationGroupList,
    isFetching: relationFetching,
  } = useQuery({
    queryKey: ["RELATIONSHIP"],
    refetchOnWindowFocus: false,
    queryFn: async () => await GetQuickCodesEP("RELATIONSHIP", true, 5, 1),
  });

  const onHandleAddHistory = async () => {

    await handleSubmit((params: IFamHisDefaultValue) => {

      const isDuplicate = isDuplicateFamilyHistory(
        medicinesegmentProperty,
        params
      );

      if (isDuplicate) {
        toast.error("Same Relation + History already exists!");
        return;
      }

      const newItem = { ...params, ref_id: uuidv4() };
      const updatedList = [newItem, ...medicinesegmentProperty];
      setmedicineSegmentProperties(updatedList);
      reset({ ...defaultValue });
    },
      (param: FieldErrors<IFamHisDefaultValue>) => {
        const fieldError = (Object.keys(
          param
        )[0] as unknown) as IFamHisDefaultValue;
        const eProperty = (fieldError as unknown) as keyof FieldErrors<
          IFamHisDefaultValue
        >;
        toast.error(param[eProperty]?.message);
      }
    )();

  };


  const isDuplicateFamilyHistory = (
  list: IFamHisDefaultValue[],
  newItem: IFamHisDefaultValue,
  currentRefId?: string
) => {
  return list.some((item) => {
    // edit case me same item ignore
    if (currentRefId && item.ref_id === currentRefId) return false;

    return (
      item.atc_relation?.code === newItem.atc_relation?.code &&
      item.atc_family_history?.metadata_id === newItem.atc_family_history?.metadata_id
    );
  });
};

  const onHandleEditHistory = (data: IFamHisDefaultValue) => {
    reset({ ...data });
  };

  const handleMedicineUpdate = async () => {
    await handleSubmit(
      (params: IFamHisDefaultValue) => {
        const vmedref_id = getValues("ref_id");

        const updatedMedicinesegmentProperty = medicinesegmentProperty.map(
          (p) => {
            if (p.ref_id === vmedref_id) {
              return { ...p, ...params };
            }
            return p;
          }
        );
        setmedicineSegmentProperties(updatedMedicinesegmentProperty);
        reset({ ...defaultValue });
      },
      (param: FieldErrors<IFamHisDefaultValue>) => {
        const fieldError = (Object.keys(
          param
        )[0] as unknown) as IFamHisDefaultValue;
        const eProperty = (fieldError as unknown) as keyof FieldErrors<
          IFamHisDefaultValue
        >;
        toast.error(param[eProperty]?.message);
      }
    )();

  };

  React.useEffect(() => {
    if(onHandleDataChenge){
      onHandleDataChenge(medicinesegmentProperty);
    }
  },[medicinesegmentProperty])


  return (
    <React.Fragment>
      <FormProvider {...formMethods}>
        <LayoutSet1
          title={"Family History"}
          sx={{ minHeight: "unset" }}
        >
          <Grid
            container
            sx={{
              ...containerSpacing1CSS,
              pointerEvents: disabled === true ? "none" : undefined,
            }}
          >
            <Grid xs={12} sm={4} md={2}>
              <AutoCompleteRF<IQuickCode>
                name="atc_relation"
                isRequired={true}
                rules={{ ...vsCheckAutoComplete("Relation", true) }}
                isVirtualization={true}
                label={"Relation"}
                optionList={(relationGroupList?.data as IQuickCode[]) ?? []}
                getOptionLabel={(option: IQuickCode) =>
                  `${option?.description}`
                }
                isOptionEqualToValue={(option: IQuickCode, value: IQuickCode) =>
                  option?.value === value?.value
                }
                renderOption={(
                  propss: Omit<React.HTMLAttributes<HTMLLIElement>, "color">,
                  option: IQuickCode
                ) => (
                  <AutocompleteOption {...propss} key={option?.code}>
                    {option.description}
                  </AutocompleteOption>
                )}
                defaultValue={null}
                disabled={disabled}
              ></AutoCompleteRF>
            </Grid>
            <Grid xs={12} sm={8} md={4}>
              <AutoCompleteRF<any>
                name="atc_family_history"
                isRequired={true}
                label={"History"}
                rules={{ ...vsCheckAutoComplete("History", true) }}
                isVirtualization={true}
                optionList={(metaDataList as any[]) ?? []}
                getOptionLabel={(option: any) => option?.metadata || ""}
                isOptionEqualToValue={(option: IMetaData, value: IMetaData) =>
                  option?.metadata_id === value?.metadata_id
                }
                renderOption={(props: Omit<React.HTMLAttributes<HTMLLIElement>, "color">, option: any) => (
                  <AutocompleteOption {...props} key={option?.id}>
                    {option?.metadata}
                  </AutocompleteOption>
                )}
                defaultValue={null}
                disabled={disabled}
              />
            </Grid>

            <Grid
              xs={12}
              sm={6}
              md={3}
            >
              <DOBDatePickerRF
                isRequired={true}
                name="family_date_of_birth"
                formControlSx={{ width: "80px" }}
                label={"Relation Date of Birth"}
                rules={{
                  required: "DOB is required",
                }}
                autoComplete="off"
              ></DOBDatePickerRF>
            </Grid>

            <Grid
              xs={12}
              sm={6}
              md={1.7}
            >
              <FormLabelAT>Contribute In Death</FormLabelAT>
              <SwitchRF
                name="contribute_in_death"
                startDecorator={"No"}
                endDecorator={"Yes"}
                size="sm"
                sx={{
                  alignSelf: 'flex-start',
                }}
              ></SwitchRF>
            </Grid>

            {!disabled && (
              <Grid xs={12} sm={3} md={1} sx={{
                display: "flex",
                alignItems: "flex-end",
              }}>
                <React.Fragment>{
                  vmedref_id === "" ? (
                    <Button onClick={onHandleAddHistory}>Add</Button>
                  ) : (
                    <Button onClick={handleMedicineUpdate}>Update</Button>
                  )
                }</React.Fragment>
              </Grid>
            )}
            <Grid xs={12} ><Divider /></Grid>

            <Grid xs={12}>
              <Grid
                container
                sx={{
                  ...containerSpacing2CSS,
                  pointerEvents: disabled === true ? "none" : undefined,
                }}
              >
                <Grid
                  xs={12}
                  sm={12}
                  md={12}
                  sx={{
                    overflowY: "auto",
                    maxHeight: "200px",
                    display: "flex",
                    flexWrap: "wrap",
                  }}
                >
                  {medicinesegmentProperty?.map((p, index) => (
                    <Grid
                      xs={12}
                      sm={12}
                      md={12}
                      key={p?.ref_id}
                      sx={{ padding: "5px", width: "200px" }}
                    >
                      <Sheet
                        variant="outlined"
                        sx={{
                          borderRadius: "12px",
                          backgroundColor:
                            vmedref_id === p?.ref_id
                              ? "rgb(199, 223, 227)"
                              : "transparent",
                          borderColor: "rgb(8, 124, 141)",
                        }}
                      >
                        <List
                          aria-labelledby="ellipsis-list-demo"
                          sx={{ "--ListItemDecorator-size": "56px" }}
                        >
                          <ListItem>
                            <ListItemContent>

                              <Stack direction={'row'} spacing={1}>
                                <Typography level="title-sm">
                                  {p?.atc_relation?.description} |
                                </Typography>

                                <Tooltip arrow title={"Family Date of Birth"}>
                                  <Typography level="title-sm">
                                    DOB : { p?.family_date_of_birth ? format(new Date(p?.family_date_of_birth as Date), GlobalDateFormat()) : "N/A" }
                                  </Typography>
                                </Tooltip>

                              </Stack>


                              <Typography level="body-xs">
                                Contribute in Death{" : "} <strong>{p?.contribute_in_death ? "Yes" : "No"}</strong>
                              </Typography>

                              <Typography level="body-sm" noWrap>
                                History {" : "} <strong>{p?.atc_family_history?.metadata}</strong>
                              </Typography>
                            </ListItemContent>
                            {!disabled && (
                              <IconButton
                                onClick={() => onHandleEditHistory(p)}
                                sx={{
                                  color: "rgb(8, 124, 141)",
                                }}
                              >
                                <EditIcon />
                              </IconButton>
                            )}
                          </ListItem>
                        </List>
                      </Sheet>
                    </Grid>
                  ))}
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </LayoutSet1>
      </FormProvider>
    </React.Fragment>
  );
};
export default React.memo(Emr_familyHistoryBoxNew);
Emr_familyHistoryBoxNew.displayName =
  "Emr_familyHistoryBoxNew";
