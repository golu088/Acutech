"use client";
import * as React from "react";

import {
  AutocompleteOption, Button, Grid,
  IconButton,
  List,
  ListItem,
  ListItemContent, Sheet,
  Typography
} from "@mui/joy";
import EditIcon from "@mui/icons-material/Edit";
import { FormProvider, useForm } from "react-hook-form";
import { IPrecautionsTabDetails } from "@acutech_modules/EMR/Eprescription/IEPrescriptionFormRule";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import AutoCompleteRF from "@acutech_lib/AutoCompleteRF";
import { useQuery } from "@tanstack/react-query";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import AutoCompleteInputBox from "@acutech_lib/AutoCompleteInputBox";
import { IUserInputMethod } from "../../../../Interface/IAutoCompleteInputBoxt";
import { GetMedicinesEP } from "@acutech_WEP_GLOBAL/EMR/EMR_MedicineWEB/EMR_MedicineWEB";
import { GetDefaultAdverseAgainstMedicineEP } from "@acutech_WEP_MASTER/EMR/emr_medication_adverse_effectWEB/emr_medication_adverse_effect_WEB";
import { GetAllAdverseEffectListEP } from "@acutech_WEP_MASTER/EMR/emr_adverse_effectWEB/emr_adverse_effect_WEB";
import { IEprescriptionInputData } from "./IEprescription";
import { v4 as uuidv4 } from "uuid";

interface Medicine {
  medicine_id: number;
  item_id: number;
  medicine_name: string;
  medicine_type: string;
  medicine_type_id: number;
  primary_uom_id: number;
  secondary_uom_id: number | null;
  medicine_type_code: string;
}
interface IDefaultValue {
  atc_medicine: Medicine | null;
  ref_id: string;
}

