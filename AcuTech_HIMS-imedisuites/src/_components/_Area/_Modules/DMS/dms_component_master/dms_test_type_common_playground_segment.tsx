"use client";
import * as React from "react";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import InputRF from "@acutech_lib/InputRF";
import SelectRF from "@acutech_lib/SelectRF";
import { toast } from "react-toastify";
import {
  group_type,
  ICommonPlayground,
  IGenderListType,
  IGroupTList,
  IInstructionform,
  INumericClubDefault,
  INumericGroupDefault,
  ISpecialIns,
  IComponentsDetailsref,
} from "./Idms_components_master";
import { useQuery } from "@tanstack/react-query";
import { GetUomEP } from "@acutech_WEP_GLOBAL/SYM/SYM_UomWEB/SYM_UomWEB";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import FullscreenIcon from "@mui/icons-material/Fullscreen";
import {
  Box,
  Button,
  Divider,
  Grid,
  Modal,
  ModalDialog,
  Option,
} from "@mui/joy";
import Dms_numeric_details_playground_segment from "./dms_numeric_details_playground_segment";
import CloseIcon from "@mui/icons-material/Close";
import Dms_components_master_group_type_playground_segment from "./dms_components_master_group_type_playground_segment";
import Dms_componet_master_group_list_type_playground_segment from "./dms_componet_master_group_list_type_playground_segment";
import Dms_component_master_numeric_club_preview_segment from "../dms_component_master_numeric_club/dms_component_master_numeric_club_preview_segment";
import Dms_component_master_numeric_group_preview_segment from "../dms_component_master_numeric_group/dms_component_master_numeric_group_preview_segment";
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import { IComponentDetailsFormTabs } from "./IDms_components_details";
import Dms_xray_playground_sgm from "./dms_xray_palyground_sgm";
import Dms_component_master_usg_playground_segment from "../dms_component_master_usg/dms_component_master_usg_playground_segment";
import Dms_component_master_ct_scan_playground_segment from "../dms_component_master_ct_scan/dms_component_master_ct_scan_playground_segment";
import Dms_component_master_text_playground_segment from "../dms_component_master_text/dms_component_master_text_playground_segment";
import Dms_mri_playground_sgm from "./dms_mri_playground_sgm";
interface IProps {
  componentDetails?: React.MutableRefObject<IComponentsDetailsref | undefined>;
  groupTypeList: IGroupTList[] | undefined;
  grup_type_data: group_type | undefined;
  instructionRef: React.RefObject<IInstructionform>;
  specialInstruction: ISpecialIns | undefined;
  header: string;
  numericClub: INumericClubDefault[] | undefined;
  numericGroup: INumericGroupDefault[] | undefined;
  preview: () => void;
  tabIndex?: number;
}

