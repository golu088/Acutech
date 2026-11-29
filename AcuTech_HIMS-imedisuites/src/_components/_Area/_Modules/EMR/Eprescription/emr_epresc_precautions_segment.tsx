"use client";
import * as React from "react";

import {
  Box,
  Button,
  Checkbox,
  Chip,
  Grid,
  IconButton,
  List,
  ListItem,
  Option,
  Sheet,
} from "@mui/joy";
import EditIcon from "@mui/icons-material/Edit";
import { FormProvider, useForm } from "react-hook-form";
import ReportProblemIcon from "@mui/icons-material/ReportProblem";
import { IPrecautionsTabDetails } from "@acutech_modules/EMR/Eprescription/IEPrescriptionFormRule";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import { useQuery } from "@tanstack/react-query";
import { GetDiseaseListEP } from "@acutech_WEP_MASTER/HCS/hcs_diseasesWEB/hcs_diseaseWEB";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import SelectRF from "@acutech_lib/SelectRF";
import { GetDiseaseHealthMeasureListEP } from "@acutech_WEP_MASTER/EMR/emr_disease_health_measureWEB/emr_disease_health_measure_WEB";
import { IdiseasepRes } from "./IEprescription";
import TextAreaRF from "@acutech_lib/TextAreaRF";
import { v4 as uuidv4 } from "uuid";
import Emr_epresc_medic_precautions_segment, {
  IMedication,
} from "./emr_epresc_medic_precautions_segment";
import { isDataExists } from "./EprescriptionBox";
type MenuButtonClickType = "RENAME" | "INACTIVE" | "VIEW";

interface Idisease {
  disease_id: number;
  disease_code: string;
  disease_name: string;
  disease_description: string;
  sequence_number: number;
  status: boolean;
  showInPrescription: boolean;
  severity: "Low" | "Medium" | "High";
}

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
  ddl_diseases_id: number;
  txt_diseases_specific: string;
  txt_disease_specific_pat_health_id: number | null;
  ref_id: string;
  diseases_ref_id: string;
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
  ddl_diseases_id: 0,
  txt_diseases_specific: "",
  txt_disease_specific_pat_health_id: 0,
  diseases_ref_id: "",
};
interface SelectedPrecaution {
  patient_health_measure_id: number | null;
  health_measure_id: number | null;
  measure_description: string;
  measure_type: string;
  status: boolean;
  isChecked?: boolean | null;
  disease_id: number;
}

interface IDisease {
  ddl_diseases_id: number;
  disease_name?: string | null;
  disease_code?: string | null;
  selected_precautions: SelectedPrecaution[];
  diseases_ref_id?: string | null | undefined;
}
interface IDiseasePrecautionState {
  [key: number]: IDisease;
}
interface IProps {
  disabled?: boolean;
  json_disease_health_measures: IDisease[];
  json_medi_health_measures?: IMedication[];
  tab_details?: IPrecautionsTabDetails;
  hideBlank: boolean;
  prescription_detail_id: number | undefined
}
interface Precaution {
  health_measure_id: number;
  measure_description: string;
  disease_id: number;
}

interface SelectedState {
  ddl_diseases_id: number;
  selected_precautions: Precaution[];
}
export interface IMedicineRef {
  HeaderValidationCaller(type: string): [];
  getData: () => Promise<IdiseasepRes>;
  reset: () => void;
}

