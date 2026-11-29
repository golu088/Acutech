/*
 * @Author: Pradum Kumar
 * @Date: 2024-03-11 15:24:24
 * @Last Modified by: Pradum Kumar
 * @Last Modified time: 2026-08-19 16:53:21
 */

import * as React from "react";
import {
  containerSpacing3CSS,
  inputEndDecorator2CSS,
  inputEndDecorator3CSS,
} from "@acutech_appearance/customStyle";
import InputRF from "@acutech_lib/InputRF";
import SelectRF from "@acutech_lib/SelectRF";
import { IVitalEprescriptionTab } from "@acutech_modules/EMR/Eprescription/IEPrescriptionFormRule";
import {
  Alert,
  Avatar,
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  CircularProgress,
  Divider,
  Grid,
  Stack,
} from "@mui/joy";
import {
  FieldErrors,
  FormProvider,
  useFieldArray,
  useForm,
} from "react-hook-form";
import { IFinalVitalResult, IVitalField, IVitalResult } from "./IVital";
import { useQueries, useQuery } from "@tanstack/react-query";
import { GetUomConversionsValuesEP } from "@acutech_WEP_GLOBAL/SYM/SYM_UomWEB/SYM_UomWEB";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import LayoutSet2 from "../../../../../_Layouts/LayoutSet2";
import { GetVitalSetupWithResult_EP } from "@acutech_WEP_FORMS/EMR/emr_vitalWEB/emr_vitalWEB";
import { IUomConversionsValues } from "@acutech_WEP_GLOBAL/SYM/SYM_UomWEB/ISYM_UomWEB";
import { ISegmentColumnValue } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";
import {
  validateFeetAndInch,
  validateNumber,
} from "@acutech_utils/validationSchema";
import { toast } from "react-toastify";
import { GlobalDateTimeFormat, isParseISODate } from "@acutech_utils/appConstants";
import DateTimePickerRF from "@acutech_lib/DateTimePickerRF";
import Image from "next/image";
import { SVG_VITAL_Icon } from "../../../../_Svgs/CustomSvg";
import { IVitalAppointmentListTab } from "@acutech_modules/MSM/AppointmentList/IAppointmentList";

import { iconSize_15px } from "@acutech_appearance/iconSize";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import CloseIcon from "@mui/icons-material/Close";
import DoneIcon from "@mui/icons-material/Done";
import InsertLinkIcon from '@mui/icons-material/InsertLink';

import {
  arrow,
  autoUpdate,
  flip,
  FloatingArrow,
  FloatingFocusManager,
  offset,
  OpenChangeReason,
  shift,
  useClick,
  useDismiss,
  useFloating,
  useInteractions,
  useRole,
} from "@floating-ui/react";
import { AbdmLinkAllEP } from "@acutech_WEP_GLOBAL/SYM/sym_abdmWEB/sym_abdmWEB";

interface IDefault {
  vitalSetupList: IVitalField[];
}

const defaultValues: IDefault = {
  vitalSetupList: [],
};

interface IProps {
  tab_vital: IVitalEprescriptionTab | IVitalAppointmentListTab;
  form_name: string;
  patient_id: number;
  patient_encounter_id?: number;
  vital_date?: Date;
  doctor_id: number;
  department_id?: number;
  booking_id?: number;
  prescription_detail_id?: number;
  disabled?: boolean;
  prescriptionDatetimeWatch?: Date
  isLinkShow?: boolean
}

