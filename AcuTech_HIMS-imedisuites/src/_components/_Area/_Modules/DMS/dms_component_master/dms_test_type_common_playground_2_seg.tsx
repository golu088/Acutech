"use client";
import * as React from "react";
import { IComponentDetailsFormTabs } from "./IDms_components_details";
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import { useQuery } from "@tanstack/react-query";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { GetUomEP } from "@acutech_WEP_GLOBAL/SYM/SYM_UomWEB/SYM_UomWEB";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import Dms_component_master_numeric_club_preview_segment from "../dms_component_master_numeric_club/dms_component_master_numeric_club_preview_segment";
import Dms_component_master_numeric_group_preview_segment from "../dms_component_master_numeric_group/dms_component_master_numeric_group_preview_segment";
import Dms_numeric_details_playground_segment from "./dms_numeric_details_playground_segment";
import Dms_componet_master_group_list_type_playground_segment from "./dms_componet_master_group_list_type_playground_segment";
import Dms_components_master_group_type_playground_segment from "./dms_components_master_group_type_playground_segment";
import Dms_xray_playground_sgm from "./dms_xray_palyground_sgm";
import {
  ICommonPlayground,
  IcomponentsDetails,
  IComponentsDetailsref,
  IComponentsDetails,
  IGenderListType,
  ISpecialIns,
} from "./Idms_components_master";
import FullscreenIcon from "@mui/icons-material/Fullscreen";
import ClearAllIcon from "@mui/icons-material/ClearAll";
import {
  Box,
  Button,
  Divider,
  Grid,
  IconButton,
  Modal,
  ModalDialog,
  Typography,
  Option,
  Stack,
} from "@mui/joy";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import CloseIcon from "@mui/icons-material/Close";
import SelectRF from "@acutech_lib/SelectRF";
import InputRF from "@acutech_lib/InputRF";
import Dms_test_type_echo_playground_seg from "./dms_test_type_echo_playground_seg";
import Dms_test_type_mammography_playground_seg from "./dms_test_type_mammography_playground_seg";
import Dms_test_components_culture_preview_segment from "../dms_test_components_culture_form/dms_test_components_culture_preview_segment";
import { toast } from "react-toastify";
import Dms_tabular_test_playground_seg from "./dms_tabular_test_playground_seg";
import Dms_numeric_txt_playground_sgm from "./dms_numeric_txt_playground_sgm";
import DOBDatePickerRF from "@acutech_lib/DOBDatePickerRF";
import Dms_mri_playground_sgm from "./dms_mri_playground_sgm";
import Dms_component_master_usg_playground_segment from "../dms_component_master_usg/dms_component_master_usg_playground_segment";
import Dms_component_master_ct_scan_playground_segment from "../dms_component_master_ct_scan/dms_component_master_ct_scan_playground_segment";
import Dms_component_master_text_playground_segment from "../dms_component_master_text/dms_component_master_text_playground_segment";
interface IProps {
  componentDetails: React.MutableRefObject<IComponentsDetailsref | undefined>;
  showPreviewCallback: (show: boolean) => void;
  isPlayGroundModelOpen: boolean;
  specialInstruction: ISpecialIns | undefined;
  header: string;
  tabIndex: number;
}
const Dms_test_type_common_playground_2_seg = ({
  ref,
  ...props
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  const initValues: ICommonPlayground = {
    ddl_gender_codes: "",
    txt_age_from: "",
    ddl_age_from_stream: "",
    txt_age_to: "",
    ddl_age_to_stream: "",
    dt_date_of_birth: null,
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
  const [showPreview, setShowPreviw] = React.useState<boolean>(false);
  const [closePreview, setClosePreview] = React.useState<boolean>(false);
  React.useEffect(() => {
    if (closePreview === true) {
      props.showPreviewCallback(false);
    }
    if (props.isPlayGroundModelOpen === true) {
      setClosePreview(false);
    }
  }, [props.showPreviewCallback, closePreview]);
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
  React.useEffect(() => {
    const ageFromStream = watch("ddl_age_from_stream");
    const ageToStream = watch("ddl_age_to_stream");
    if (
      (ageFromStream === "" || ageFromStream === null) &&
      columns?.ddl_age_from_stream?.column_default_value
    ) {
      setValue(
        "ddl_age_from_stream",
        columns?.ddl_age_from_stream?.column_default_value
      );
    }
    if (
      (ageToStream === "" || ageToStream === null) &&
      columns?.ddl_age_to_stream?.column_default_value
    ) {
      setValue(
        "ddl_age_to_stream",
        columns?.ddl_age_to_stream?.column_default_value
      );
    }
  }, [
    columns?.ddl_age_from_stream?.column_default_value,
    // props?.test_component_id,
    columns?.ddl_age_to_stream?.column_default_value,
  ]);
  const [isPLoading, setIsPLoading] = React.useState<boolean>(false);
  const [filterGender, setFilterGender] = React.useState<ICommonPlayground>();
  const [headerData, setHeaderData] = React.useState<IcomponentsDetails>();
  const [componentData, setComponentData] = React.useState<
    IComponentsDetails | undefined
  >();
  const [showCommonPreview, setShowCommonPreview] = React.useState<boolean>(
    false
  );
  const [displayName, setDisplayName] = React.useState("");
  const [vComponentDetails, setVComponentDetails] = React.useState(false);
  const [isPending, startTransition] = React.useTransition();
  const handleOnPreview = () => {
    startTransition(async function() {
      setIsPLoading(true);
      let params;
      setShowCommonPreview(!showCommonPreview);
      let data = await props?.componentDetails?.current?.getData(false);
      setDisplayName(data?.param?.txt_test_component_display_name as string);
      // let headerData = await props?.componentDetails?.current?.getData(true);
      setHeaderData(data?.param as IcomponentsDetails);
      console.log("headerData", data);
      if (!data?.isValidated) {
        setVComponentDetails(true);
      }

      await handleSubmit(
        (param: ICommonPlayground) => {
          params = {
            ddl_gender_codes: param.ddl_gender_codes,
            txt_age_from: param.txt_age_from,
            ddl_age_from_stream: param.ddl_age_from_stream,
            txt_age_to: param.txt_age_to,
            ddl_age_to_stream: param.ddl_age_to_stream,
            dt_date_of_birth: param?.dt_date_of_birth,
          };
        },
        (param: FieldErrors<ICommonPlayground>) => {
          const fieldError = (Object.keys(
            param
          )[0] as unknown) as ICommonPlayground;
          const eProperty = (fieldError as unknown) as keyof FieldErrors<
            ICommonPlayground
          >;
          toast.error(param[eProperty]?.message);
        }
      )();
      setFilterGender(params);
      setShowPreviw(true);
      setComponentData(data);
      setIsPLoading(false);
    });
  };
  const hhh = watch("dt_date_of_birth");
  console.log("hhh", hhh);
  const echoRef = React.useRef(null);
  const memoRef = React.useRef(null);
  const groupListRef = React.useRef(null);
  const groupTypeRef = React.useRef(null);
  const cultureRef = React.useRef(null);
  const tabularRef = React.useRef(null);
  const numRef = React.useRef(null);
  const numClubRef = React.useRef(null);
  const numGroupRef = React.useRef(null);
  return (
    <FormProvider {...formMethods}>
      <LayoutSet1
        title={`${
          props.header == "ECHO"
            ? "Echo"
            : props.header == "MAMMOGRAM"
            ? "MAMMOGRAM"
            : props.header === "TABULAR"
            ? "Tabular"
            : props.header === "MULTIPLE_GROUP_TYPE"
            ? "Multiple Group Type"
            : props.header === "GROUP_TYPE"
            ? "Group Type"
            : props.header === "CULTURE_TEST"
            ? "Culture Test"
            : props.header === "NUMERIC_TEXT"
            ? "Numeric Text"
            : props.header === "NUMERIC"
            ? "Numeric"
            : props.header === "NUMERIC_CLUB"
            ? "Numeric Club"
            : props.header === "NUMERIC_GROUP"
            ? "Numeric Group"
            : props.header
        } ${segmentColValues?.tab_details_playground?.tab_display_name_1}`}
        //   sx={{ margin: isModelOpen ? 0 : "", width: "100%" }}
        isLoading={isFormLoading}
        toolbar={
          columns?.btn_full_screen?.column_visibility && (
            <IconButton size="sm" onClick={() => setClosePreview(true)}>
              <CloseIcon />
            </IconButton>
          )
        }
      >
        <Grid container sx={containerSpacing2CSS}>
          {columns?.ddl_gender_codes?.column_visibility && (
            <Grid xs={12} sm={12} md={5.5}>
              <SelectRF
                autoFocus
                name={"ddl_gender_codes"}
                label={columns?.ddl_gender_codes?.column_display_name_1}
                variant="outlined"
                alignSelf="center"
                placeholder={
                  columns?.ddl_gender_codes?.column_place_holder ?? ""
                }
                title={columns?.ddl_gender_codes?.column_tool_tip ?? ""}
              >
                {!isGenderLoading && genderList?.data
                  ? genderList?.data.map((data: IGenderListType) => (
                      <Option key={data.quick_code_value_id} value={data?.code}>
                        {data?.value}
                      </Option>
                    ))
                  : null}
              </SelectRF>
            </Grid>
          )}

          <Grid xs={12} sm={12} md={4}>
            <DOBDatePickerRF
              name="dt_date_of_birth"
              formControlSx={{ width: "100%" }}
              label={"Date of birth"}
              rules={{
                required: "DOB is required",
              }}
            ></DOBDatePickerRF>
          </Grid>

          {/* {columns?.txt_age_from?.column_visibility && (
              <Grid xs={12} sm={4.75} md={3}>
                <InputRF
                  name={"txt_age_from"}
                  label={columns?.txt_age_from?.column_display_name_1}
                  placeholder={columns?.txt_age_from?.column_place_holder ?? ""}
                  title={columns?.txt_age_to?.column_tool_tip ?? ""}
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
              <Grid xs={12} sm={4.75} md={3}>
                <InputRF
                  name={"txt_age_to"}
                  label={columns?.txt_age_to?.column_display_name_1}
                  placeholder={columns?.txt_age_to?.column_place_holder ?? ""}
                  title={columns?.txt_age_to?.column_tool_tip ?? ""}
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
            )} */}

          <Grid
            xs={12}
            sm={2.5}
            md={2.5}
            sx={{ display: "flex", justifyContent: "flex-end" }}
          >
            {/* <Box marginTop={2} gap={1}> */}
            <Stack
              sx={{
                flexDirection: "row",
                justifyContent: "space-between",
                columnGap: 1,
                marginTop: 2,
              }}
            >
              <IconButton
                variant="soft"
                color="danger"
                onClick={() => {
                  reset({ ...initValues });
                  setShowPreviw(false);
                }}
              >
                <ClearAllIcon></ClearAllIcon>
              </IconButton>

              {columns?.btn_preview?.column_visibility && (
                <Button
                  onClick={() => {
                    handleOnPreview();
                  }}
                  loading={isPending}
                  loadingIndicator={
                    <Typography level="title-sm" color="primary">
                      {"Previewing"}
                    </Typography>
                  }
                >
                  {columns?.btn_preview?.column_display_name_1}
                </Button>
              )}
              {/* </Box> */}
            </Stack>
          </Grid>
          <Grid xs={12} sm={12} md={12} mt={1} mb={2}>
            <Divider orientation="horizontal" />
          </Grid>
          {showPreview && props.header === "ECHO" && (
            <Grid xs={12}>
              <Dms_test_type_echo_playground_seg
                ref={echoRef}
                specialInstruction={props.specialInstruction}
                filterGender={filterGender}
                tabIndex={props.tabIndex}
              />
            </Grid>
          )}
          {showPreview && props.header === "MAMMOGRAM" && (
            <Grid xs={12}>
              <Dms_test_type_mammography_playground_seg
                ref={memoRef}
                tabIndex={props?.tabIndex}
                specialInstruction={props.specialInstruction}
                filterGender={filterGender}
                headerData={headerData}
                columns={columns}
                isPending={isPending}
              />
            </Grid>
          )}
          {showPreview &&
            vComponentDetails &&
            props?.header === "MULTIPLE_GROUP_TYPE" && (
              <Grid xs={12}>
                <Dms_componet_master_group_list_type_playground_segment
                  isPending={isPending}
                  ref={groupListRef}
                  filterGender={filterGender}
                  componentData={componentData}
                  tabIndex={props?.tabIndex}
                  showCommonPreview={showCommonPreview}
                />
              </Grid>
            )}
          {showPreview && vComponentDetails && props?.header === "GROUP_TYPE" && (
            <Grid xs={12}>
              <Dms_components_master_group_type_playground_segment
                ref={groupTypeRef}
                isPending={isPending}
                tabIndex={props?.tabIndex}
                filterGender={filterGender}
                showCommonPreview={showCommonPreview}
                componentData={componentData}
              />
            </Grid>
          )}
          {showPreview &&
            vComponentDetails &&
            props?.header === "CULTURE_TEST" && (
              <Dms_test_components_culture_preview_segment
                ref={cultureRef}
                filterGender={filterGender}
                tabIndex={props?.tabIndex}
                specialInstruction={props.specialInstruction}
                isPending={isPending}
              />
            )}
          {showPreview && props.header === "TABULAR" && (
            <Grid xs={12}>
              <Dms_tabular_test_playground_seg
                ref={tabularRef}
                tabIndex={props.tabIndex}
                filterGender={filterGender}
                headerData={headerData}
                columns={columns}
                isPending={isPending}
              />
            </Grid>
          )}
          {showPreview && vComponentDetails && props.header === "NUMERIC_TEXT" && (
            <Grid xs={12} sm={12} md={12}>
              <Dms_numeric_txt_playground_sgm
                tabIndex={props.tabIndex}
                filterGender={filterGender}
                headerData={headerData}
                columns={columns}
                isPending={isPending}
              ></Dms_numeric_txt_playground_sgm>
            </Grid>
          )}
          {showPreview && vComponentDetails && props.header === "NUMERIC" && (
            <Grid xs={12} sm={12} md={12}>
              <Dms_numeric_details_playground_segment
                ref={numRef}
                filterGender={filterGender}
                componentData={componentData}
                isPending={isPending}
              ></Dms_numeric_details_playground_segment>
            </Grid>
          )}
          {showPreview && vComponentDetails && props.header === "NUMERIC_CLUB" && (
            <Grid xs={12} sm={12} md={12}>
              <Dms_component_master_numeric_club_preview_segment
                ref={numClubRef}
                filterGender={filterGender}
                componentData={componentData}
                isPending={isPending}
              />
            </Grid>
          )}
          {showPreview &&
            vComponentDetails &&
            props.header === "NUMERIC_GROUP" && (
              <Grid xs={12} sm={12} md={12}>
                <Dms_component_master_numeric_group_preview_segment
                  ref={numGroupRef}
                  filterGender={filterGender}
                  componentData={componentData}
                  isPending={isPending}
                />
              </Grid>
            )}
          {showPreview && vComponentDetails && props.header === "X_RAY" && (
            <Grid xs={12} sm={12} md={12}>
              <Dms_xray_playground_sgm
                showCommonPreview={showCommonPreview}
                filterGender={filterGender}
                isPending={isPending}
              ></Dms_xray_playground_sgm>
            </Grid>
          )}
          {showPreview && vComponentDetails && props.header === "MRI" && (
            <Grid xs={12} sm={12} md={12}>
              <Dms_mri_playground_sgm
                showCommonPreview={showCommonPreview}
                filterGender={filterGender}
                isPending={isPending}
              ></Dms_mri_playground_sgm>
            </Grid>
          )}

          {showPreview && vComponentDetails && props.header === "USG" && (
            <Grid xs={12} sm={12} md={12}>
              <Dms_component_master_usg_playground_segment
                showCommonPreview={showCommonPreview}
                filterGender={filterGender}
                isPending={isPending}
              />
            </Grid>
          )}
          {showPreview && vComponentDetails && props.header === "CT_SCAN" && (
            <Grid xs={12} sm={12} md={12}>
              <Dms_component_master_ct_scan_playground_segment
                showCommonPreview={showCommonPreview}
                filterGender={filterGender}
                isPending={isPending}
              />
            </Grid>
          )}
          {showPreview && vComponentDetails && props.header === "TEXT" && (
            <Grid xs={12} sm={12} md={12}>
              <Dms_component_master_text_playground_segment
                showCommonPreview={showCommonPreview}
                filterGender={filterGender}
                isPending={isPending}
              />
            </Grid>
          )}
        </Grid>
      </LayoutSet1>
    </FormProvider>
  );
};

export default React.memo(Dms_test_type_common_playground_2_seg);
Dms_test_type_common_playground_2_seg.displayName =
  "Dms_test_type_common_playground_2_seg";