const Emr_epresc_precautions_segment = (
  {
    ref,
    disabled = false,
    json_disease_health_measures,
    json_medi_health_measures,
    tab_details,
     hideBlank,
     prescription_detail_id,
  }: IProps & {
    ref: React.RefObject<unknown>;
  }
) => {
  const columns = tab_details?.columns;
  const medPreListRef = React.useRef<IMedicineRef>(null);

  console.log('json_disease_health_measures--',prescription_detail_id,hideBlank,json_disease_health_measures);
  

  const [selectedDieaseList, setselectedDiseaseList] = React.useState<
    IDisease[]
  >([]); //For Map

  const [
    selectedDieasePrecautionList,
    setSelectedDiseasePrecautionsList,
  ] = React.useState<IDisease>(); //Update once a diease selected
  const [selectedforEdit, setselectedforEdit] = React.useState<IDisease>(); //For Map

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
  //For Rebind ..
  React.useEffect(() => {
    if (
      json_disease_health_measures 
    ) {
      const updatedDiseaseHealthMeasures = json_disease_health_measures?.map(
        (item) => ({
          ...item,
          diseases_ref_id: uuidv4(),
        })
      );
      setselectedDiseaseList(updatedDiseaseHealthMeasures);
    }
  }, [json_disease_health_measures]);

  const {
    isLoading: isDiseaseListLoading,
    error: diseaseListError,
    data: diseaseList,
    isFetching: isDiseaseListFetching,
    isError: isDiseaseListError,
    isRefetching: isDiseaseListRefetching,
    refetch: refetchdiseaseList,
  } = useQuery({
    queryKey: ["diseaseListName"],
    queryFn: async () => {
      const vValues = getValues();
      // console.log('vValues', vValues);
      return await GetDiseaseListEP("", true, 5, 1);
    },
  });

  const W_disease = watch("ddl_diseases_id");
  const {
    isLoading: isprecautionsLoading,
    error: precautionsError,
    data: precautionsList,
    isFetching: precautionsFetching,
    refetch: precautionsref,
  } = useQuery({
    queryKey: ["diseaseprecautions", W_disease],
    refetchOnWindowFocus: false,
    queryFn: async () => await GetDiseaseHealthMeasureListEP(W_disease, true),
  });

  React.useEffect(() => {
    if (precautionsList?.data) {
      setSelectedDiseasePrecautionsList({
        ddl_diseases_id: W_disease,
        disease_name: "",
        disease_code: null,
        diseases_ref_id: null,
        selected_precautions: precautionsList.data,
      });
    }
  }, [precautionsList?.data]);

  React.useImperativeHandle(ref, () => ({
    getData: async () => {
      let medicinePRes = await medPreListRef.current?.getData();
      const res = {
        diseases_precaution: {
          is_validated: selectedDieaseList.length > 0,
          data: selectedDieaseList,
        },
        medicine_precaution: {
          is_validated: medicinePRes?.is_validated,
          data: medicinePRes?.data,
        },
      };

      return res;
    },
    // reset: async () => {
    //     onHandleClearAll();
    // },
  }));

  // const handleOnPrecautionCheck = (
  //   pDieasesPrescautions: Precaution,
  //   mPindex: number,
  //   //cEvent: React.ChangeEvent<HTMLInputElement>
  //   cEvent: any
  // ) => {
  //   debugger;
  //   setSelectedDiseasePrecautionsList((prev: any) => {
  //     // if (!prev) return null;

  //     const updatedPrecautions = prev?.selected_precautions?.map(
  //       (precaution: any, index: number) => {
  //         if (index === mPindex) {
  //           return {
  //             ...precaution,
  //             isChecked: Boolean(cEvent.target.checked),
  //           };
  //         }
  //         return precaution;
  //       }
  //     );

  //     return { ...prev, selected_precautions: updatedPrecautions };
  //   });
  // };

  const handleOnPrecautionCheck = (
    pDieasesPrescautions: any,
    mPindex: number,
    cEvent: React.ChangeEvent<HTMLInputElement>
  ) => {
    debugger;

    setSelectedDiseasePrecautionsList((prev: any) => {
      prev.selected_precautions[mPindex].isChecked = Boolean(
        cEvent.target.checked
      );

      console.log("wewww1", prev);
      //prev.selected_precautions?.[pIndex].isChecked = true;

      return { ...prev };
    });
  };
  const handleAddDisease = () => {
    debugger;

    const AllValues = getValues();

    const vselectedDisease = diseaseList?.data?.find(
      (d: Idisease) => d.disease_id === W_disease
    );

    const cOnlyCheckPreList =
      selectedDieasePrecautionList?.selected_precautions?.filter(
        (x) => Boolean(x.isChecked) === true
      ) ?? [];

    if (
      (AllValues.txt_disease_specific_pat_health_id &&
        Number(AllValues.txt_disease_specific_pat_health_id) > 0) ||
      AllValues.txt_diseases_specific.length > 0
    ) {
      const vJson_diseases_specific = {
        health_measure_id: null,
        measure_description: AllValues.txt_diseases_specific,
        disease_id: W_disease,
        patient_health_measure_id:
          AllValues.txt_disease_specific_pat_health_id,
        isChecked: null,
        status: true,
        measure_type: "",
      };
      cOnlyCheckPreList.push(vJson_diseases_specific);
    }

    setselectedDiseaseList((prev) => {
      prev.push({
        ddl_diseases_id: W_disease,
        disease_name: vselectedDisease?.disease_name,
        disease_code: vselectedDisease?.disease_code,
        diseases_ref_id: uuidv4(),
        selected_precautions: cOnlyCheckPreList,
      });
      return [...prev];
    });

    reset();
    setSelectedDiseasePrecautionsList({
      ddl_diseases_id: 0,
      disease_name: "",
      diseases_ref_id: "",
      disease_code: null,
      selected_precautions: [],
    });
  };

  const handleOnDiseasesEdit = (data: IDisease) => {
    debugger;
    setValue("ddl_diseases_id", data?.ddl_diseases_id);
    setValue("diseases_ref_id", data?.diseases_ref_id ?? "");
    console.log("handleOnDiseasesEdit", data);
    const cAdditionalPrecautions = data?.selected_precautions.find(
      (x) => x.health_measure_id === null
    );
    if (cAdditionalPrecautions) {
      setValue(
        "txt_diseases_specific",
        cAdditionalPrecautions?.measure_description
      );
      setValue(
        "txt_disease_specific_pat_health_id",
        cAdditionalPrecautions?.patient_health_measure_id ?? 0
      );
    }
    setselectedforEdit(data);
  };

  React.useEffect(() => {
    if (
      selectedDieasePrecautionList?.selected_precautions &&
      selectedforEdit?.selected_precautions
    ) {
      const updatedPrecautions = selectedDieasePrecautionList.selected_precautions.map(
        (d) => {
          const index = selectedforEdit.selected_precautions.findIndex(
            (x) => x?.health_measure_id === d?.health_measure_id
          );

          if (index !== -1) {
            return {
              ...d,
              ...selectedforEdit.selected_precautions[index],
              isChecked: true,
            };
          }

          return d;
        }
      );
      console.log("updatedPrecautions", updatedPrecautions);
      if (
        JSON.stringify(updatedPrecautions) !==
        JSON.stringify(selectedDieasePrecautionList.selected_precautions)
      ) {
        setSelectedDiseasePrecautionsList({
          ddl_diseases_id: W_disease,
          disease_name: selectedforEdit?.disease_name,
          diseases_ref_id: selectedforEdit?.diseases_ref_id,
          disease_code: selectedforEdit?.disease_code,
          selected_precautions: updatedPrecautions,
        });
      }
    }
  }, [selectedDieasePrecautionList?.selected_precautions, selectedforEdit]);

  const handleUpdateDisease = () => {
    debugger;
    const AllValues = getValues();

    const vselectedDisease = diseaseList?.data?.find(
      (d: Idisease) => d.disease_id === W_disease
    );
    const cOnlyCheckPreList =
      selectedDieasePrecautionList?.selected_precautions?.filter(
        (x) => Boolean(x.isChecked) === true
      ) ?? [];

    if (
      (AllValues.txt_disease_specific_pat_health_id &&
        Number(AllValues.txt_disease_specific_pat_health_id) > 0) ||
      AllValues.txt_diseases_specific.length > 0
    ) {
      const vJson_diseases_specific = {
        health_measure_id: null,
        measure_description: AllValues.txt_diseases_specific,
        disease_id: W_disease,
        patient_health_measure_id:
          AllValues.txt_disease_specific_pat_health_id,
        isChecked: null,
        status: true,
        measure_type: "",
      };
      cOnlyCheckPreList.push(vJson_diseases_specific);
    }

    //if (vnewSelectedPreselected_precautionscautions?.length>)
    const updatedsegmentProperty = selectedDieaseList.map((p) => {
      if (p.diseases_ref_id === AllValues?.diseases_ref_id) {
        return {
          ...p,
          selected_precautions: cOnlyCheckPreList,
        };
      }
      return p;
    });
    setselectedDiseaseList(updatedsegmentProperty);

    reset();
    setSelectedDiseasePrecautionsList({
      ddl_diseases_id: 0,
      disease_name: "",
      diseases_ref_id: "",
      disease_code: null,
      selected_precautions: [],
    });
    setselectedforEdit({
      ddl_diseases_id: 0,
      disease_name: "",
      diseases_ref_id: "",
      disease_code: null,
      selected_precautions: [],
    });
  };

  console.log("selectedDieasePrecautionList", selectedDieasePrecautionList);
  console.log("selectedforEdit", selectedforEdit);
  console.log("setselectedDiseaseList", selectedDieasePrecautionList);

  return (
    <React.Fragment>
      <FormProvider {...formMethods}>
        <LayoutSet2
          toolbarSx={{
            flexGrow: 1,
          }}
          title={
            <span style={{ display: "flex", alignItems: "center" }}>
              <ReportProblemIcon
                sx={{ fontSize: "15px" }}
                style={{ marginRight: "8px" }}
              />{" "}
              {tab_details?.tab_display_name_1}
            </span>
          }
          expanded={true}
        >
          <Box sx={{ display: "flex", flexDirection: "column", gap: "10px" }}>

            {isDataExists(json_disease_health_measures, (prescription_detail_id ?? 0), hideBlank) && (
              <LayoutSet1
                subtitle={"Diseases Precautions/Suggestion"}
                toolbar={
                  !disabled && (
                    <React.Fragment>
                      {!selectedforEdit?.selected_precautions ? (
                        <Button
                          onClick={() => handleAddDisease && handleAddDisease()}
                        >
                          Add Diseases
                        </Button>
                      ) : (
                        <Button
                          onClick={() =>
                            handleUpdateDisease && handleUpdateDisease()
                          }
                        >
                          Update Diseases
                        </Button>
                      )}
                    </React.Fragment>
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
                  <Grid xs={12} sm={3} md={3}>
                    <SelectRF name="ddl_diseases_id" label={"Diseases Name"} disabled={disabled}>
                      <Option value={0}>-Select-</Option>
                      {diseaseList &&
                        diseaseList?.data?.map((item: Idisease) => (
                          <Option key={item.disease_id} value={item.disease_id}>
                            {item.disease_name}
                          </Option>
                        ))}
                    </SelectRF>
                  </Grid>
                  <Grid xs={12} sm={9} md={9}>
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: "column",
                        gap: 2,
                        borderColor: "rgb(8, 124, 141)",
                        width: "100%",
                        maxHeight: "200px",
                        overflowY: "auto",
                        "& > div": {
                          p: 2,
                          borderRadius: "md",
                          display: "flex",
                          color: "black",
                        },
                      }}
                    >
                      <List>
                        {selectedDieasePrecautionList?.selected_precautions?.map(
                          (mPrecaution: any, mPindex: number) => (
                            <ListItem
                              key={mPrecaution.health_measure_id}
                              sx={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                padding: "8px 12px",
                                borderBottom: "1px solid #ddd",
                              }}
                            >
                              <Chip
                                size="sm"
                                color={
                                  mPrecaution.measure_type === "PRECAUTION"
                                    ? "danger"
                                    : "primary"
                                }
                                variant="soft"
                                sx={{
                                  position: "absolute",
                                  left: "30px",
                                  top: "-3px",
                                  zIndex: 1,
                                  fontSize: "10px",
                                }}
                              >
                                {mPrecaution.measure_type}
                              </Chip>
                              <Sheet
                                variant="outlined"
                                sx={{
                                  backgroundColor: "#add8e6",
                                  borderColor: "rgb(8, 124, 141)",
                                  borderWidth: "1px",
                                  borderStyle: "solid",
                                  borderRadius: "8px",
                                  padding: "8px",
                                  width: "100%",
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "space-between",
                                }}
                              >
                                <Checkbox
                                  onChange={(cEvent) =>
                                    handleOnPrecautionCheck(
                                      mPrecaution,
                                      mPindex,
                                      cEvent
                                    )
                                  }
                                  checked={Boolean(mPrecaution?.isChecked)}
                                  name="checkbox"
                                  sx={{ marginRight: 1 }}
                                  id={`checkbox-${mPindex}`}
                                />

                                <FormLabelAT htmlFor={`checkbox-${mPindex}`}>
                                  {mPrecaution.measure_description}
                                </FormLabelAT>
                              </Sheet>
                            </ListItem>
                          )
                        )}
                        <ListItem
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            padding: "8px 12px",
                            borderBottom: "1px solid #ddd",
                          }}
                        >
                          <Chip
                            size="sm"
                            color={"success"}
                            variant="soft"
                            sx={{
                              position: "absolute",
                              left: "30px",
                              top: "-3px",
                              zIndex: 1,
                              fontSize: "10px",
                            }}
                          >
                            {"Additional Suggestion/Precautions"}
                          </Chip>
                          <Sheet
                            variant="outlined"
                            sx={{
                              backgroundColor: "#add8e6",
                              borderColor: "rgb(8, 124, 141)",
                              borderWidth: "1px",
                              borderStyle: "solid",
                              borderRadius: "8px",
                              padding: "8px",
                              width: "100%",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "space-between",
                            }}
                          >
                            <TextAreaRF
                              formcontrolSx={{ width: "100%", flex: 1 }}
                              name="txt_diseases_specific"
                              label=""
                              disabled={disabled}
                            ></TextAreaRF>
                          </Sheet>
                        </ListItem>
                      </List>
                    </Box>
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
                          justifyContent: "space-evenly",
                          flexWrap: "wrap",
                          flexGrow: "1 !important",
                        }}
                      >
                        {selectedDieaseList?.map((p, index) => (
                          <Grid
                            xs={12}
                            sm={6}
                            md={4}
                            key={index}
                            sx={{ padding: "8px", flexGrow: "1 !important" }}
                          >
                            <LayoutSet1
                              subtitle={p.disease_name}
                              toolbar={
                                <IconButton
                                  // edge="end"
                                  //aria-label="edit"
                                  onClick={() => handleOnDiseasesEdit(p)}
                                  sx={{
                                    color: "rgb(8, 124, 141)",
                                  }}
                                >
                                  <EditIcon />
                                </IconButton>
                              }
                            >
                              {p?.selected_precautions?.map(
                                (item, itemIndex: number) => (
                                  <Grid
                                    container
                                    sx={{
                                      ...containerSpacing2CSS,
                                      pointerEvents:
                                        disabled === true ? "none" : undefined,
                                    }}
                                    key={itemIndex}
                                  >
                                    <Grid
                                      key={index}
                                      sx={{ fontSize: "12px", color: "black" }}
                                      dangerouslySetInnerHTML={{
                                        __html: `${itemIndex + 1}. ${item.measure_description
                                          }`,
                                      }}
                                      xs={12}
                                      sm={12}
                                      md={12}
                                    ></Grid>
                                  </Grid>
                                )
                              )}
                            </LayoutSet1>
                          </Grid>
                        ))}
                      </Grid>
                    </Grid>
                  </Grid>
                </Grid>
              </LayoutSet1>
            )}
           
            {isDataExists(json_medi_health_measures, (prescription_detail_id ?? 0), hideBlank) && (
              <Emr_epresc_medic_precautions_segment
                ref={medPreListRef}
                json_medi_health_measures={json_medi_health_measures}
                disabled={disabled}
              ></Emr_epresc_medic_precautions_segment>
            )}
            
          </Box>
        </LayoutSet2>
      </FormProvider>
    </React.Fragment>
  );
};
export default React.memo(Emr_epresc_precautions_segment);
Emr_epresc_precautions_segment.displayName = "Emr_epresc_precautions_segment";