interface IVitalInputFieldProps {
  vitalSetup: IVitalField;
  fieldFormColumns: ISegmentColumnValue;
  index: number;
  vitalSetupList: IVitalField[];
  tab_vital: IVitalEprescriptionTab;
  handleOnChangeCallBack: () => void;
  prescriptionDatetimeWatch?: Date;
  disabled: boolean;
}
const VitalInputField = React.memo(
  ({

    vitalSetup,
    fieldFormColumns,
    vitalSetupList,
    tab_vital,
    index,
    handleOnChangeCallBack,
    prescriptionDatetimeWatch,
    disabled
  }: IVitalInputFieldProps) => {
    const vFilter = vitalSetupList?.find(
      (x: IVitalField) =>
        x.vital_setup_field_id === vitalSetup?.post_fix_reference_id
    );

    const fieldFormPostColumns =
      tab_vital?.columns &&
      tab_vital?.columns[vFilter?.internal_control_id as "dt_vital_date"];

    const lowValue = vitalSetup?.numeric_normal_low_value;
    const highValue = vitalSetup?.numeric_normal_high_value;

    const label =
      vitalSetup?.display_name ?? fieldFormColumns?.column_display_name_1;

    const selectRfIndex = vitalSetupList?.findIndex(
      (x: IVitalField) =>
        x.vital_setup_field_id === vitalSetup?.post_fix_reference_id
    );
    vitalSetupList[index].display_name = label;




    return (
      <Box
        sx={{
          minWidth: "0rem",
          width: "100%",
        }}
      >
        {fieldFormColumns?.column_field_type === "INPUTRF" ? (
          <InputRF
            helperText={
              (lowValue && lowValue !== "") || (highValue && highValue !== "")
                ? `Ref. Range : ${lowValue ?? 0} - ${highValue ??
                0} ${vitalSetup?.uom_display_name ?? ""}`
                : undefined
            }
            name={`vitalSetupList.${index}.result`}
            fullWidth
            disabled={vitalSetup?.vital_field_code === "BMI" ? true : disabled}
            label={label}
            onChange={() => {
              if (
                vitalSetup?.vital_field_code === "HG" ||
                vitalSetup?.vital_field_code === "WG"
              ) {
                handleOnChangeCallBack();
              }
            }}
            placeholder={fieldFormColumns?.column_place_holder ?? label}
            title={fieldFormColumns?.column_tool_tip ?? ""}
            endDecorator={
              fieldFormPostColumns?.column_visibility &&
                fieldFormPostColumns?.column_field_type === "SELECTRF" ? (
                <SelectRF
                  size="sm"
                  name={`vitalSetupList.${selectRfIndex}.result`}
                  sx={inputEndDecorator3CSS}
                  variant="soft"
                  returnMode="json"
                  keyValue={
                    vFilter?.key_value && vFilter?.key_value !== ""
                      ? JSON.parse(vFilter?.key_value)
                      : undefined
                  }
                  apiPath={vFilter?.api_path}
                  onChange={() => {
                    if (
                      vFilter?.vital_field_code === "HG_UOM" ||
                      vFilter?.vital_field_code === "WG_UOM"
                    ) {
                      handleOnChangeCallBack();
                    }
                  }}
                ></SelectRF>
              ) : (
                <React.Fragment>
                  {fieldFormColumns?.column_display_name_2}
                </React.Fragment>
              )
            }
          ></InputRF>
        ) : fieldFormColumns?.column_field_type === "DATEPICKERRF" ? (
          <DateTimePickerRF
            label={fieldFormColumns?.column_display_name_1}
            name={`vitalSetupList.${index}.result`}
            formControlSx={{
              "& .MuiInput-root": {
                width: "100%",
              },
            }}
            disabled={disabled}
            // isRequired={true}
            format={GlobalDateTimeFormat()} ampm={false}
            maxDate={new Date()}
          // rules={{ -- TODO REMOVE AFTER TEST
          //   validate: (value: any) => {
          //     if (!value) return true;
          //     const vitalDate =
          //       value instanceof Date
          //         ? value
          //         : value?.$d instanceof Date
          //           ? value.$d
          //           : new Date(value);

          //     const prescriptionDate =
          //       prescriptionDatetimeWatch instanceof Date
          //         ? prescriptionDatetimeWatch
          //         : new Date(prescriptionDatetimeWatch ?? new Date());

          //     if (vitalDate < prescriptionDate) {
          //       return "Vital date cannot be earlier than Prescription date.";
          //     }

          //     return true;
          //   }
          // }}
          ></DateTimePickerRF>
        ) : (
          <React.Fragment></React.Fragment>
        )}
      </Box>
    );
  }
);

