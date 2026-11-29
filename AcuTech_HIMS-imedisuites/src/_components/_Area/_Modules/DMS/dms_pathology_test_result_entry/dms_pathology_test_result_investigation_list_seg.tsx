"use client";
import * as React from "react";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import {
  Button,
  CircularProgress,
  Grid,
  IconButton,
  Option,
  Sheet,
  Stack,
  Tooltip,
  Typography,
} from "@mui/joy";
import {
  IInvestigationFilter,
  IInvetigationFilterTabDetails,
  IPathoInvestiListTabDetails,
  ITabularData,
} from "./Idms_pathology_test_result_entry_sec";
import InputRF from "@acutech_lib/InputRF";
import SelectRF from "@acutech_lib/SelectRF";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import {
  containerSpacing2CSS,
  inputStartDecorator1CSS,
} from "@acutech_appearance/customStyle";
import { FormProvider, useForm } from "react-hook-form";
import Dms_pathology_test_result_investigation_tabs_seg from "./dms_pathology_test_result_investigation_tabs_seg";
import { IField } from "./dms_pathology_tabular_table_content_seg";
import { useAppDispatch, useAppSelector } from "@my_redux/hooks";
import {
  selectPageHeaderRd,
  setPageHeaderRx,
} from "@my_redux/features/HeaderRx/headerSlice";
import ArrowBackIosIcon from "@mui/icons-material/ArrowBackIos";
import {
  GetIPDTestItemDetailsEP,
  GetOPDTestItemDetailsEP,
} from "@acutech_WEP_FORMS/DMS/dms_patient_test_resultWEB/dms_patient_test_resultWEB";
import { useQuery } from "@tanstack/react-query";
import { IPatientAdmissionBillingDetails } from "@acutech_WEP_GLOBAL/FDS/fds_patient_detailsWEB/Ifds_patient_detailsWEB";
import { IPatientRegDetailsTem1 } from "@acutech_modules/FDS/fds_templates/Ifds_patient_registration_details_segment";
import debounce from "lodash/debounce";
import { usePathologySection } from "./dms_pathology_store_seg";
import { IGetProfileValuesEP } from "@acutech_WEP_GLOBAL/SYM/sym_profilesWEB/Isym_profilesWEB";
import CheckboxRF from "@acutech_lib/CheckboxRF";
export interface IData {
  tabular: IField[];
}
export type IInvestigationDataRef = {
  getData(): {
    tabular_data: ITabularData[];
    tabular_line: IField[];
  };
};
interface IProps {
  saveTab: string;
  tab_investigation_list: IPathoInvestiListTabDetails;
  tab_investigation_filter_tabs?: IInvetigationFilterTabDetails;
  profileValue: IGetProfileValuesEP | undefined;

  header_ref_no: string;
  handleClickInCollpe: () => void;

  edit: boolean;
  // LoadingAp: (isLoading: boolean) => void;
  // isLoading: boolean;

