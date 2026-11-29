"use client";
import * as React from "react";
import {
  Option,
  Grid,
  Stack,
  IconButton,
  Modal,
  ModalDialog,
  Tooltip,
} from "@mui/joy";
import InputRF from "@acutech_lib/InputRF";
import AddIcon from "@mui/icons-material/Add";
import * as allVs from "@acutech_utils/validationSchema";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import SelectRF from "@acutech_lib/SelectRF";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import SwitchRF from "@acutech_lib/SwitchRF";
import TextAreaRF from "@acutech_lib/TextAreaRF";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { QueryObserverResult, useQuery } from "@tanstack/react-query";
import { toast } from "sonner";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import {
  GetDiseaseDetailEP,
  InsertUpdateDiseaseEP,
} from "@acutech_WEP_MASTER/HCS/hcs_diseasesWEB/hcs_diseaseWEB";
import Hcs_disease_group_list_segment from "../hcs_disease_group_list/hcs_disease_group_list_segment";
import { IDiseaseDefault, IProps } from "./Ihcs_disease_form_section";
import Hcs_disease_form_group_segment from "../hcs_disease_group_form/hcs_disease_form_group_segment";
import { IDiseaseGroupData } from "../hcs_disease_group_form/Ihcs_disease_form_group_section";
import { GetDiseaseGroupsEP } from "@acutech_WEP_GLOBAL/HCS/hcs_disease_groupsWEB/hcs_disease_groupsWEB";
import {
  containerSpacing2CSS,
  inputEndDecorator2CSS,
} from "@acutech_appearance/customStyle";
import CoronavirusIcon from "@mui/icons-material/Coronavirus";
import {
  IDiseaseGroupListData,
  IGroupDiseaseDefault,
} from "../hcs_disease_group_list/Ihcs_disease_group_list_section";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";

type AdditionalFieldType =
  | "DISEASEGROUP"
  | "DISEASENAME"
  | "DISEASECODE"
  | "DISEASEDISPLAYNAME"
  | "SEVERITY"
  | "DISCRTIPTION"
  | "SEQNO";

const initValues: IDiseaseDefault = {
  disease_id: 0,
  ddl_disease_group: "",
  txt_disease_name: "",
  txt_disease_code: "",
  txt_disease_display_name: "",
  txt_seq_no: "",
  txt_icd10_code: "",
  txt_discription: "",
  ddl_severity: "",
  swt_status: false,
  swt_prescriptions: false,
};