const EMR_patient_vitals_segment = (
  {
    ref,
    tab_vital,
    form_name,
    patient_id,
    patient_encounter_id,
    vital_date,
    doctor_id,
    department_id = 0,
    prescription_detail_id,
    booking_id,
    disabled = false,
    prescriptionDatetimeWatch,
    isLinkShow = false
  }: IProps & {
    ref?: React.RefObject<unknown>;
  }
) => {
  const formMethods = useForm<IDefault>({
    mode: "onBlur",
    defaultValues: defaultValues,
  });

  const {
    getValues,
    reset,
    control,
    handleSubmit,
    watch,
    setValue,
  } = formMethods;

  const [vitalMasterDetails, setVitalMasterDetails] = React.useState({
    vital_setup_master_id: 0,
    vital_department_doctors_id: 0,
    vital_header_id: 0,
  });

  const [weightHeightProperty, setWeightHeight] = React.useState({
    needTrigger: true,
  });
  const {
    fields: vitalSetupList,
    append: appendVitalSetupList,
    remove: removeVitalSetupList,
    update: updateVitalSetupList,
  } = useFieldArray({
    control,
    name: "vitalSetupList",
  });

  const {
    data: vitalSetupFieldList,
    isLoading: vitalSetupLoading,
  } = useQuery({
    queryKey: [
      "EMR_patient_vitals_segment",
      form_name,
      doctor_id,
      department_id,
      patient_id,
      patient_encounter_id,
      vital_date,
      booking_id,
      prescription_detail_id,
    ],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetVitalSetupWithResult_EP(
        form_name,
        doctor_id,
        department_id,
        patient_id,
        patient_encounter_id,
        vital_date,
        booking_id,
        prescription_detail_id,
        true,
        5,
        1
      );
    },
  });  

  const [heightConvUQ, weightConvUQ] = useQueries({
    queries: [
      {
        refetchOnWindowFocus: false,
        queryKey: ["patient_vital", "heightConvUQ"],
        queryFn: async () =>
          await GetUomConversionsValuesEP("HIG", 0, true, 5, 1, null),
      },

      {
        refetchOnWindowFocus: false,
        queryKey: ["patient_vital", "weightConvUQ"],
        queryFn: async () =>
          await GetUomConversionsValuesEP("WIG", 0, true, 5, 1, null),
      },
    ],
  });

  console.log('vitalSetupFieldList?.data--',vitalSetupFieldList?.data);
  

  const { data: heightConvList } = heightConvUQ;
  const { data: weightConvList } = weightConvUQ;

  React.useEffect(() => {
    const vVitalData = vitalSetupFieldList?.data;

    if (vVitalData) {
      const vitalHeaderId = vVitalData?.vital_header_id ?? 0;

      setVitalMasterDetails({
        vital_department_doctors_id:
          vVitalData?.vital_department_doctors_id ?? 0,
        vital_setup_master_id: vVitalData?.vital_setup_master_id ?? 0,
        vital_header_id: vitalHeaderId,
      });

      const vitalField: IVitalField[] = vVitalData?.fields ?? [];

      if (vitalHeaderId && vitalHeaderId > 0) {
        const filteredVitalList: IVitalField[] = vitalField?.map(
          (x: IVitalField) => {
            let result: number | string | Date | JSON | null = x?.result;

            const col =
              tab_vital?.columns &&
              tab_vital?.columns[x?.internal_control_id as "dt_vital_date"];

            if (col) {
              if (col?.column_field_type === "DATEPICKERRF") {
                if (x?.result && x?.result?.trim() !== "") {
                  result = isParseISODate(x?.result as string);
                } else {
                  result = new Date();
                }
              } else if (col?.column_field_type === "SELECTRF") {
                const isString = isNaN((x?.result as unknown) as number);

                const heightKeyValue: { key: string; value: string } =
                  x?.key_value && x?.key_value !== ""
                    ? JSON.parse(x?.key_value)
                    : undefined;

                if (heightKeyValue) {
                  if (!isString) {
                    result = Number(x?.result);
                  }
                }
              }
            }

            return { ...x, result: result };
          }
        ) as IVitalField[];

        setValue("vitalSetupList", filteredVitalList ?? []);
      } else {
        const filteredVitalList: IVitalField[] = vitalField?.map(
          (x: IVitalField) => {
            let result: number | string | Date | JSON | null = x?.result;

            const col =
              tab_vital?.columns &&
              tab_vital?.columns[x?.internal_control_id as "dt_vital_date"];

            if (col) {
              if (col?.column_field_type === "DATEPICKERRF") {
                if (x?.result && x?.result?.trim() !== "") {
                  result = isParseISODate(x?.result as string);
                } else {
                  result = prescriptionDatetimeWatch ?? new Date();
                }
              }
            }

            return { ...x, result: result };
          }
        ) as IVitalField[];

        setValue("vitalSetupList", filteredVitalList ?? []);
      }
    } else {
      setValue("vitalSetupList", []);
    }
  }, [vitalSetupFieldList?.data, prescription_detail_id,
    prescriptionDatetimeWatch,]);



  React.useEffect(() => {
    const minHeightUom = "M";
    const minWeightUom = "Kg";

    const vGetValue = getValues().vitalSetupList;

    const heightObj = vGetValue?.find(
      (x: IVitalField) => x.vital_field_code === "HG"
    );
    const weightObj = vGetValue?.find(
      (x: IVitalField) => x.vital_field_code === "WG"
    );

    const heightUomObj = vGetValue?.find(
      (x: IVitalField) =>
        x.vital_setup_field_id === heightObj?.post_fix_reference_id
    );
    const weightUomObj = vGetValue?.find(
      (x: IVitalField) =>
        x.vital_setup_field_id === weightObj?.post_fix_reference_id
    );

    const heightKeyValue =
      heightUomObj?.key_value && heightUomObj?.key_value !== ""
        ? JSON.parse(heightUomObj?.key_value)
        : undefined;
    const weightKeyValue =
      weightUomObj?.key_value && weightUomObj?.key_value !== ""
        ? JSON.parse(weightUomObj?.key_value)
        : undefined;

    const heightResult = {
      value: heightObj?.result,
      uom_id:
        heightUomObj?.result &&
        Number(
          heightUomObj?.result[heightKeyValue?.key] ?? heightUomObj?.result
        ),
    };
    const weightResult = {
      value: weightObj?.result,
      uom_id:
        weightUomObj?.result &&
        Number(
          weightUomObj?.result[weightKeyValue?.key] ?? weightUomObj?.result
        ),
    };

    if (
      !validationHeightWeight(
        heightResult?.value ?? "",
        weightResult?.value ?? ""
      )
    ) {
      return;
    }
    debugger;

    const heightConVal: IUomConversionsValues = heightConvList?.data?.find(
      (x: IUomConversionsValues) =>
        x.from_uom_id === heightResult?.uom_id &&
        x.to_uom_code === minHeightUom
    );

    const weightConVal: IUomConversionsValues = weightConvList?.data?.find(
      (x: IUomConversionsValues) =>
        x.from_uom_id === weightResult?.uom_id &&
        x.to_uom_code === minWeightUom
    );

    const heightConvInch: IUomConversionsValues = heightConvList?.data?.find(
      (x: IUomConversionsValues) =>
        x.from_uom_code === "INCH" && x.to_uom_code === minHeightUom
    );

    let heightMeter: number = 0;
    let weightKg: number = 0;

    if (heightResult?.value && heightResult?.value !== "") {
      const heightValueTot = heightResult?.value.split("'");

      let conversionValue = 0;

      if (heightConVal?.conversion_value) {
        conversionValue = heightConVal?.conversion_value;
      } else if (heightObj?.result[heightKeyValue?.code] === minHeightUom) {
        conversionValue = 1;
      }

      const heightValue = heightValueTot[0];
      const heightValueInchMeter = heightValueTot[1]
        ? (Number(heightValueTot[1]) ?? 0) * heightConvInch?.conversion_value
        : 0;

      heightMeter =
        (Number(heightValue) ?? 0) * conversionValue +
        (heightValueInchMeter ?? 0);
    }

    if (weightResult?.value) {
      let conversionValue = 0;

      if (weightConVal?.conversion_value) {
        conversionValue = weightConVal?.conversion_value;
      } else if (weightObj?.result[weightKeyValue?.code] === minWeightUom) {
        conversionValue = 1;
      }
      weightKg = (Number(weightResult?.value) ?? 0) * conversionValue;
    }

    const bmiIndex = vitalSetupList?.findIndex(
      (x: IVitalField) => x.vital_field_code === "BMI"
    );
    const bmiObj = vitalSetupList[bmiIndex];
    const bmiFormula = bmiObj?.formula;
    if (bmiObj && bmiFormula) {
      if (bmiFormula && heightMeter > 0 && weightKg > 0) {
        let bmi: number = eval(bmiFormula).toFixed(2);

        if (isNaN(bmi)) {
          bmi = 0;
        }

        if (bmi && vitalSetupList[bmiIndex]?.result != `${bmi}`) {
          updateVitalSetupList(bmiIndex, {
            ...bmiObj,
            result: `${bmi}`,
          });
        }
      }
    }
  }, [
    weightHeightProperty?.needTrigger,
    heightConvList,
    weightConvList,
    vitalSetupFieldList?.data,
  ]);

  const handleOnChangeCallBack = React.useCallback(() => {
    setWeightHeight((prev) => ({ needTrigger: !prev.needTrigger }));
  }, []);

  const validationHeightWeight = (
    height: string,
    weight: string
  ): boolean => {
    let isValid = { isValidate: true, message: "" };

    if (height && height !== "" && !validateFeetAndInch(height ?? "")) {
      isValid = { isValidate: false, message: "Please Enter Valid Height." };
    } else if (weight && weight !== "" && !validateNumber(weight)) {
      isValid = { isValidate: false, message: "Please Enter Valid Weight." };
    }
    if (!isValid.isValidate) {
      toast.error(isValid?.message, { toastId: "vital_validation" });
    }
    return isValid?.isValidate;
  };

  React.useImperativeHandle(
    ref,
    () => ({
      getData: async () => {
        return await getVitalResult();
      },
      clearAll: async () => {
        reset({ ...defaultValues });
      },
    }),
    [getValues().vitalSetupList]
  );

  const getVitalResult = async () => {
    let params: IFinalVitalResult = {};

    await handleSubmit(
      (param: IDefault) => {
        let data: IVitalResult[] = param?.vitalSetupList?.map(
          (x: IVitalField) => {
            const fieldFormPostColumns =
              tab_vital?.columns &&
              tab_vital?.columns[x?.internal_control_id as "dt_vital_date"];
            const keyValue =
              x?.key_value && x?.key_value !== ""
                ? JSON.parse(x?.key_value)
                : undefined;

            let res: string = x?.result;

            if (fieldFormPostColumns?.column_field_type === "SELECTRF") {
              res =
                x?.result && x?.result !== ""
                  ? x?.result[keyValue?.key] ?? x?.result
                  : "";
            }

            return {
              vital_line_id: x?.vital_line_id ?? 0,
              display_name:
                x?.display_name ??
                fieldFormPostColumns?.column_display_name_1,
              result: res && res !== "" ? res : null,
              vital_field_code: x?.vital_field_code,
              vital_setup_field_id: x?.vital_setup_field_id,
              field_type:
                fieldFormPostColumns?.column_field_type ?? "INPUTRF",
            };
          }
        );

        const vdateVital = data?.find(
          (vital) => vital.vital_field_code === "VDATE"
        );

        if (vdateVital && vdateVital.result) {
          const allOtherEmptyOrNull = data?.every((vital) => {
            return (
              vital.vital_field_code === "VDATE" ||
              vital.result === null ||
              vital.result === ""
            );
          });

          if (allOtherEmptyOrNull === true) {
            const vIndex = data?.findIndex(
              (vital) => vital.vital_field_code === "VDATE"
            );

            if (data && vIndex) {
              data[vIndex].result = null;
            }
          }
        }

        console.log("getVitalResult-null", data);

        params = {
          isValidated: true,
          vital_department_doctors_id:
            vitalMasterDetails?.vital_department_doctors_id ?? 0,
          vital_setup_master_id:
            vitalMasterDetails?.vital_setup_master_id ?? 0,
          vital_header_id: vitalMasterDetails?.vital_header_id ?? 0,
          results: data,
        };
      },
      (param: FieldErrors<IDefault>) => {
        const ar = param?.vitalSetupList![0];
        const fieldError =
          ar && ((Object.keys(ar)[0] as unknown) as IDefault);
        const eProperty = (fieldError as unknown) as keyof FieldErrors<
          IDefault
        >;
        const message = ar && ar[eProperty as keyof IVitalField]?.message;
        toast.error(message);
        params = {
          isValidated: false,
          vital_department_doctors_id:
            vitalMasterDetails?.vital_department_doctors_id ?? 0,
          vital_setup_master_id:
            vitalMasterDetails?.vital_setup_master_id ?? 0,
          results: undefined,
        };
      }
    )();

    return params;
  };

  const [removeService, setRemoveService] = React.useState({
    isPopper: false,
    removeIndex: 0,
  });
  const handleonpoperClose = () => {
    debugger;

    setRemoveService((prev) => ({ ...prev, isPopper: false, removeIndex: 0 }));
  };
  const arrowRef = React.useRef(null);
  const { refs, floatingStyles, context, middlewareData } = useFloating({
    open: removeService.isPopper,
    //onOpenChange: handleOnOpenChage,
    middleware: [
      offset(2),
      flip({ fallbackAxisSideDirection: "start", crossAxis: true }),
      shift(),
      arrow({
        element: arrowRef,
      }),
    ],
    whileElementsMounted: autoUpdate,
  });
  const ARROW_WIDTH = 15;
  const ARROW_HEIGHT = 10;
  const arrowX = middlewareData.arrow?.x ?? 0;
  const arrowY = middlewareData.arrow?.y ?? 0;
  const transformX = arrowX + ARROW_WIDTH / 2;
  const transformY = arrowY + ARROW_HEIGHT;
  const org_popover_click = useClick(context);
  const org_popover_dismiss = useDismiss(context);
  const org_popover_role = useRole(context);
  const arrowEls = document.querySelectorAll("#floating-offset .arrow");
  const PLACEMENTS = ["top", "bottom", "left", "right"] as const;
  const { getReferenceProps, getFloatingProps } = useInteractions([
    org_popover_click,
    org_popover_dismiss,
    org_popover_role,


  ]);

  const [isAbha, setIsAbha] = React.useState<boolean>(false);
  const handleOnAbhaLink = async () => {
    // setSectionProperties((prev) => ({
    //   ...prev,
    //   isSavingLoading: true,
    // }));
    setRemoveService({ ...removeService, isPopper: false })
    setIsAbha(true)
    const request = {
      flag_for: "PATIENT_VITAL_ABHA_LINK",
      reference_number: String(vitalMasterDetails?.vital_header_id ?? 0),
      json_abdm_ref: JSON.stringify([]),
      web_page_url: "",
      status: true,
      user_id: 0,
      session_id: "",
      language_id: 0,
      location_id: 0,
      installation_id: 1,
      org_id: 5,
      json_filter: "",
    };
    try {
      let res = await AbdmLinkAllEP(request);
      toast[res.action as "success"](res?.title);
    } catch (error) {
      toast.error("something went wrong");
    } finally {
      setIsAbha(false)
    }
  };

  console.log('vitalSetupList--',tab_vital);

  return (
    <LayoutSet2
      widgetIcon={<SVG_VITAL_Icon fontColor="#077263"></SVG_VITAL_Icon>}
      expanded={true}
      title={tab_vital?.tab_display_name_1}
    >
      {vitalSetupLoading === true && (
        <Stack p={2}>
          <CircularProgress
            size="sm"
            sx={{ alignSelf: "center" }}
          ></CircularProgress>
        </Stack>
      )}

      <FormProvider {...formMethods}>
        <Grid
          container
          sx={{
            ...containerSpacing3CSS,
            pointerEvents: disabled === true ? "none" : undefined,
          }}
        >
          {vitalSetupList?.map((vitalSetup: IVitalField, index) => {
            const fieldFormColumns =
              tab_vital?.columns &&
              tab_vital?.columns[
              vitalSetup?.internal_control_id as "dt_vital_date"
              ];

                                  


            const isLogo: boolean = (vitalSetup?.is_logo &&
              vitalSetup?.logo &&
              vitalSetup?.logo !== "") as boolean;

            return Boolean(vitalSetup?.is_child) === false &&
              Boolean(vitalSetup?.status) === true &&
              fieldFormColumns?.column_visibility ? (
              <Grid
                key={vitalSetup?.id}
                xs={12}
                sm={4}
                lg={2.4}
                sx={{
                  order: vitalSetup?.sequence_number,
                }}
              >
                {isLogo ? (
                  <Card
                    size="sm"
                    sx={{
                      p: "3px",
                      height: "100%",
                    }}
                  >
                    <Stack
                      direction={"row"}
                      spacing={0.5}
                      sx={{
                        height: "100%",
                      }}
                    >
                      {vitalSetup?.is_logo === true && (
                        <React.Fragment>
                          <Avatar
                            sx={{
                              alignSelf: "center",
                              width: "25px",
                              height: "25px",
                              font: "9px",
                            }}
                            src={vitalSetup?.logo}
                          />
                          <Divider
                            sx={{ width: "0.5px" }}
                            orientation="vertical"
                          ></Divider>
                        </React.Fragment>
                      )}

                      <VitalInputField
                        vitalSetup={vitalSetup}
                        fieldFormColumns={fieldFormColumns}
                        index={index}
                        handleOnChangeCallBack={handleOnChangeCallBack}
                        vitalSetupList={vitalSetupList}
                        tab_vital={tab_vital}
                        prescriptionDatetimeWatch={prescriptionDatetimeWatch}
                        disabled={disabled}
                      ></VitalInputField>
                    </Stack>
                  </Card>
                ) : (
                  <VitalInputField
                    vitalSetup={vitalSetup}
                    fieldFormColumns={fieldFormColumns}
                    index={index}
                    handleOnChangeCallBack={handleOnChangeCallBack}
                    vitalSetupList={vitalSetupList}
                    tab_vital={tab_vital}
                    prescriptionDatetimeWatch={prescriptionDatetimeWatch}
                    disabled={disabled}
                  ></VitalInputField>
                )}
              </Grid>
            ) : (
              <React.Fragment></React.Fragment>
            );
          })}
        </Grid>

        {removeService.isPopper && (
          <FloatingFocusManager context={context} modal={false}>
            <Box
              ref={refs.setFloating}
              sx={{
                display: "flex",
                justifyContent: "center",
                position: "absolute",
                top: "40px",
                alignItems: "center",
                justifySelf: "end"
              }}
              {...getFloatingProps()}
            >
              <Card
                variant="soft"
                color="primary"
                // invertedColors
                sx={{
                  zIndex: 1,
                  display: "flex",
                  justifyContent: "flex-end",

                }}
              >
                <FloatingArrow
                  fill="#c7dff7"
                  ref={arrowRef}
                  context={context}
                  width={ARROW_WIDTH}
                  height={ARROW_HEIGHT}
                  style={{
                    left: "75%",
                  }}
                />
                <CardContent orientation="vertical">
                  <Alert
                    size="sm"
                    startDecorator={
                      <WarningAmberIcon fontSize="small" />
                    }
                  >
                    Are you sure? Once you link it, you cannot undo
                  </Alert>
                </CardContent>
                <CardActions
                  sx={{
                    display: "flex",
                    justifyContent: "flex-end",
                  }}
                >
                  <Button
                    size="sm"
                    color="danger"
                    variant="soft"
                    // onClick={() =>
                    //   setRemoveService({ ...removeService, isPopper: false })
                    // }
                    onClick={handleonpoperClose}
                    startDecorator={
                      <CloseIcon
                        sx={{ ...iconSize_15px }}
                      />
                    }
                  >
                    No
                  </Button>

                  <Button
                    size="sm"
                    onClick={() => handleOnAbhaLink()}
                    startDecorator={
                      <DoneIcon
                        sx={{ ...iconSize_15px }}
                      />
                    }
                  >
                    Yes
                  </Button>
                </CardActions>
              </Card>
            </Box>
          </FloatingFocusManager>
        )}
      </FormProvider>
    </LayoutSet2>
  );
};

export default React.memo(EMR_patient_vitals_segment);
EMR_patient_vitals_segment.displayName = "EMR_patient_vitals_segment";
VitalInputField.displayName = "VitalInputField";