  isNavLoad: boolean;
  saveIds: {
    action: string;
    billing_line_id: number;
    display: string;
    patient_test_result_id: number;
    test_type: string;
  }[];
  billingNo: {
    billing_num: string | number | null;
    bill_type: string | null;
    billing_header_no: string | number | null;
    billing_date: string | null;
    patient_test_result_id: string | number | null;
  };
  patientDetail?:
    | (IPatientAdmissionBillingDetails & IPatientRegDetailsTem1)
    | null;
  pathologist1Watch: string;
  pathologistCallback: (
    tested_by: string,
    tested_by_2: string,
    tested_by_3: string,
    new_old: boolean,
  ) => void;
  handleOnCheckSave: (check: boolean) => void;
}
const initValues: IInvestigationFilter = {
  txt_filter_key: "",
  ddl_category: "All Category",
  ddl_group_by: "APPROVAL_STATUS",
  swt_print_Template: false,
};
const Dms_pathology_test_result_investigation_list_seg = ({
  ref,
  ...props
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  console.time("list--");
  const PathologySectionStore = usePathologySection();
  const storeLoaderLoading = React.useMemo(
    () => PathologySectionStore.getLoaderLoading(),
    [PathologySectionStore.getLoaderLoading],
  );

  const InvestigationDataRef = React.useRef<IInvestigationDataRef>(null);
  const dispatch = useAppDispatch();
  const pageHeader = useAppSelector(selectPageHeaderRd);
  const formMethods = useForm<IInvestigationFilter>({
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
    setFocus,
  } = formMethods;
  const grpByData = [
    { value: "APPROVAL_STATUS", label: "Approval Status" },
    { value: "Category", label: "Category" },
  ];
  const dptNameData = [
    { value: "All Category", label: "All Category" },
    { value: "Hemotology", label: "Hemotology" },
    { value: "Biochemistry", label: "Biochemistry" },
    { value: "Immunology", label: "Immunology" },
    { value: "Radiology", label: "Radiology" },
  ];

  const {
    isLoading: isSamplePathoDataIPDLoading,
    error: SamplePathoDataIPDerror,
    data: SamplePathoDataIPD,
    isFetching: isSamplePathoDataIPDFetching,
    isError: isSamplePathoDataIPDError,
    refetch: SamplePathoDataIPDref,
  } = useQuery({
    queryKey: [
      "pathology_SamplePatho_IPD_Data",
      props?.billingNo?.billing_header_no,
      props?.billingNo?.billing_num,
    ],

    refetchOnWindowFocus: false,
    enabled: props?.billingNo?.bill_type === "IPD",
    queryFn: async () => {
      return await GetIPDTestItemDetailsEP(
        "",
        Number(props?.billingNo?.billing_header_no) ?? 0,
        props?.billingNo?.billing_num?.toString() ?? "",
        props?.profileValue?.profile_defind_value ?? "",
        0,
        4,
        true,
        1,
        5,
      );
    },
  });

  const {
    isLoading: isSamplePathoDataOPDLoading,
    error: SamplePathoDataOPDerror,
    data: SamplePathoDataOPD,
    isFetching: isSamplePathoDataOPDFetching,
    isError: isSamplePathoDataOPDError,
    refetch: SamplePathoDataOPDref,
  } = useQuery({
    queryKey: [
      "pathology_SamplePatho_OPD_Data",
      props?.billingNo?.billing_header_no,
      props?.profileValue?.profile_defind_value,
    ],
    enabled: props?.billingNo?.bill_type === "OPD",
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetOPDTestItemDetailsEP(
        "",
        Number(props?.billingNo?.billing_header_no) ?? 0,

        props?.profileValue?.profile_defind_value ?? "Yes",
        0,
        4,
        true,
        1,
        5,
      );
    },
  });
  console.log(
    "SamplePathoDataIPD----1",
    SamplePathoDataIPD,
    SamplePathoDataOPD,
  );
  const [isLoading, setIsLoading] = React.useState(false);
  const LoadingAp = React.useCallback((isLoading: boolean) => {
    setIsLoading(isLoading);
  }, []);
  React.useEffect(() => {
    if (
      isSamplePathoDataOPDLoading === true ||
      isSamplePathoDataOPDFetching === true
    ) {
      LoadingAp(true);
    } else {
      LoadingAp(false);
    }
    if (
      isSamplePathoDataIPDLoading === true ||
      isSamplePathoDataIPDFetching === true
    ) {
      LoadingAp(true);
    } else {
      LoadingAp(false);
    }
  }, [
    LoadingAp,
    isSamplePathoDataOPDFetching,
    isSamplePathoDataIPDFetching,
    isSamplePathoDataIPDLoading,
    isSamplePathoDataOPDLoading,
  ]);
  const sampleData =
    props?.billingNo?.bill_type === "OPD"
      ? SamplePathoDataOPD?.data?.item_details
      : props?.billingNo?.bill_type === "IPD"
        ? SamplePathoDataIPD?.data?.item_details
        : [];

  React.useEffect(() => {
    const fData = sampleData?.filter(
      (x: { save_status_value: string }) => x?.save_status_value !== "SAVED",
    );
    if (fData && fData?.length > 0) {
      props?.handleOnCheckSave(true);
    }
  }, [sampleData, props?.handleOnCheckSave]);

  const GrouData = watch("ddl_group_by");
  const catData = watch("ddl_category");
  const FiltData = watch("txt_filter_key");
  const [GroupByData, setGroupByData] = React.useState("");
  const [cateFiltData, setcateFiltData] = React.useState("");
  const [FiltKeyData, setFiltKeyData] = React.useState("");
  React.useEffect(() => {
    React.startTransition(() => {
      if (GrouData) {
        setGroupByData(GrouData);
      }
      if (catData) {
        setcateFiltData(catData);
      }
      if (FiltData) {
        setFiltKeyData(FiltData);
      } else {
        setFiltKeyData("");
      }
    });
  }, [catData, FiltData, GrouData]);
  const filterCateWise = React.useMemo(() => {
    const uniqueDeptIds: string[] = ["All Category"];

    sampleData?.forEach((item: { test_category_name: string }) => {
      if (!uniqueDeptIds?.includes(item?.test_category_name)) {
        uniqueDeptIds?.push(item?.test_category_name);
      }
    });

    return uniqueDeptIds;
  }, [sampleData]);
  console.log("filterCateWise---", FiltData);
  React.useEffect(() => {
    if (props?.isNavLoad === true) {
      SamplePathoDataOPDref();
      SamplePathoDataIPDref();
    }
  }, [props?.isNavLoad]);
  React.useEffect(() => {
    const opdData = SamplePathoDataOPD?.data?.patient_result_details;
    const ipdData = SamplePathoDataIPD?.data?.patient_result_details;
    if (props?.billingNo?.bill_type === "OPD" && opdData) {
      props?.pathologistCallback(
        opdData?.tested_by,
        opdData?.tested_by2,
        opdData?.tested_by3,
        opdData?.new_old,
      );
    } else if (props?.billingNo?.bill_type === "OPD" && ipdData) {
      props?.pathologistCallback(
        ipdData?.tested_by,
        ipdData?.tested_by2,
        ipdData?.tested_by3,
        ipdData?.new_old,
      );
    }
  }, [
    props?.billingNo?.bill_type,
    SamplePathoDataOPD?.data?.patient_result_details,
    SamplePathoDataIPD?.data?.patient_result_details,
    props?.pathologistCallback,
  ]);

  const tab_investigation_list = props.tab_investigation_list;
  const columns = props.tab_investigation_list.columns;
  const [collpe, setCollpe] = React.useState(false);
  React.useImperativeHandle(
    ref,
    () => ({
      getData: async () => {
        const cInvestigationData =
          await InvestigationDataRef.current?.getData();

        return cInvestigationData;
      },
      approveData: async () => {
        return sampleData;
      },
      printTemp: async () => {
        const vValue = getValues();
        const aData = { printTemplate: vValue?.swt_print_Template };
        return aData;
      },
      refech: async () => {
        SamplePathoDataOPDref();
        SamplePathoDataIPDref();
      },
    }),
    [sampleData, SamplePathoDataOPDref, SamplePathoDataIPDref],
  );
  const handleOnClick = React.useCallback(async () => {
    dispatch(
      setPageHeaderRx({
        ...pageHeader,
        is_navigatior_open: !pageHeader.is_navigatior_open,
      }),
    );
  }, [pageHeader]);
  const totalLength = sampleData?.length;
  console.log("ispathoResultDetailsLoading--", isLoading);
  console.timeEnd("list--");
  const [resTabValue, setResTabValue] = React.useState<string>();
  const handleTabChange = React.useCallback((value: string) => {
    setResTabValue(value);
  }, []);
  console.log("resTabValue", resTabValue);

  return (
    <FormProvider {...formMethods}>
      <LayoutSet1
        title={tab_investigation_list.tab_display_name_1}
        isEmpty={props.billingNo.bill_type === ""}
        // isLoading={props?.showGrid}
        emptyMessage={<Typography>Please select the Bill No.</Typography>}
        toolbarSx={{ flexGrow: 1 }}
        toolbar={
          <Stack
            direction="row"
            sx={{
              width: "100%",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Grid container sx={containerSpacing2CSS} xs={12}>
              <Grid xs={12} sm={3} display={"flex"}>
                <Stack
                  sx={{
                    flexGrow: 1,
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  {" "}
                  {props.billingNo.bill_type !== "" && (
                    <Stack direction="row" alignItems="center" spacing={1}>
                      <Typography level="title-sm">{"Count"}</Typography>
                      <Typography level="title-sm">
                        {" "}
                        {totalLength ?? 0}{" "}
                      </Typography>
                    </Stack>
                  )}
                </Stack>
              </Grid>{" "}
              {props?.tab_investigation_filter_tabs?.columns
                ?.swt_print_with_heading?.column_visibility &&
                resTabValue === "APPROVED" && (
                  <Grid
                    xs={12}
                    sm={3}
                    sx={{
                      order:
                        props?.tab_investigation_filter_tabs?.columns
                          ?.swt_print_with_heading?.column_sequence_no + 1,
                    }}
                  >
                    <CheckboxRF
                      name="swt_print_with_heading"
                      label={
                        props?.tab_investigation_filter_tabs?.columns
                          ?.swt_print_with_heading?.column_display_name_1
                      }
                    ></CheckboxRF>
                  </Grid>
                )}
              {props?.tab_investigation_filter_tabs?.columns
                ?.swt_attached_digital_signature?.column_visibility &&
                resTabValue === "APPROVED" && (
                  <Grid
                    xs={12}
                    sm={3}
                    sx={{
                      order:
                        props?.tab_investigation_filter_tabs?.columns
                          ?.swt_attached_digital_signature?.column_sequence_no +
                        1,
                    }}
                  >
                    <CheckboxRF
                      name="swt_attached_digital_signature"
                      label={
                        props?.tab_investigation_filter_tabs?.columns
                          ?.swt_attached_digital_signature
                          ?.column_display_name_1
                      }
                    ></CheckboxRF>
                  </Grid>
                )}
              {resTabValue === "APPROVED" && (
                <Grid xs={12} sm={3}>
                  <Tooltip title={"Print Each Test In Separate Pages"} arrow>
                    <CheckboxRF
                      name="swt_print_Template"
                      label={"Template Print"}
                    ></CheckboxRF>
                  </Tooltip>
                </Grid>
              )}
            </Grid>
          </Stack>
        }
      >
        {isLoading ? (
          <Sheet
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Sheet
              sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                height: 80,
                width: 150,
              }}
            >
              <CircularProgress size="sm" />
            </Sheet>
          </Sheet>
        ) : (
          <Grid container sx={containerSpacing2CSS}>
            {columns?.txt_filter_key?.column_visibility && (
              <Grid
                xs={12}
                sm={6}
                sx={{ order: columns?.txt_filter_key?.column_sequence_no }}
              >
                <InputRF
                  name="txt_filter_key"
                  // label={columns?.txt_filter_key?.column_display_name_1}
                  placeholder={
                    columns?.txt_filter_key?.column_place_holder ?? ""
                  }
                  title={columns?.txt_filter_key?.column_tool_tip ?? ""}
                  startDecorator={
                    columns?.ddl_category?.column_visibility && (
                      <SelectRF
                        name="ddl_category"
                        placeholder={
                          columns?.ddl_category?.column_place_holder ?? ""
                        }
                        title={columns?.ddl_category?.column_tool_tip ?? ""}
                        sx={inputStartDecorator1CSS}
                      >
                        {filterCateWise?.map((item, index) => (
                          <Option key={item} value={item}>
                            {item}
                          </Option>
                        ))}
                      </SelectRF>
                    )
                  }
                ></InputRF>
              </Grid>
            )}
            {columns?.ddl_group_by?.column_visibility && (
              <Grid
                xs={12}
                sm={6}
                sx={{ order: columns?.ddl_group_by?.column_sequence_no }}
              >
                <SelectRF
                  name="ddl_group_by"
                  // label={columns?.ddl_group_by?.column_display_name_1}
                  placeholder={columns?.ddl_group_by?.column_place_holder ?? ""}
                  title={columns?.ddl_group_by?.column_tool_tip ?? ""}
                  startDecorator={
                    <Typography level="title-sm">
                      {columns?.ddl_group_by?.column_display_name_1}
                    </Typography>
                  }
                >
                  {grpByData?.map((item, index) => (
                    <Option key={item?.value} value={item.value}>
                      {item.label}
                    </Option>
                  ))}
                </SelectRF>
              </Grid>
            )}

            {props.tab_investigation_filter_tabs?.tab_visibility && (
              <Grid
                xs={12}
                sx={{
                  order: props.tab_investigation_filter_tabs.tab_sequence_no,
                }}
              >
                <Dms_pathology_test_result_investigation_tabs_seg
                  tab_investigation_filter_tabs={
                    props.tab_investigation_filter_tabs
                  }
                  saveTab={props.saveTab}
                  header_ref_no={props?.header_ref_no}
                  GroupByData={GroupByData}
                  cateFiltData={cateFiltData}
                  FiltKeyData={FiltKeyData}
                  SamplePathoData={sampleData}
                  ref={InvestigationDataRef}
                  saveIds={props?.saveIds}
                  edit={props?.edit}
                  LoadingAp={LoadingAp}
                  billingNo={props?.billingNo}
                  patientDetail={props?.patientDetail}
                  handleTabChange={handleTabChange}
                  pathologist1Watch={props?.pathologist1Watch}
                />
              </Grid>
            )}
          </Grid>
        )}
      </LayoutSet1>
    </FormProvider>
  );
};
export default React.memo(Dms_pathology_test_result_investigation_list_seg);
Dms_pathology_test_result_investigation_list_seg.displayName =
  "Dms_pathology_test_result_investigation_list_seg";