interface IRefetchDiseaseGroupRef {
  getData: () => Promise<QueryObserverResult<IGroupDiseaseDefault, Error>>;
  getDiseaseGroupId: () => {
    disease_group_id: string | undefined;
  };
}
export interface IRefetchDiseaseGroupListRef {
  getData: () => Promise<QueryObserverResult<IDiseaseGroupListData, Error>>;
}
const HCS_disease_form_segment = ({
  ref,
  ...props
}: IProps & {
  ref?: React.RefObject<unknown>;
}) => {
  const tab_disease = props?.tab_disease;
  const columns = props?.tab_disease?.columns;
  console.log("pp", props.tab_disease_group_list);
  const refetchDiseaseGroupRef = React.useRef<IRefetchDiseaseGroupRef>(null);
  const refetchDiseaseGroupListRef = React.useRef<IRefetchDiseaseGroupListRef>(
    null
  );
  const [open, setOpen] = React.useState<boolean>(false);
  const [segmentProperties, setSegmentProperty] = React.useState({
    isDisable: false,
    isLoading: false,
    isSaving: false,
    isRebind: false,
  });

  const [groupData, setGroupData] = React.useState<
    IDiseaseGroupData | undefined
  >();
  const { SessionUser, isAuthLoading } = useCheckAuthentication();
  console.log("gp", groupData);

  const [diseasedata, setDiseaseData] = React.useState();
  console.log("p", diseasedata);

  const formMethods = useForm<IDiseaseDefault>({
    defaultValues: initValues,
  });
  const {
    getValues,
    reset,
    handleSubmit,
    getFieldState,
    watch,
    register,
    setValue,
    formState: { isValid: fromIsValid },
  } = formMethods;

  const enteredDieaseId = watch("disease_id");
  console.log("watch", enteredDieaseId);
  const handleOnNew = () => {
    reset({ ...initValues });
  };

  const fieldValidations = React.useCallback(
    (Flag: AdditionalFieldType) => {
      const defaultReturn = undefined;
      switch (Flag) {
        case "DISEASEGROUP": {
          return columns?.ddl_disease_group?.column_visibility
            ? {
                ...allVs[
                  columns?.ddl_disease_group
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_disease_group?.column_display_name_1,
                  columns?.ddl_disease_group?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "DISEASENAME": {
          return columns?.txt_disease_name?.column_visibility
            ? {
                ...allVs[
                  columns?.txt_disease_name
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_disease_name?.column_display_name_1,
                  columns?.txt_disease_name?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "DISEASECODE": {
          return columns?.txt_disease_code?.column_visibility
            ? {
                ...allVs[
                  columns?.txt_disease_code
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_disease_code?.column_display_name_1,
                  columns?.txt_disease_code?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "DISEASEDISPLAYNAME": {
          return columns?.txt_disease_display_name?.column_visibility
            ? {
                ...allVs[
                  columns?.txt_disease_display_name
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_disease_display_name?.column_display_name_1,
                  columns?.txt_disease_display_name?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "SEVERITY": {
          return columns?.ddl_severity?.column_visibility
            ? {
                ...allVs[
                  columns?.ddl_severity
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_severity?.column_display_name_1,
                  columns?.ddl_severity?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "DISCRTIPTION": {
          return columns?.txt_discription?.column_visibility
            ? {
                ...allVs[
                  columns?.txt_discription
                    .column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_discription?.column_display_name_1,
                  columns?.txt_discription?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "SEQNO": {
          return columns?.txt_seq_no?.column_visibility
            ? {
                ...allVs[
                  columns?.txt_seq_no
                    .column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_seq_no?.column_display_name_1,
                  columns?.txt_seq_no?.column_not_null
                ),
              }
            : defaultReturn;
        }
      }
    },
    [columns]
  );

  const saveUpdateDiseaseGroup = async (
    disease_id: string | number | null,
    ddl_disease_group: string | undefined,
    txt_disease_name: string | undefined,
    txt_disease_code: string | undefined,
    txt_icd10_code: string | undefined,
    txt_disease_display_name: string | undefined,
    txt_seq_no: string | undefined,
    txt_discription: string | undefined,
    ddl_severity: string | undefined,
    swt_status: boolean | undefined,
    swt_prescriptions: boolean | undefined
  ) => {
    console.log("diseaseId..", getValues("disease_id"));
    let jsonObj = {
      json_disease: JSON.stringify([
        {
          disease_id: disease_id,
          disease_group_id: ddl_disease_group,
          disease_name: txt_disease_name,
          disease_code: txt_disease_code,
          txt_icd10_code: txt_icd10_code,
          disease_label: txt_disease_display_name,
          sequence_number: txt_seq_no,
          disease_description: txt_discription,
          severity: ddl_severity,
          status: swt_status,
          showInPrescription: swt_prescriptions,
        },
      ]),
      disease_id: disease_id,
      status: true,
      user_id: 0,
      session_id: "",
      language_id: 0,
      location_id: 0,
      installation_id: 0,
      org_id: 0,
      json_filter: "",
    };

    try {
      const res = await InsertUpdateDiseaseEP(jsonObj);
      console.log("response", jsonObj);

      toast[res.action as "success"](res?.title);
      if (res.data[0].disease_id) {
        if (disease_id === res.data[0]?.disease_id) {
          await refetchDiseaseDetails();
        } else {
          setValue("disease_id", res.data[0]?.disease_id);
        }
      }
    } catch (error) {
      toast.error("Something went wrong ");
    }
  };

  const handleOnSave = async () => {
    await handleSubmit(
      async (isValidOk: IDiseaseDefault) => {
        console.log("isValidOk2", isValidOk);
        await saveUpdateDiseaseGroup(
          isValidOk.disease_id,
          isValidOk.ddl_disease_group,
          isValidOk.txt_disease_name,
          isValidOk.txt_disease_code,
          isValidOk.txt_icd10_code,
          isValidOk.txt_disease_display_name,
          isValidOk.txt_seq_no,
          isValidOk.txt_discription,
          isValidOk.ddl_severity,
          isValidOk.swt_status,
          isValidOk.swt_prescriptions
        );
      },

      (isError: FieldErrors<IDiseaseDefault>) => {
        const fieldError = (Object.keys(
          isError
        )[0] as unknown) as IDiseaseDefault;
        const eProperty = (fieldError as unknown) as keyof FieldErrors<
          IDiseaseDefault
        >;
        toast.error(isError[eProperty]?.message);
      }
    )();
  };

  const { data, isLoading, isFetching, isError } = useQuery({
    queryKey: ["SeverityKey"],
    queryFn: async () => {
      return await GetQuickCodesEP(
        "severity",
        true,
        SessionUser?.org_id,
        SessionUser?.installation_id
      );
    },
  });
  console.log("severity", data?.data);
  const { data: diseaseGroup } = useQuery({
    queryKey: ["DiseaseGroupKey"],
    queryFn: async () => {
      return await GetDiseaseGroupsEP(
        "diseaseGroup",
        true,
        SessionUser?.org_id,
        SessionUser?.installation_id
      );
    },
  });
  console.log("datasev1", diseaseGroup?.data);
  const getDiseaseId = getValues("disease_id");
  const { data: GetDiseaseDetail, refetch: refetchDiseaseDetails } = useQuery({
    queryKey: [getDiseaseId],
    enabled: Number(getDiseaseId) > 0,
    queryFn: async () => {
      return await GetDiseaseDetailEP(getDiseaseId, true);
    },
  });
  React.useImperativeHandle(
    ref,
    () => ({
      async submitData() {
        return await handleOnSave();
      },
      clearAll() {
        return handleOnNew();
      },
    }),
    []
  );

  React.useEffect(() => {
    const myEffectFun2 = async () => {
      if (Number(props?.disease_id) > 0) {
        setValue("disease_id", props?.disease_id);
        refetchDiseaseDetails();
      }
    };
    myEffectFun2();
  }, [props?.disease_id]);

  React.useEffect(() => {
    if (GetDiseaseDetail && GetDiseaseDetail.data) {
      console.log("getDiseaseDetail", GetDiseaseDetail);

      reset({
        disease_id: GetDiseaseDetail?.data?.disease_id,
        ddl_disease_group: GetDiseaseDetail?.data?.disease_group_id,
        txt_disease_name: GetDiseaseDetail?.data?.disease_name,
        txt_disease_code: GetDiseaseDetail?.data?.disease_code,
        txt_icd10_code: GetDiseaseDetail?.data?.txt_icd10_code,
        txt_disease_display_name: GetDiseaseDetail?.data?.disease_label,
        txt_seq_no: GetDiseaseDetail?.data?.sequence_number,
        txt_discription: GetDiseaseDetail?.data?.disease_description,
        ddl_severity: GetDiseaseDetail?.data?.severity,
        swt_status: GetDiseaseDetail?.data?.status,
        swt_prescriptions: GetDiseaseDetail?.data?.showInPrescription,
      });
    }
  }, [GetDiseaseDetail]);

  const onEditGroup = React.useCallback(
    (data: IDiseaseGroupData | undefined) => {
      setGroupData(data);
      console.log("fn", data);
    },
    []
  );
  const handleOnClose = async () => {
    setOpen(false);
    setGroupData(undefined);
    refetchDiseaseGroupRef?.current?.getData();
    const id = await refetchDiseaseGroupRef?.current?.getDiseaseGroupId();
    console.log("getDiseaseGroupId", id);

    reset({
      ddl_disease_group: id?.disease_group_id,
    });
  };

  // throw new CustomPageLoadError("SAN", "Oh no! Something went wrong.")
  return (
    <FormProvider {...formMethods}>
      <LayoutSet1
        widgetIcon={
          <CoronavirusIcon sx={{ color: "#007475" }}></CoronavirusIcon>
        }
        title={tab_disease?.tab_display_name_1}
        subtitle={tab_disease?.tab_display_name_2}
      >
        <Grid container sx={containerSpacing2CSS}>
          {columns?.ddl_disease_group?.column_visibility && (
            <Grid md={3} xs={12} sm={3}>
              <SelectRF
                label={columns?.ddl_disease_group?.column_display_name_1}
                // rules={fieldValidations('DISEASEGROUP')}
                size="sm"
                name="ddl_disease_group"
                required
                endDecorator={
                  <IconButton size="sm" sx={inputEndDecorator2CSS}>
                    <Tooltip title="add" variant="soft">
                      <AddIcon onClick={() => setOpen(true)} fontSize="small" />
                    </Tooltip>
                  </IconButton>
                }
              >
                {diseaseGroup?.data?.map(
                  (data: {
                    disease_group_id: number;
                    disease_group_name: string;
                  }) => (
                    <Option
                      key={data.disease_group_id}
                      value={data.disease_group_id}
                    >
                      {data.disease_group_name}
                    </Option>
                  )
                )}
              </SelectRF>
            </Grid>
          )}
          {columns?.txt_disease_name?.column_visibility && (
            <Grid
              sm={3}
              md={3}
              xs={12}
              sx={{ order: columns?.txt_disease_name?.column_sequence_no }}
            >
              <InputRF
                label={columns?.txt_disease_name?.column_display_name_1}
                rules={fieldValidations("DISEASENAME")}
                required
                name="txt_disease_name"
                title={columns?.txt_disease_name?.column_tool_tip ?? ""}
              ></InputRF>
            </Grid>
          )}
          {columns?.txt_disease_code?.column_visibility && (
            <Grid md={3} xs={12} sm={3}>
              <InputRF
                label={columns?.txt_disease_code?.column_display_name_1}
                title={columns?.txt_disease_code?.column_tool_tip ?? ""}
                name="txt_disease_code"
                rules={fieldValidations("DISEASECODE")}
              ></InputRF>
            </Grid>
          )}
          <Grid md={3} xs={12} sm={3}>
            <InputRF label="ICD10 Code" name="txt_icd10_code"></InputRF>
          </Grid>
          {columns?.txt_disease_display_name?.column_visibility && (
            <Grid md={4} xs={12} sm={4}>
              <InputRF
                label={columns?.txt_disease_display_name?.column_display_name_1}
                rules={fieldValidations("DISEASEDISPLAYNAME")}
                required
                name="txt_disease_display_name"
              ></InputRF>
            </Grid>
          )}
          {columns?.txt_seq_no?.column_visibility && (
            <Grid md={4} xs={12} sm={4}>
              <InputRF
                label={columns?.txt_seq_no.column_display_name_1}
                required
                name="txt_seq_no"
                rules={fieldValidations("SEQNO")}
              ></InputRF>
            </Grid>
          )}
          {columns?.ddl_severity?.column_visibility && (
            <Grid md={4} xs={12} sm={4} spacing={2}>
              <SelectRF
                label={columns?.ddl_severity?.column_display_name_1}
                name="ddl_severity"
                required
                type="string"
                rules={fieldValidations("SEVERITY")}
              >
                {data?.data.map((data: { value: string }) => (
                  <Option key={data.value} value={data.value}>
                    {data.value}
                  </Option>
                ))}
              </SelectRF>
            </Grid>
          )}
          {columns?.txt_discription?.column_visibility && (
            <Grid md={12} xs={12} sm={12}>
              <TextAreaRF
                label={columns?.txt_discription?.column_display_name_1}
                required
                name="txt_discription"
                rules={fieldValidations("DISCRTIPTION")}
              ></TextAreaRF>
            </Grid>
          )}
          {columns?.swt_status?.column_visibility && (
            <Grid
              sm={3}
              xs={12}
              md={3}
              sx={{ order: columns?.swt_status?.column_sequence_no }}
            >
              <Stack
                direction={"column"}
                sx={{
                  display: "flex",
                }}
              >
                <FormLabelAT>
                  {columns?.swt_status?.column_display_name_1}
                </FormLabelAT>
                <SwitchRF
                  sx={{ display: "flex", alignSelf: "start" }}
                  size="sm"
                  name="swt_status"
                  startDecorator={columns?.swt_status?.column_display_name_3}
                  endDecorator={columns?.swt_status?.column_display_name_2}
                />
              </Stack>
            </Grid>
          )}
          {columns?.swt_prescriptions?.column_visibility && (
            <Grid sm={3} xs={12} md={3}>
              <Stack
                direction={"column"}
                sx={{
                  display: "flex",
                }}
              >
                <FormLabelAT>
                  {columns?.swt_prescriptions?.column_display_name_1}
                </FormLabelAT>
                <SwitchRF
                  sx={{ display: "flex", alignSelf: "start" }}
                  size="sm"
                  name="swt_prescriptions"
                  startDecorator={
                    columns?.swt_prescriptions?.column_display_name_3
                  }
                  endDecorator={
                    columns?.swt_prescriptions?.column_display_name_2
                  }
                />
              </Stack>
            </Grid>
          )}
        </Grid>
      </LayoutSet1>
      <Modal open={open} onClose={handleOnClose}>
        <ModalDialog
          sx={{
            padding: "0",
            margin: "0",
            paddingTop: "0px",
            marginTop: "0px",
            width: "80%",
          }}
        >
          <Grid>
            <Hcs_disease_form_group_segment
              refetchDiseaseGroupListRef={refetchDiseaseGroupListRef}
              ref={refetchDiseaseGroupRef}
              data={groupData}
              tab_disease_group={props?.tab_disease_group_form}
            ></Hcs_disease_form_group_segment>
          </Grid>
          <Grid sx={{ overflow: "auto" }}>
            <Hcs_disease_group_list_segment
              ref={refetchDiseaseGroupListRef}
              onEdit={onEditGroup}
              tab_disease_group_list={props?.tab_disease_group_list}
              tab_disease_group={undefined}
            ></Hcs_disease_group_list_segment>
          </Grid>
        </ModalDialog>
      </Modal>
    </FormProvider>
  );
};

export default React.memo(HCS_disease_form_segment);
HCS_disease_form_segment.displayName = "HCS_disease_form_segment";