const defaultValue: IDefaultValue = {
  atc_medicine: {
    medicine_id: 0,
    item_id: 0,
    medicine_name: "",
    medicine_type: "",
    medicine_type_id: 0,
    primary_uom_id: 0,
    secondary_uom_id: null,
    medicine_type_code: "",
  },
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

export interface IMedication {
  atc_medicine?: Medicine | null;
  medication_adverse_effect_list?: AdverseEffect[];
  ref_id?: string;
}

interface IProps {
  disabled?: boolean;
  json_medi_health_measures?: IMedication[];
  tab_details?: IPrecautionsTabDetails;
}

const Emr_epresc_medic_precautions_segment = (
  {
    ref,
    disabled = false,
    json_medi_health_measures,
    tab_details
  }: IProps & {
    ref: React.RefObject<unknown>;
  }
) => {
  const columns = tab_details?.columns;

  const [
    medicinesegmentProperty,
    setmedicineSegmentProperties,
  ] = React.useState<IMedication[]>([]);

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
    setError,
    formState: { isValid: fromIsValid },
  } = formMethods;

  React.useEffect(() => {
    if (json_medi_health_measures && json_medi_health_measures?.length > 0) {
      const updatedMediHealthMeasures = json_medi_health_measures.map(
        (item) => ({
          ...item,
          ref_id: uuidv4(),
        })
      );
      setmedicineSegmentProperties(updatedMediHealthMeasures);
    }else{
        setmedicineSegmentProperties([]);
    }
  }, [json_medi_health_measures]);

  console.log('json_medi_health_measures--',json_medi_health_measures);
  

  const [
    json_medicine_adverse_effects,
    setjson_medicine_adverse_effects,
  ] = React.useState<any>({});

  React.useImperativeHandle(ref, () => ({
    getData: async () => {
      const res = {
        is_validated: medicinesegmentProperty.length > 0,
        data: medicinesegmentProperty,
      };

      return res;
    },
    // reset: async () => {
    //     onHandleClearAll();
    // },
  }));

  const { data: medicineList } = useQuery({
    queryKey: ["medicine_list_prec"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetMedicinesEP("", 5, 1, true, 0, "");
    },
  });
  const vMedicine = watch("atc_medicine");
  console.log("vMedicine_id", vMedicine);
  const { data: medicineAdverseList } = useQuery({
    queryKey: ["medicine_list_prec", vMedicine],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetDefaultAdverseAgainstMedicineEP(
        vMedicine?.medicine_id ?? 0,
        true
      );
    },
  });
  const { data: allmedicineAdverseList } = useQuery({
    queryKey: ["medicine_allmedicineAdverseList"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetAllAdverseEffectListEP(true);
    },
  });
  const onEPrescriptionInputBoxChange = React.useCallback(
    (data: IEprescriptionInputData) => {
      if (data.For === "json_medicine_adverse_effects") {
        setjson_medicine_adverse_effects({
          ...json_medicine_adverse_effects,
          ad_effect: data.value,
          mode: data.mode,
        });
      }
    },
    []
  );

  React.useEffect(() => {
    const vdata = getValues();
    debugger;
    if (
      medicineAdverseList?.data?.length > 0 &&
      json_medicine_adverse_effects?.ad_effect?.length === 0
    ) {
      setjson_medicine_adverse_effects({
        ad_effect: medicineAdverseList?.data,
        mode: IUserInputMethod.AUTOCOMPLETE,
      });
    } else {
      if (vdata?.ref_id === "")
        setjson_medicine_adverse_effects({
          ad_effect: [],
          mode: IUserInputMethod.AUTOCOMPLETE,
        });
    }
  }, [medicineAdverseList?.data]);

  const handleAddmedicine = () => {
    setmedicineSegmentProperties((prev) => [
      {
        ref_id: uuidv4(),
        atc_medicine: getValues("atc_medicine"),
        medication_adverse_effect_list:
          json_medicine_adverse_effects?.ad_effect,
        // patient_mediciation_id: null,
        // patient_medication_adverse_effect_id: null,
        // status: true,
      },
      ...prev,
    ]);
    reset();
    setjson_medicine_adverse_effects({
      ad_effect: [],
      mode: IUserInputMethod.AUTOCOMPLETE,
    });
  };

  const handleMediEdit = (data: any) => {
    debugger;
    console.log("data", data);
    setValue("atc_medicine", data?.atc_medicine);
    setValue("ref_id", data?.ref_id);
    setjson_medicine_adverse_effects({
      ad_effect: data?.medication_adverse_effect_list,
      mode: IUserInputMethod.AUTOCOMPLETE,
    });
  };

  const handleMedicineUpdate = () => {
    debugger;
    const vmedref_id = getValues("ref_id");

    const updatedProperties = {
      atc_medicine: getValues("atc_medicine"),
      medication_adverse_effect_list:
        json_medicine_adverse_effects?.ad_effect,
      ref_id: vmedref_id,
    };

    const updatedMedicinesegmentProperty = medicinesegmentProperty.map(
      (p) => {
        if (p.ref_id === vmedref_id) {
          return { ...p, ...updatedProperties };
        }
        return p;
      }
    );
    setmedicineSegmentProperties(updatedMedicinesegmentProperty);
    reset();
    setjson_medicine_adverse_effects({
      ad_effect: [],
      mode: IUserInputMethod.AUTOCOMPLETE,
    });
  };
  const vmedref_id = watch("ref_id");
  console.log(
    "json_medicine_adverse_effects",
    json_medicine_adverse_effects,
    medicinesegmentProperty
  );

  return (
    <React.Fragment>
      <FormProvider {...formMethods}>
        <LayoutSet1
          subtitle={"Drug Adverse Effects"}
          toolbar={
            !disabled && (
              <React.Fragment>{
                vmedref_id === "" ? (
                  <Button onClick={handleAddmedicine}>Add medicine</Button>
                ) : (
                  <Button onClick={handleMedicineUpdate}>Update medicine</Button>
                )
              }</React.Fragment>
            )

          }
        >
          <Grid
            container
            sx={{
              ...containerSpacing2CSS,
              pointerEvents: disabled === true ? "none" : undefined,
            }}
          >
            <Grid xs={12} sm={3} md={3} sx={{ pt: 1 }}>
              <AutoCompleteRF<Medicine>
                name="atc_medicine"
                isVirtualization={true}
                //rules={fieldValidations("MEDICINE_NAME")}
                // eleAutoCompleteRef={medicineRef}

                label={"Drug Name"}
                optionList={(medicineList?.data as Medicine[]) ?? []}
                getOptionLabel={(option: Medicine) =>
                  `${option?.medicine_name}`
                }
                isOptionEqualToValue={(option: Medicine, value: Medicine) =>
                  option?.medicine_name === value?.medicine_name
                }
                renderOption={(
                  propss: Omit<React.HTMLAttributes<HTMLLIElement>, "color">,
                  option: Medicine
                ) => (
                  <AutocompleteOption {...propss} key={option?.medicine_id}>
                    {option.medicine_name}
                  </AutocompleteOption>
                )}
                defaultValue={null}
                 disabled={disabled}
              ></AutoCompleteRF>
            </Grid>
            <Grid xs={12} sm={9} md={9}>
              <AutoCompleteInputBox
                key="json_medicine_adverse_effects"
                For="json_medicine_adverse_effects"
                onBlur={onEPrescriptionInputBoxChange}
                label={"Drug Adverse Effects"}
                keyValue={{
                  key: "adverse_effect_id",
                  value: "adverse_effect",
                }}
                list={allmedicineAdverseList?.data as []}
                toggleHide={true}
                selectedValue={json_medicine_adverse_effects?.ad_effect as []}
                selectedMode={IUserInputMethod.AUTOCOMPLETE}
              //toggleDisabled={true}
               toolbarHide={disabled}
              ></AutoCompleteInputBox>
            </Grid>

            <Grid xs={12} sm={12} md={12}>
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
                    // justifyContent: "space-evenly",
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
                              <Typography level="title-sm">
                                {p?.atc_medicine?.medicine_name}
                              </Typography>
                              <Typography level="body-sm" noWrap>
                                {p?.medication_adverse_effect_list
                                  ?.map(
                                    (item: any) => `${item.adverse_effect}`
                                  )
                                  .join(", ")}
                              </Typography>
                            </ListItemContent>
                            <IconButton
                              // edge="end"
                              //aria-label="edit"
                              onClick={() => handleMediEdit(p)}
                              sx={{
                                color: "rgb(8, 124, 141)",
                              }}
                            >
                              <EditIcon />
                            </IconButton>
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
export default React.memo(Emr_epresc_medic_precautions_segment);
Emr_epresc_medic_precautions_segment.displayName =
  "Emr_epresc_medic_precautions_segment";