const Dms_test_type_common_playground = ({
  ref,
  ...props
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  const instructionRef = props.instructionRef;
  const initValues: ICommonPlayground = {
    ddl_gender_codes: "",
    txt_age_from: "",
    ddl_age_from_stream: "",
    txt_age_to: "",
    ddl_age_to_stream: "",
  };

  const [isModelOpen, setisModelOpen] = React.useState<boolean>(false);

  const formMethods = useForm<ICommonPlayground>({
    defaultValues: initValues,
  });
  const {
    handleSubmit,
    watch,
    setValue,
    clearErrors,
    reset,
    getValues,
    formState: { isValid: fromIsValid },
  } = formMethods;

  const { data: ageList } = useQuery({
    queryKey: ["ageKey"],
    queryFn: async () => {
      return await GetUomEP("AGE_STREAM");
    },
  });

  const {
    isLoading: isGenderLoading,
    error: GenderError,
    data: genderList,
    isFetching: isGenderFetching,
  } = useQuery({
    queryKey: ["genderKey"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetQuickCodesEP("gender", true, 5, 1);
    },
  });

  const [showPreview, setShowPreviw] = React.useState<boolean>(false);
  const [filterGender, setFilterGender] = React.useState<ICommonPlayground>();
  const [showCommonPreview, setShowCommonPreview] = React.useState<boolean>(
    false
  );
  const [showPreviewData, setShowPreviewData] = React.useState<ISpecialIns>();
  const [shownoreditorData, setShowNoreditorData] = React.useState<
    string | undefined
  >();
  const [commonPreviewData, setCommonPreviewData] = React.useState<
    ICommonPlayground
  >();
  console.log("props?.showPreviewData..", props?.specialInstruction);
  const handleOnShowPreview = async () => {
    if (showPreview && props.header === "Numeric") {
      let instructionData = await instructionRef?.current?.getData();

      setShowPreviewData(instructionData?.param);
    }

    setShowPreviw(true);
    setShowCommonPreview(!showCommonPreview);
    props.preview();

    // setFilterGender(params);
  };
  // const getFilteredUSG = async () => {
  //   let params;
  //   await handleSubmit(
  //     (param: ICommonPlayground) => {
  //       params = {
  //         ddl_gender_codes: param.ddl_gender_codes,
  //         txt_age_from: param.txt_age_from,
  //         ddl_age_from_stream: param.ddl_age_from_stream,
  //         txt_age_to: param.txt_age_to,
  //         ddl_age_to_stream: param.ddl_age_to_stream,
  //       };
  //     },
  //     (param: FieldErrors<ICommonPlayground>) => {
  //       const fieldError = (Object.keys(
  //         param
  //       )[0] as unknown) as ICommonPlayground;
  //       const eProperty = (fieldError as unknown) as keyof FieldErrors<
  //         ICommonPlayground
  //       >;
  //       toast.error(param[eProperty]?.message);
  //     }
  //   )();
  //   return params
  // }
  const vFilteredGenderData = getValues();
  const getFilteredGenderData = React.useMemo(() => {
    if (vFilteredGenderData) {
      return {
        ddl_gender_codes: vFilteredGenderData?.ddl_gender_codes,
        ddl_age_from_stream: vFilteredGenderData?.ddl_age_from_stream,
        ddl_age_to_stream: vFilteredGenderData?.ddl_age_to_stream,
        txt_age_from: vFilteredGenderData.txt_age_from,
        txt_age_to: vFilteredGenderData.txt_age_to,
      };
    }
  }, [vFilteredGenderData]);
  console.log("ddl_age_to_stream", getValues("ddl_age_to_stream"));

  React.useImperativeHandle(
    ref,
    () => ({
      getData: async () => {
        let isValidated = true;
        let param = null;
        await handleSubmit(
          (param1: ICommonPlayground) => {
            param = {
              ddl_gender_codes: param1.ddl_gender_codes,
              txt_age_from: param1.txt_age_from,
              ddl_age_from_stream: param1.ddl_age_from_stream,
              txt_age_to: param1.txt_age_to,
              ddl_age_to_stream: param1.ddl_age_to_stream,
            };
          },
          (param2: FieldErrors<ICommonPlayground>) => {
            isValidated = false;
            param = param2;
            const fieldError = (Object.keys(
              param2
            )[0] as unknown) as ICommonPlayground;
            const eProperty = (fieldError as unknown) as keyof FieldErrors<
              ICommonPlayground
            >;
            toast.error(param2[eProperty]?.message);
          }
        )();
        return { isValidated, param };
      },
      crearAll: async (isAllClear = false) => {
        if (isAllClear) {
          reset(initValues);
        } else {
          reset();
        }
      },
    }),
    []
  );

  const {
    isLoading: isFormLoading,
    error: formError,
    data: formData,
    isFetching: isFormFetching,
    isError: isFormError,
    isRefetching: isFormRefetching,
  } = useQuery({
    queryKey: ["DetailsPlaygroundFormKey"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let res = await GetUserFormRuleEP("detail_playground");

      if (res) {
        return res.data[0];
      } else {
        return {};
      }
    },
  });

  const segmentColValues:
    | IComponentDetailsFormTabs
    | undefined = React.useMemo(() => {
    const segmentValues: IComponentDetailsFormTabs = {};

    if (!isFormError && formData) {
      for (const [key, value] of Object.entries(formData)) {
        if (Array.isArray(value)) {
          for (const f_tabs of value) {
            segmentValues[
              (f_tabs.tab_internal_control_id as unknown) as "tab_details_playground"
            ] = f_tabs;

            for (const c_tabs of Object.entries(f_tabs)) {
              var ccl = new Map();
              if (Array.isArray(c_tabs[1])) {
                for (const f_ccl of c_tabs[1]) {
                  ccl.set(f_ccl.column_internal_control_id, f_ccl);
                }
                if (segmentValues) {
                  segmentValues[
                    (f_tabs?.tab_internal_control_id as unknown) as "tab_details_playground"
                  ]!.columns = Object.fromEntries(ccl);
                }
              }
            }
          }
        }
      }
      return {
        ...(segmentValues as IComponentDetailsFormTabs),
        column_form_rule_id: formData?.column_form_rule_id as Number,
        form_name: formData?.form_name as string,
        display_name: formData?.display_name as string,
      } as IComponentDetailsFormTabs;
    }
  }, [formData]);

  let columns = segmentColValues?.tab_details_playground?.columns;
  const previewChild = (
    <FormProvider {...formMethods}>
      {segmentColValues?.tab_details_playground?.tab_visibility && (
        <LayoutSet1
          title={`${
            props.header === "MULTIPLE_GROUP_TYPE"
              ? "Multiple Group Type"
              : props.header === "GROUP_TYPE"
              ? "Group Type"
              : props.header === "NUMERIC"
              ? "Numeric"
              : props.header === "NUMERIC_CLUB"
              ? "Numeric Club"
              : props.header === "ECHO"
              ? "Echo"
              : props.header === "NUMERIC_GROUP"
              ? "Numeric Group"
              : props.header === "X_RAY"
              ? "X-Ray"
              : props.header === "CT_SCAN"
              ? "CT Scan"
              : props.header === "TEXT"
              ? "Text"
              : props.header
          } ${segmentColValues?.tab_details_playground?.tab_display_name_1}`}
          sx={{ margin: isModelOpen ? 0 : "", width: "100%" }}
          toolbar={
            columns?.btn_full_screen?.column_visibility && (
              <Button
                title={isModelOpen ? "Close" : "Full Screen"}
                startDecorator={
                  isModelOpen ? <CloseIcon /> : <FullscreenIcon />
                }
                size="sm"
                onClick={() => setisModelOpen((prev) => !prev)}
              ></Button>
            )
          }
        >
          <Grid container sx={containerSpacing2CSS}>
            {columns?.ddl_gender_codes?.column_visibility && (
              <Grid
                xs={12}
                sm={isModelOpen ? 12 : 12}
                md={isModelOpen ? 4.5 : 12}
              >
                <SelectRF
                  name={"ddl_gender_codes"}
                  label={"Gender"}
                  variant="outlined"
                  alignSelf="center"
                  placeholder={"Gender"}
                  title={"Gender"}
                >
                  {!isGenderLoading && genderList?.data
                    ? genderList?.data.map((data: IGenderListType) => (
                        <Option
                          key={data.quick_code_value_id}
                          value={data?.value}
                        >
                          {data?.value}
                        </Option>
                      ))
                    : null}
                </SelectRF>
              </Grid>
            )}
            {columns?.txt_age_from?.column_visibility && (
              <Grid
                xs={12}
                sm={isModelOpen ? 4.75 : 5}
                md={isModelOpen ? 3 : 4.5}
              >
                <InputRF
                  name={"txt_age_from"}
                  label={"Age From"}
                  placeholder={"Age From"}
                  title={"Age From"}
                  type="number"
                  endDecorator={
                    <SelectRF
                      name={"ddl_age_from_stream"}
                      variant="outlined"
                      alignSelf="center"
                      title={"Age From Stream"}
                    >
                      {ageList?.data?.map(
                        (ageitem: {
                          uom_id: number | null | undefined;
                          uom_desc: string;
                          uom_code: string;
                        }) => (
                          <Option key={ageitem.uom_id} value={ageitem.uom_code}>
                            {" "}
                            {ageitem.uom_desc}{" "}
                          </Option>
                        )
                      )}
                    </SelectRF>
                  }
                ></InputRF>
              </Grid>
            )}
            {columns?.txt_age_to?.column_visibility && (
              <Grid
                xs={12}
                sm={isModelOpen ? 4.75 : 5}
                md={isModelOpen ? 3 : 4.5}
              >
                <InputRF
                  name={"txt_age_to"}
                  label={"Age To"}
                  placeholder={"Age To"}
                  title={"Age To"}
                  type="number"
                  endDecorator={
                    <SelectRF
                      name={"ddl_age_to_stream"}
                      variant="outlined"
                      alignSelf="center"
                      title={"Age To Stream"}
                    >
                      {ageList?.data?.map(
                        (ageitem: {
                          uom_id: number | string | null | undefined;
                          uom_desc: string | undefined;
                          uom_code: string;
                        }) => (
                          <Option key={ageitem.uom_id} value={ageitem.uom_code}>
                            {ageitem.uom_desc}
                          </Option>
                        )
                      )}
                    </SelectRF>
                  }
                ></InputRF>
              </Grid>
            )}

            <Grid
              xs={isModelOpen ? 12 : 2.7}
              sm={isModelOpen ? 2.5 : 2}
              md={isModelOpen ? 1.5 : 3}
              sx={{ display: "flex", justifyContent: "flex-end" }}
            >
              <Box marginTop={2}>
                {columns?.btn_preview?.column_visibility && (
                  <Button
                    onClick={() => {
                      handleOnShowPreview();
                    }}
                  >
                    {columns?.btn_preview?.column_display_name_1}
                  </Button>
                )}
              </Box>
            </Grid>
            <Grid xs={12} sm={12} md={12} mt={1} mb={2}>
              <Divider orientation="horizontal" />
            </Grid>
            {/* {showPreview && props.header === "GROUP_TYPE" && (
              <Grid xs={12} sm={12} md={12}>
                <Dms_components_master_group_type_playground_segment
                  showPreviewData={props?.specialInstruction}
                  shownoreditorData={shownoreditorData}
                  isModelOpen={isModelOpen}
                  grup_type_data={props?.grup_type_data}
                />
              </Grid>
            )}
            {showPreview && props.header === "MULTIPLE_GROUP_TYPE" && (
              <Grid xs={12} sm={12} md={12}>
                <Dms_componet_master_group_list_type_playground_segment
                  tabIndex={props?.tabIndex}
                  // showPreviewData={props?.specialInstruction}
                  // shownoreditorData={shownoreditorData}
                  isModelOpen={isModelOpen}
                  // groupTypeListData={props?.groupTypeList}
                  filterGender={getFilteredGenderData}
                  showCommonPreview={showCommonPreview}
                />
              </Grid>
            )} */}
            {/* {showPreview && props.header === "NUMERIC" && (
              <Grid xs={12} sm={12} md={12}>
                <Dms_numeric_details_playground_segment
                  filterGender={getFilteredGenderData}
                  showCommonPreview={showCommonPreview}
                  isModelOpen={isModelOpen}
                ></Dms_numeric_details_playground_segment>
              </Grid>
            )}
            {showPreview && props.header === "NUMERIC_CLUB" && (
              <Grid xs={12} sm={12} md={12}>
                <Dms_component_master_numeric_club_preview_segment
                  filterGender={getFilteredGenderData}
                  showCommonPreview={showCommonPreview}
                  isModelOpen={isModelOpen}
                />
              </Grid>
            )}
            {showPreview && props.header === "NUMERIC_GROUP" && (
              <Grid xs={12} sm={12} md={12}>
                <Dms_component_master_numeric_group_preview_segment
                  filterGender={getFilteredGenderData}
                  showCommonPreview={showCommonPreview}
                  isModelOpen={isModelOpen}
                />
              </Grid>
            )} */}

            {/**Satendra=====================================*/}
            {/* {showPreview && props.header === "X_RAY" && (
              <Grid xs={12} sm={12} md={12}>
                <Dms_xray_playground_sgm
                  showCommonPreview={showCommonPreview}
                  filterGender={getFilteredGenderData}
                ></Dms_xray_playground_sgm>
              </Grid>
            )}
            {showPreview && props.header === "MRI" && (
              <Grid xs={12} sm={12} md={12}>
                <Dms_mri_playground_sgm
                  showCommonPreview={showCommonPreview}
                  filterGender={getFilteredGenderData}
                ></Dms_mri_playground_sgm>
              </Grid>
            )}

            {showPreview && props.header === "USG" && (
              <Grid xs={12} sm={12} md={12}>
                <Dms_component_master_usg_playground_segment
                  showCommonPreview={showCommonPreview}
                  filterGender={getFilteredGenderData}
                />
              </Grid>
            )}
            {showPreview && props.header === "CT_SCAN" && (
              <Grid xs={12} sm={12} md={12}>
                <Dms_component_master_ct_scan_playground_segment
                  showCommonPreview={showCommonPreview}
                  filterGender={getFilteredGenderData}
                />
              </Grid>
            )}
            {showPreview && props.header === "TEXT" && (
              <Grid xs={12} sm={12} md={12}>
                <Dms_component_master_text_playground_segment
                  showCommonPreview={showCommonPreview}
                  filterGender={getFilteredGenderData}
                />
              </Grid>
            )} */}
          </Grid>
        </LayoutSet1>
      )}
    </FormProvider>
  );
  const previewChildMemo = React.useMemo(() => previewChild, [
    showPreview,
    showPreviewData,
  ]);
  const hiddenBox = {
    p: 0,
    m: 0,
    position: "static",
    visibility: "visible",
  };

  return (
    <Modal
      slotProps={{
        root: {
          id: "modal_play",
        },
      }}
      sx={!isModelOpen ? { ...hiddenBox } : { zIndex: 999 }}
      disablePortal={true}
      open={isModelOpen}
      keepMounted
      hideBackdrop={!isModelOpen}
      onClose={() => setisModelOpen(false)}
    >
      <ModalDialog
        size="sm"
        layout="center"
        sx={
          !isModelOpen
            ? { width: "100%", padding: 0, display: "contents" }
            : {
                display: "fixed",
                padding: 0,
                width: "70%",
                overflow: "auto",
              }
        }
      >
        {previewChild}
      </ModalDialog>
    </Modal>
  );
};
export default React.memo(Dms_test_type_common_playground);
Dms_test_type_common_playground.displayName = "Dms_test_type_common_playground";
