"use client";
import {
  Box,
  Button,
  ButtonGroup,
  Grid,
  IconButton,
  ListItemDecorator,
  Menu,
  MenuItem,
  Stack,
  TabList,
  Tabs,
  Tooltip,
} from "@mui/joy";
import Tab, { tabClasses } from "@mui/joy/Tab";
import * as React from "react";
import SwitchRF from "@acutech_lib/SwitchRF";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import {
  containerSpacing2CSS,
  TabBackColor,
} from "@acutech_appearance/customStyle";
import PrintIcon from "@mui/icons-material/Print";
import { iconSize_15px } from "@acutech_appearance/iconSize";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { SxProps } from "@mui/joy/styles/types";
import Dms_radiology_mammogram_test_seg from "./dms_radiology_mammogram_test_seg";
import {
  IHeaderData,
  IInvetigationFilterTabDetails,
  IJsonData,
  IJsonMammogram,
  IMammogramTable,
  INavigatorItem,
} from "./Idms_radiology_test_result_entry_section";
import _, { groupBy } from "lodash";
import { IUSGData } from "../dms_radiology_test_result_entry_usg/IDms_radiology_test_result_entry_usg_segment";
import Dms_radiology_test_result_entry_usg_segment from "../dms_radiology_test_result_entry_usg/dms_radiology_test_result_entry_usg_segment";
import { ICTScanData } from "../dms_radiology_test_result_entry_ct_scan/IDms_radiology_test_result_entry_ct_scan_segment";
import {
  IEchoData,
  ITextData,
} from "../dms_radiology_test_result_entry_text/IDms_radiology_test_result_entry_text_segment";
import Dms_radiology_test_result_entry_ct_scan_segment from "../dms_radiology_test_result_entry_ct_scan/dms_radiology_test_result_entry_ct_scan_segment";
import Dms_radiology_test_result_entry_text_segment from "../dms_radiology_test_result_entry_text/dms_radiology_test_result_entry_text_segment";
import { IXrayData } from "../dms_radiology_test_result_entry_xray/IDms_radiology_test_result_entry_xray_segment";
import { IMRIData } from "../dms_radiology_test_result_entry_mri/IDms_radiology_test_result_entry_mri_segment";
import Dms_radiology_test_result_entry_mri_segment from "../dms_radiology_test_result_entry_mri/dms_radiology_test_result_entry_mri_segment";
import Dms_radiology_test_result_entry_xray_segment from "../dms_radiology_test_result_entry_xray/dms_radiology_test_result_entry_xray_segment";
import { v4 as uuidv4 } from "uuid";
import Dms_radiology_echo_test_seg from "./dms_radiology_echo_test_seg";
import { IEchoTest } from "./Idms_test_echo_seg";
import { useQuery } from "@tanstack/react-query";
import {
  GetRadiologySetupEP,
  GetRadiologyTestResultEP,
} from "@acutech_WEP_FORMS/DMS/dms_radiology_resultsWEB/dms_radiology_resultsWEB";
import { IPatientAdmissionBillingDetails } from "@acutech_WEP_GLOBAL/FDS/fds_patient_detailsWEB/Ifds_patient_detailsWEB";
import { IPatientRegDetailsTem1 } from "@acutech_modules/FDS/fds_templates/Ifds_patient_registration_details_segment";
import CheckboxRF from "@acutech_lib/CheckboxRF";
import { FormProvider, useForm } from "react-hook-form";

interface IActionRef {
  current: (() => void) | null;
}

interface IProps {
  handleTabChange: (value: string) => void;
  header_ref_id: string;
  patientDetail:
    | (IPatientAdmissionBillingDetails & IPatientRegDetailsTem1)
    | null
    | undefined;
  GroupByData?: string;
  cateFiltData?: string;
  FiltKeyData?: string;
  TotalCount: (totalLength: number) => Promise<number>;
  tab_investigation_filter_tabs?: IInvetigationFilterTabDetails;
  patientIds: {
    patient_id: number;
    encounter_id: number;
    temp_bill: string;
    billing_header_id: number;
    patient_test_result_id: number;
  };
  saveTab: string;
  billingNo: {
    billing_num: string | number | null;
    bill_type: string | null;
    billing_header_no: string | number | null;
    billing_date: string | null;
    patient_test_result_id: number;
  };
  SamplePathoDataOPD: IHeaderData[];
  edit: boolean;
}

export type IInvMammoDataRef = {
  getData(): {
    mammogram_data: IJsonMammogram[];
    mammogram_tabel: IMammogramTable[];
  };
};
interface IUSGRediologyRef {
  getData: () => IUSGData[];
}
interface ITextRef {
  getData: () => ITextData[];
}
interface IXrayRediologyRef {
  getData: () => IXrayData[];
}
interface IMRIRediologyRef {
  getData: () => IMRIData[];
}
interface IRadioTypeRef {
  getData: () => ICTScanData[];
}
interface IEchoRef {
  getData: () => IEchoTest[];
}
interface IData {
  chk_check_all_hold: boolean;
  chk_check_all_disapproved: boolean;
  chk_check_all_approved: boolean;
  chk_check_all_pending: boolean;
}
const Dms_radiology_test_result_investigation_tabs_seg = ({
  ref,
  ...props
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  const initValues: IData = {
    chk_check_all_hold: false,
    chk_check_all_disapproved: false,
    chk_check_all_approved: false,
    chk_check_all_pending: false,
  };
  const formMethods = useForm<IData>({
    mode: "onBlur",
    defaultValues: initValues,
  });
  const {
    getValues,
    reset,
    resetField,
    handleSubmit,
    watch,
    setValue,
    control,
    register,
    formState: { isValid: fromIsValid },
  } = formMethods;
  const columns = props?.tab_investigation_filter_tabs?.columns;
  const [Buttonopen, setButtonOpen] = React.useState(false);
  const [selectedIndex, setSelectedIndex] = React.useState(0);
  const actionRef = React.useRef<IActionRef["current"]>(null);
  const anchorRef = React.useRef<HTMLDivElement>(null);
  const tabListRef = React.useRef<HTMLDivElement>(null);
  const IInvMammoDataRef = React.useRef<IInvMammoDataRef>(null);
  const usgDataRef = React.useRef<IRadioTypeRef>(null);
  const ctScanDataRef = React.useRef<IRadioTypeRef>(null);
  const textDataRef = React.useRef<ITextRef>(null);
  const xrayDataRef = React.useRef<IXrayRediologyRef>(null);
  const mriDataRef = React.useRef<IRadioTypeRef>(null);
  const echoDataRef = React.useRef<IEchoRef>(null);
  React.useImperativeHandle(
    ref,
    () => ({
      getData: async () => {
        const MammoJsonData = await IInvMammoDataRef.current?.getData();
        const USGList = await usgDataRef?.current?.getData();
        const ctScanData = await ctScanDataRef?.current?.getData();
        const textData = await textDataRef?.current?.getData();
        const xRayData = await xrayDataRef?.current?.getData();
        const mriData = await mriDataRef?.current?.getData();
        const echoData = await echoDataRef?.current?.getData();
        return {
          MammoJsonData,
          USGList,
          ctScanData,
          textData,
          xRayData,
          mriData,
          echoData,
        };
      },
    }),
    [],
  );
  interface IOptions {
    icon: React.ReactNode;
    action: null;
    label: string;
    code: string;
    tooltip: string;
  }
  const options: IOptions[] = [
    {
      icon: <PrintIcon></PrintIcon>,
      action: null,
      label: "Print",
      code: "Print",
      tooltip: "Print",
    },
  ];
  const handleMenuItemClick = (
    event: React.MouseEvent<HTMLDivElement, MouseEvent>,
    index: number,
  ) => {
    setSelectedIndex(index);
    setButtonOpen(false);
  };

  const handleOnClick = () => {};

  const [resTabValue, setResTabValue] = React.useState("");

  React.useEffect(() => {
    if (props.GroupByData === "APPROVAL_STATUS") {
      setResTabValue("PENDING");
    }
  }, [props.GroupByData]);

  const resultEntryTabs = [
    { value: "PENDING", label: "Pending" },
    { value: "APPROVED", label: "Approved" },
    { value: "DIS_APPROVED", label: "Disapproved" },
    { value: "HOLD", label: "Hold" },
  ];
  const ssdata = props?.SamplePathoDataOPD;
  const billingLineWithType = React.useMemo(() => {
    const result =
      ssdata &&
      ssdata
        ?.filter((x) => x?.save_status_value !== "SAVED")
        ?.map(
          ({ billing_line_id, patho_test_type }) =>
            `${billing_line_id}$0$${patho_test_type}`,
        )
        ?.join(",");

    return result;
  }, [ssdata, props?.SamplePathoDataOPD]);

  const billingLineWithTestResults = React.useMemo(() => {
    const result =
      ssdata &&
      ssdata
        ?.filter((x) => x?.save_status_value === "SAVED")
        ?.map(
          ({ billing_line_id, patho_test_type }) =>
            `${billing_line_id}$0$${patho_test_type}`,
        )
        ?.join(",");

    return result;
  }, [ssdata, props?.SamplePathoDataOPD]);
  const {
    isLoading: isradioDetailsLoading,
    error: radioDetailserror,
    data: radioDetails,
    isFetching: isradioDetailsFetching,
    isError: isradioDetailsError,
    refetch: radioDetailsref,
  } = useQuery({
    queryKey: [
      "Radiology_test_result_entry_Sample_setup_Details",
      billingLineWithType,
      props?.patientDetail?.gender,
      props?.patientDetail?.age,
    ],

    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetRadiologySetupEP(
        "",
        billingLineWithType,
        props?.patientDetail?.age?.split(" ")[0]
          ? parseInt(props?.patientDetail?.age.split(" ")[0])
          : 0,
        props?.patientDetail?.gender ?? "",
        "",
        "",
        true,
        props?.patientDetail?.age?.split(" ")[0].slice(-1) === "y"
          ? '{"age_stream":"Year(s)","employee_id":0}'
          : props?.patientDetail?.age?.split(" ")[0].slice(-1) === "m"
            ? '{"age_stream":"Month(s)","employee_id":0}'
            : props?.patientDetail?.age?.split(" ")[0].slice(-1) === "d"
              ? '{"age_stream":"Day(s)","employee_id":0}'
              : "",
      );
    },
  });
  const checkPending = watch("chk_check_all_pending");
  const checkApproved = watch("chk_check_all_approved");
  const checkDisapproved = watch("chk_check_all_disapproved");
  const checkHold = watch("chk_check_all_hold");
  const chkCheckboxValue = React.useMemo(() => {
    switch (resTabValue) {
      case "PENDING":
        return Boolean(checkPending);

      case "APPROVED":
        return Boolean(checkApproved);

      case "DIS_APPROVED":
        return Boolean(checkDisapproved);

      case "HOLD":
        return Boolean(checkHold);

      default:
        return false;
    }
  }, [resTabValue, checkPending, checkApproved, checkDisapproved, checkHold]);

  const {
    isLoading: isradioResultsLoading,
    error: radioResultserror,
    data: radioResults,
    isFetching: isradioResultsFetching,
    isError: isradioResultsError,
    refetch: radioResultsref,
  } = useQuery({
    enabled: Number(props?.patientIds?.patient_test_result_id) > 0,
    queryKey: [
      "Radiology_test_result_entry_Sample_Results_Details",
      billingLineWithTestResults,
      props?.patientDetail?.gender,
      props?.patientDetail?.age,
      props?.patientIds?.patient_test_result_id,
    ],

    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetRadiologyTestResultEP(
        "",
        props?.patientIds?.patient_test_result_id ?? 0,
        billingLineWithTestResults,
        props?.patientDetail?.age?.split(" ")[0]
          ? parseInt(props?.patientDetail?.age.split(" ")[0])
          : 0,

        props?.patientDetail?.gender ?? "",
        props?.patientDetail?.age?.split(" ")[0].slice(-1) === "y"
          ? "Year(s)"
          : props?.patientDetail?.age?.split(" ")[0].slice(-1) === "m"
            ? "Month(s)"
            : props?.patientDetail?.age?.split(" ")[0].slice(-1) === "d"
              ? "Day(s)"
              : "Year(s)",
        new Date().toISOString(),
        0,
        "",
        0,
        0,
        1,
        5,
        true,
        "",
      );
    },
  });

  const setUpData = React.useMemo(
    () =>
      radioDetails?.data && ssdata && radioDetails?.data?.length > 0
        ? ssdata
            ?.filter((x) => x?.save_status_value !== "SAVED")
            ?.map((itemA: IHeaderData) => {
              const match = radioDetails?.data?.find(
                (itemB: { billing_line_id: number }) =>
                  itemB?.billing_line_id === itemA?.billing_line_id,
              );
              return { ...itemA, ...match };
            })
        : [],
    [props?.SamplePathoDataOPD, ssdata, radioDetails?.data],
  );
  const apiRadioData = React.useMemo(() => {
    let aData = [];
    if (ssdata && radioResults?.data && radioResults?.data?.length > 0) {
      aData = ssdata
        ?.filter((x) => x?.save_status_value === "SAVED")
        ?.map((itemA) => {
          const match = radioResults?.data?.find(
            (itemB: { billing_line_id: number }) =>
              itemB?.billing_line_id === itemA?.billing_line_id,
          );
          return { ...itemA, ...match };
        });
    }
    return aData;
  }, [ssdata, radioResults?.data]);
  React.useEffect(() => {
    if (resTabValue && props?.handleTabChange) {
      props?.handleTabChange(resTabValue);
    }
  }, [resTabValue, props?.handleTabChange]);
  const totalLength = setUpData?.length ?? 0;
  React.useEffect(() => {
    if (props?.saveTab) {
      setResTabValue(props?.saveTab);
    }
  }, [props?.saveTab]);
  const textApiData = React.useMemo(() => {
    const aData = apiRadioData?.filter((x: any) =>
      props?.GroupByData === "APPROVAL_STATUS"
        ? props.cateFiltData === "All Category" && props.FiltKeyData !== ""
          ? x.patho_test_type?.toUpperCase() == "TEXT" &&
            x.pending_status?.toUpperCase() === resTabValue &&
            x.item_name.includes(props.FiltKeyData)
          : props.cateFiltData === "All Category" && props.FiltKeyData === ""
            ? x.patho_test_type?.toUpperCase() == "TEXT" &&
              x.pending_status?.toUpperCase() === resTabValue
            : props?.cateFiltData !== "All Category" && props.FiltKeyData !== ""
              ? x.patho_test_type?.toUpperCase() == "TEXT" &&
                x.department_name.toString() === props?.cateFiltData &&
                x.pending_status?.toUpperCase() === resTabValue &&
                x.item_name.includes(props.FiltKeyData)
              : x.patho_test_type?.toUpperCase() == "TEXT" &&
                x.department_name.toString() === props?.cateFiltData &&
                x.pending_status?.toUpperCase() === resTabValue
        : props?.GroupByData === "CATEGORY"
          ? props.cateFiltData === "All Category" && props.FiltKeyData !== ""
            ? x.patho_test_type?.toUpperCase() == "TEXT" &&
              x?.department_name === resTabValue &&
              x.item_name
                ?.toUpperCase()
                .includes(props.FiltKeyData?.toUpperCase())
            : props.cateFiltData === "All Category" && props.FiltKeyData === ""
              ? x.patho_test_type?.toUpperCase() == "TEXT" &&
                x?.department_name === resTabValue
              : props?.cateFiltData !== "All Category" &&
                  props.FiltKeyData !== ""
                ? x.patho_test_type?.toUpperCase() == "TEXT" &&
                  x.department_name.toString() === props?.cateFiltData &&
                  x.department_name === resTabValue &&
                  x.item_name
                    ?.toUpperCase()
                    .includes(props.FiltKeyData?.toUpperCase())
                : x.patho_test_type?.toUpperCase() == "TEXT" &&
                  x.department_name.toString() === props?.cateFiltData &&
                  x.department_name === resTabValue
          : x.patho_test_type?.toUpperCase() == "TEXT",
    );
    const cData =
      radioResults?.data?.filter(
        (x: { patho_test_type: string }) =>
          x.patho_test_type?.toUpperCase() == "TEXT",
      )?.length > 0
        ? aData?.map((data: ITextData) => {
            return {
              billing_date: data?.billing_date,
              result_type: data?.result_type,
              billing_line_id: data?.billing_line_id,
              billing_header_id: data?.billing_header_id,
              line_number: data?.line_number,
              item_name: data?.item_name,
              item_id: data?.item_id,
              service_department_id: data?.service_department_id,
              patho_test_type: data?.patho_test_type,
              save_status: data?.save_status,
              save_status_value: data?.save_status_value,
              pending_status: data?.pending_status,
              sample_required: data?.sample_required,
              status: data?.status,
              house_type: data?.house_type,
              package_name: data?.package_name,
              id: data?.id,
              ddl_radiologist: data?.ddl_radiologist,
              remarks_label: data?.remarks_label,
              special_instruction_label_abnormal:
                data?.special_instruction_label_abnormal,
              special_instruction_label_normal:
                data?.special_instruction_label_normal,
              test_component_id: data?.test_component_id,
              note_type: data?.note_type,
              note_type_remarks: data?.note_type_remarks,
              special_instruction_normal: data?.special_instruction_normal,
              special_instruction_abnormal: data?.special_instruction_abnormal,
              remarks: data?.remarks,
              sample_type: data?.sample_type,
              sample_collection_date: data?.sample_collection_date,
              sample_collected_by: data?.sample_collected_by,
              report_date: data?.report_date
                ? new Date(data?.report_date)
                : null,
              report_time: data?.report_time
                ? new Date(`1900-01-01T${data.report_time}`)
                : null,
              is_show_remarks: data?.is_show_remarks,
              is_special_instruction: data?.is_special_instruction,
              details: data?.details?.map((x) => {
                return {
                  text_type_result: x?.text_type_result,
                  test_name: x?.test_name,
                  test_component_nr_id: 0,
                  result_line_id: x?.result_line_id,
                };
              }),
              chk_checkbox: data?.chk_checkbox,
              file_details: data?.file_details
                ? JSON.parse(data?.file_details?.toString())
                : [],
            };
          })
        : [];
    return cData;
  }, [
    props?.FiltKeyData,
    props?.GroupByData,
    apiRadioData,
    props?.cateFiltData,
    resTabValue,
  ]);

  props?.TotalCount(Number(totalLength));
  const textDataSetUp = React.useMemo(
    () =>
      setUpData?.filter((x: any) =>
        props?.GroupByData === "APPROVAL_STATUS"
          ? props.cateFiltData === "All Category" && props.FiltKeyData !== ""
            ? x.patho_test_type?.toUpperCase() == "TEXT" &&
              x.pending_status?.toUpperCase() === resTabValue &&
              x.item_name.includes(props.FiltKeyData)
            : props.cateFiltData === "All Category" && props.FiltKeyData === ""
              ? x.patho_test_type?.toUpperCase() == "TEXT" &&
                x.pending_status?.toUpperCase() === resTabValue
              : props?.cateFiltData !== "All Category" &&
                  props.FiltKeyData !== ""
                ? x.patho_test_type?.toUpperCase() == "TEXT" &&
                  x.department_name.toString() === props?.cateFiltData &&
                  x.pending_status?.toUpperCase() === resTabValue &&
                  x.item_name.includes(props.FiltKeyData)
                : x.patho_test_type?.toUpperCase() == "TEXT" &&
                  x.department_name.toString() === props?.cateFiltData &&
                  x.pending_status?.toUpperCase() === resTabValue
          : props?.GroupByData === "CATEGORY"
            ? props.cateFiltData === "All Category" && props.FiltKeyData !== ""
              ? x.patho_test_type?.toUpperCase() == "TEXT" &&
                x?.department_name === resTabValue &&
                x.item_name
                  ?.toUpperCase()
                  .includes(props.FiltKeyData?.toUpperCase())
              : props.cateFiltData === "All Category" &&
                  props.FiltKeyData === ""
                ? x.patho_test_type?.toUpperCase() == "TEXT" &&
                  x?.department_name === resTabValue
                : props?.cateFiltData !== "All Category" &&
                    props.FiltKeyData !== ""
                  ? x.patho_test_type?.toUpperCase() == "TEXT" &&
                    x.department_name.toString() === props?.cateFiltData &&
                    x.department_name === resTabValue &&
                    x.item_name
                      ?.toUpperCase()
                      .includes(props.FiltKeyData?.toUpperCase())
                  : x.patho_test_type?.toUpperCase() == "TEXT" &&
                    x.department_name.toString() === props?.cateFiltData &&
                    x.department_name === resTabValue
            : x.patho_test_type?.toUpperCase() == "TEXT",
      ),

    [
      props?.FiltKeyData,
      props?.GroupByData,
      setUpData,
      props?.cateFiltData,
      resTabValue,
    ],
  );
  const textData = React.useMemo(() => {
    const data =
      isradioResultsLoading === false && isradioResultsFetching === false
        ? textApiData &&
          textDataSetUp &&
          [...textDataSetUp, ...textApiData]?.map((x) => {
            return {
              ...x,
              report_date: x?.report_date
                ? new Date(x.report_date)
                : new Date(),
              report_time: x?.report_time
                ? new Date(x?.report_time)
                : new Date(),
            };
          })
        : [];
    return data;
  }, [
    textApiData,
    textDataSetUp,
    isradioResultsLoading,
    isradioResultsFetching,
  ]);

  const echoApiData = React.useMemo(() => {
    const aData = apiRadioData?.filter((x: any) =>
      props?.GroupByData === "APPROVAL_STATUS"
        ? props.cateFiltData === "All Category" && props.FiltKeyData !== ""
          ? x.patho_test_type?.toUpperCase() == "ECHO" &&
            x.pending_status?.toUpperCase() === resTabValue &&
            x.item_name.includes(props.FiltKeyData)
          : props.cateFiltData === "All Category" && props.FiltKeyData === ""
            ? x.patho_test_type?.toUpperCase() == "ECHO" &&
              x.pending_status?.toUpperCase() === resTabValue
            : props?.cateFiltData !== "All Category" && props.FiltKeyData !== ""
              ? x.patho_test_type?.toUpperCase() == "ECHO" &&
                x.department_name.toString() === props?.cateFiltData &&
                x.pending_status?.toUpperCase() === resTabValue &&
                x.item_name.includes(props.FiltKeyData)
              : x.patho_test_type?.toUpperCase() == "ECHO" &&
                x.department_name.toString() === props?.cateFiltData &&
                x.pending_status?.toUpperCase() === resTabValue
        : props?.GroupByData === "CATEGORY"
          ? props.cateFiltData === "All Category" && props.FiltKeyData !== ""
            ? x.patho_test_type?.toUpperCase() == "ECHO" &&
              x?.department_name === resTabValue &&
              x.item_name
                ?.toUpperCase()
                .includes(props.FiltKeyData?.toUpperCase())
            : props.cateFiltData === "All Category" && props.FiltKeyData === ""
              ? x.patho_test_type?.toUpperCase() == "ECHO" &&
                x?.department_name === resTabValue
              : props?.cateFiltData !== "All Category" &&
                  props.FiltKeyData !== ""
                ? x.patho_test_type?.toUpperCase() == "ECHO" &&
                  x.department_name.toString() === props?.cateFiltData &&
                  x.department_name === resTabValue &&
                  x.item_name
                    ?.toUpperCase()
                    .includes(props.FiltKeyData?.toUpperCase())
                : x.patho_test_type?.toUpperCase() == "ECHO" &&
                  x.department_name.toString() === props?.cateFiltData &&
                  x.department_name === resTabValue
          : x.patho_test_type?.toUpperCase() == "ECHO",
    );
    const cData =
      radioResults?.data?.filter(
        (x: { patho_test_type: string }) =>
          x.patho_test_type?.toUpperCase() == "ECHO",
      )?.length > 0
        ? aData?.map((data: IEchoData) => {
            return {
              dms_echocardiography_result_id:
                data?.dms_echocardiography_result_id,
              conclusion: data?.conclusion,
              dms_echocardiography_id: data?.dms_echocardiography_id,
              comments: data?.comments,
              billing_date: data?.billing_date,
              rsvp: data?.rsvp,
              billing_line_id: data?.billing_line_id,
              billing_header_id: data?.billing_header_id,
              line_number: data?.line_number,
              item_name: data?.item_name,
              item_id: data?.item_id,
              service_department_id: data?.service_department_id,
              patho_test_type: data?.patho_test_type,
              save_status: data?.save_status,
              save_status_value: data?.save_status_value,
              pending_status: data?.pending_status,
              sample_required: data?.sample_required,
              status: data?.status,
              house_type: data?.house_type,
              tr_vel: data?.tr_vel,
              package_name: data?.package_name,
              id: data?.id,
              ddl_radiologist: data?.ddl_radiologist,
              remarks_label: data?.remarks_label,
              special_instruction_label_abnormal:
                data?.special_instruction_label_abnormal,
              special_instruction_label_normal:
                data?.special_instruction_label_normal,
              test_component_id: data?.test_component_id,
              note_type: data?.note_type,
              note_type_remarks: data?.note_type_remarks,
              special_instruction_normal: data?.special_instruction_normal,
              special_instruction_abnormal: data?.special_instruction_abnormal,
              remarks: data?.remarks,
              sample_type: data?.sample_type,
              sample_collection_date: data?.sample_collection_date,
              sample_collected_by: data?.sample_collected_by,
              report_date: data?.report_date
                ? new Date(data?.report_date)
                : null,
              report_time: data?.report_time
                ? new Date(`1900-01-01T${data.report_time}`)
                : null,
              is_show_remarks: data?.is_show_remarks,
              is_special_instruction: data?.is_special_instruction,

              measurements_details: data?.measurements_details,
              value_details: data?.value_details,
              chk_checkbox: data?.chk_checkbox ?? false,
              format_details: data?.format_details,
              comment_details: data?.comment_details,
            };
          })
        : [];
    return cData;
  }, [
    props?.FiltKeyData,
    props?.GroupByData,
    apiRadioData,
    props?.cateFiltData,
    resTabValue,
  ]);

  const echoDataSetUp = React.useMemo(
    () =>
      setUpData?.filter((x: any) =>
        props?.GroupByData === "APPROVAL_STATUS"
          ? props.cateFiltData === "All Category" && props.FiltKeyData !== ""
            ? x.patho_test_type?.toUpperCase() == "ECHO" &&
              x.pending_status?.toUpperCase() === resTabValue &&
              x.item_name.includes(props.FiltKeyData)
            : props.cateFiltData === "All Category" && props.FiltKeyData === ""
              ? x.patho_test_type?.toUpperCase() == "ECHO" &&
                x.pending_status?.toUpperCase() === resTabValue
              : props?.cateFiltData !== "All Category" &&
                  props.FiltKeyData !== ""
                ? x.patho_test_type?.toUpperCase() == "ECHO" &&
                  x.department_name.toString() === props?.cateFiltData &&
                  x.pending_status?.toUpperCase() === resTabValue &&
                  x.item_name.includes(props.FiltKeyData)
                : x.patho_test_type?.toUpperCase() == "ECHO" &&
                  x.department_name.toString() === props?.cateFiltData &&
                  x.pending_status?.toUpperCase() === resTabValue
          : props?.GroupByData === "CATEGORY"
            ? props.cateFiltData === "All Category" && props.FiltKeyData !== ""
              ? x.patho_test_type?.toUpperCase() == "ECHO" &&
                x?.department_name === resTabValue &&
                x.item_name
                  ?.toUpperCase()
                  .includes(props.FiltKeyData?.toUpperCase())
              : props.cateFiltData === "All Category" &&
                  props.FiltKeyData === ""
                ? x.patho_test_type?.toUpperCase() == "ECHO" &&
                  x?.department_name === resTabValue
                : props?.cateFiltData !== "All Category" &&
                    props.FiltKeyData !== ""
                  ? x.patho_test_type?.toUpperCase() == "ECHO" &&
                    x.department_name.toString() === props?.cateFiltData &&
                    x.department_name === resTabValue &&
                    x.item_name
                      ?.toUpperCase()
                      .includes(props.FiltKeyData?.toUpperCase())
                  : x.patho_test_type?.toUpperCase() == "ECHO" &&
                    x.department_name.toString() === props?.cateFiltData &&
                    x.department_name === resTabValue
            : x.patho_test_type?.toUpperCase() == "ECHO",
      ),

    [
      props?.FiltKeyData,
      props?.GroupByData,
      setUpData,
      props?.cateFiltData,
      resTabValue,
    ],
  );
  const echoData = React.useMemo(() => {
    const data =
      isradioResultsLoading === false && isradioResultsFetching === false
        ? echoApiData &&
          echoDataSetUp &&
          [...echoDataSetUp, ...echoApiData]?.map((x) => {
            return {
              ...x,
              report_date: x?.report_date
                ? new Date(x.report_date)
                : new Date(),
              report_time: x?.report_time
                ? new Date(x?.report_time)
                : new Date(),
            };
          })
        : [];
    return data;
  }, [
    textApiData,
    textDataSetUp,
    isradioResultsLoading,
    isradioResultsFetching,
  ]);

  const usgDataSetUp = React.useMemo(
    () =>
      setUpData?.filter((x: any) =>
        props?.GroupByData === "APPROVAL_STATUS"
          ? props.cateFiltData === "All Category" && props.FiltKeyData !== ""
            ? x?.patho_test_type?.toUpperCase() === "USG" &&
              x?.pending_status?.toUpperCase() === resTabValue &&
              x?.item_name?.includes(props.FiltKeyData)
            : props.cateFiltData === "All Category" && props.FiltKeyData === ""
              ? x?.patho_test_type?.toUpperCase() === "USG" &&
                x?.pending_status?.toUpperCase() === resTabValue
              : props?.cateFiltData !== "All Category" &&
                  props.FiltKeyData !== ""
                ? x?.patho_test_type?.toUpperCase() === "USG" &&
                  x?.department_name.toString() === props?.cateFiltData &&
                  x?.pending_status?.toUpperCase() === resTabValue &&
                  x?.item_name?.includes(props.FiltKeyData)
                : x?.patho_test_type?.toUpperCase() === "USG" &&
                  x?.department_name.toString() === props?.cateFiltData &&
                  x?.pending_status?.toUpperCase() === resTabValue
          : props?.GroupByData === "CATEGORY"
            ? props.cateFiltData === "All Category" && props.FiltKeyData !== ""
              ? x?.patho_test_type?.toUpperCase() === "USG" &&
                x?.department_name === resTabValue &&
                x?.item_name
                  ?.toUpperCase()
                  .includes(props.FiltKeyData?.toUpperCase())
              : props.cateFiltData === "All Category" &&
                  props.FiltKeyData === ""
                ? x?.patho_test_type?.toUpperCase() === "USG" &&
                  x?.department_name === resTabValue
                : props?.cateFiltData !== "All Category" &&
                    props.FiltKeyData !== ""
                  ? x?.patho_test_type?.toUpperCase() === "USG" &&
                    x?.department_name.toString() === props?.cateFiltData &&
                    x?.department_name === resTabValue &&
                    x?.item_name
                      ?.toUpperCase()
                      .includes(props.FiltKeyData?.toUpperCase())
                  : x?.patho_test_type?.toUpperCase() == "USG" &&
                    x?.department_name.toString() === props?.cateFiltData &&
                    x?.department_name === resTabValue
            : x?.patho_test_type?.toUpperCase() == "USG",
      ),

    [
      props?.FiltKeyData,
      props?.GroupByData,
      setUpData,
      props?.cateFiltData,
      resTabValue,
    ],
  );
  const usgApiData = React.useMemo(() => {
    const aData = apiRadioData?.filter((x: any) =>
      props?.GroupByData === "APPROVAL_STATUS"
        ? props.cateFiltData === "All Category" && props.FiltKeyData !== ""
          ? x.patho_test_type?.toUpperCase() == "USG" &&
            x.pending_status?.toUpperCase() === resTabValue &&
            x.item_name.includes(props.FiltKeyData)
          : props.cateFiltData === "All Category" && props.FiltKeyData === ""
            ? x.patho_test_type?.toUpperCase() == "USG" &&
              x.pending_status?.toUpperCase() === resTabValue
            : props?.cateFiltData !== "All Category" && props.FiltKeyData !== ""
              ? x.patho_test_type?.toUpperCase() == "USG" &&
                x.department_name.toString() === props?.cateFiltData &&
                x.pending_status?.toUpperCase() === resTabValue &&
                x.item_name.includes(props.FiltKeyData)
              : x.patho_test_type?.toUpperCase() == "USG" &&
                x.department_name.toString() === props?.cateFiltData &&
                x.pending_status?.toUpperCase() === resTabValue
        : props?.GroupByData === "CATEGORY"
          ? props.cateFiltData === "All Category" && props.FiltKeyData !== ""
            ? x.patho_test_type?.toUpperCase() == "USG" &&
              x?.department_name === resTabValue &&
              x.item_name
                ?.toUpperCase()
                .includes(props.FiltKeyData?.toUpperCase())
            : props.cateFiltData === "All Category" && props.FiltKeyData === ""
              ? x.patho_test_type?.toUpperCase() == "USG" &&
                x?.department_name === resTabValue
              : props?.cateFiltData !== "All Category" &&
                  props.FiltKeyData !== ""
                ? x.patho_test_type?.toUpperCase() == "USG" &&
                  x.department_name.toString() === props?.cateFiltData &&
                  x.department_name === resTabValue &&
                  x.item_name
                    ?.toUpperCase()
                    .includes(props.FiltKeyData?.toUpperCase())
                : x.patho_test_type?.toUpperCase() == "USG" &&
                  x.department_name.toString() === props?.cateFiltData &&
                  x.department_name === resTabValue
          : x.patho_test_type?.toUpperCase() == "USG",
    );
    const cData =
      radioResults?.data?.filter(
        (x: { patho_test_type: string }) =>
          x.patho_test_type?.toUpperCase() == "USG",
      )?.length > 0
        ? aData?.map((data: ICTScanData) => {
            return {
              billing_date: data?.billing_date,
              result_type: data?.result_type,
              billing_line_id: data?.billing_line_id,
              billing_header_id: data?.billing_header_id,
              line_number: data?.line_number,
              item_name: data?.item_name,
              item_id: data?.item_id,
              service_department_id: data?.service_department_id,
              patho_test_type: data?.patho_test_type,
              save_status: data?.save_status,
              save_status_value: data?.save_status_value,
              pending_status: data?.pending_status,
              sample_required: data?.sample_required,
              status: data?.status,
              house_type: data?.house_type,
              package_name: data?.package_name,
              id: data?.id,
              ddl_radiologist: data?.ddl_radiologist,
              remarks_label: data?.remarks_label,
              special_instruction_label_abnormal:
                data?.special_instruction_label_abnormal,
              special_instruction_label_normal:
                data?.special_instruction_label_normal,
              test_component_id: data?.test_component_id,
              note_type: data?.note_type,
              note_type_remarks: data?.note_type_remarks,
              special_instruction_normal: data?.special_instruction_normal,
              special_instruction_abnormal: data?.special_instruction_abnormal,
              remarks: data?.remarks,
              sample_type: data?.sample_type,
              sample_collection_date: data?.sample_collection_date,
              sample_collected_by: data?.sample_collected_by,
              report_date: data?.report_date
                ? new Date(data?.report_date)
                : null,
              report_time: data?.report_time
                ? new Date(`1900-01-01T${data.report_time}`)
                : null,
              is_show_remarks: data?.is_show_remarks,
              is_special_instruction: data?.is_special_instruction,
              details: data?.details?.map((x) => {
                return {
                  result_value: x?.text_type_result,
                  test_name: x?.test_name,
                  test_component_nr_id: 0,
                  result_line_id: x?.result_line_id,
                  result_label: x?.result_label,
                };
              }),
              chk_checkbox: data?.chk_checkbox,
              file_details: data?.file_details
                ? JSON.parse(data?.file_details?.toString())
                : [],
            };
          })
        : [];
    return cData;
  }, [
    props?.FiltKeyData,
    props?.GroupByData,
    apiRadioData,
    props?.cateFiltData,
    resTabValue,
  ]);

  const usgData = React.useMemo(() => {
    const data =
      isradioResultsLoading === false && isradioResultsFetching === false
        ? usgApiData &&
          usgDataSetUp &&
          [...usgDataSetUp, ...usgApiData]?.map((x) => {
            return {
              ...x,
              report_date: x?.report_date
                ? new Date(x.report_date)
                : new Date(),
              report_time: x?.report_time
                ? new Date(x?.report_time)
                : new Date(),
            };
          })
        : [];
    return data;
  }, [usgApiData, usgDataSetUp, isradioResultsLoading, isradioResultsFetching]);

  const ctScanDataSetup = React.useMemo(
    () =>
      setUpData?.filter((x: any) =>
        props?.GroupByData === "APPROVAL_STATUS"
          ? props.cateFiltData === "All Category" && props.FiltKeyData !== ""
            ? x?.patho_test_type?.toUpperCase() === "CTSCAN" &&
              x?.pending_status?.toUpperCase() === resTabValue &&
              x?.item_name?.includes(props.FiltKeyData)
            : props.cateFiltData === "All Category" && props.FiltKeyData === ""
              ? x?.patho_test_type?.toUpperCase() === "CTSCAN" &&
                x?.pending_status?.toUpperCase() === resTabValue
              : props?.cateFiltData !== "All Category" &&
                  props.FiltKeyData !== ""
                ? x?.patho_test_type?.toUpperCase() === "CTSCAN" &&
                  x?.department_name.toString() === props?.cateFiltData &&
                  x?.pending_status?.toUpperCase() === resTabValue &&
                  x?.item_name?.includes(props.FiltKeyData)
                : x?.patho_test_type?.toUpperCase() === "CTSCAN" &&
                  x?.department_name.toString() === props?.cateFiltData &&
                  x?.pending_status?.toUpperCase() === resTabValue
          : props?.GroupByData === "CATEGORY"
            ? props.cateFiltData === "All Category" && props.FiltKeyData !== ""
              ? x?.patho_test_type?.toUpperCase() === "CTSCAN" &&
                x?.department_name === resTabValue &&
                x?.item_name
                  ?.toUpperCase()
                  .includes(props.FiltKeyData?.toUpperCase())
              : props.cateFiltData === "All Category" &&
                  props.FiltKeyData === ""
                ? x?.patho_test_type?.toUpperCase() === "CTSCAN" &&
                  x?.department_name === resTabValue
                : props?.cateFiltData !== "All Category" &&
                    props.FiltKeyData !== ""
                  ? x?.patho_test_type?.toUpperCase() === "CTSCAN" &&
                    x?.department_name.toString() === props?.cateFiltData &&
                    x?.department_name === resTabValue &&
                    x?.item_name
                      ?.toUpperCase()
                      .includes(props.FiltKeyData?.toUpperCase())
                  : x?.patho_test_type?.toUpperCase() == "CTSCAN" &&
                    x?.department_name.toString() === props?.cateFiltData &&
                    x?.department_name === resTabValue
            : x?.patho_test_type?.toUpperCase() == "CTSCAN",
      ),

    [
      props?.FiltKeyData,
      props?.GroupByData,
      setUpData,
      props?.cateFiltData,
      resTabValue,
    ],
  );

  const ctScanApiData = React.useMemo(() => {
    const aData = apiRadioData?.filter((x: any) =>
      props?.GroupByData === "APPROVAL_STATUS"
        ? props.cateFiltData === "All Category" && props.FiltKeyData !== ""
          ? x.patho_test_type?.toUpperCase() == "CTSCAN" &&
            x.pending_status?.toUpperCase() === resTabValue &&
            x.item_name.includes(props.FiltKeyData)
          : props.cateFiltData === "All Category" && props.FiltKeyData === ""
            ? x.patho_test_type?.toUpperCase() == "CTSCAN" &&
              x.pending_status?.toUpperCase() === resTabValue
            : props?.cateFiltData !== "All Category" && props.FiltKeyData !== ""
              ? x.patho_test_type?.toUpperCase() == "CTSCAN" &&
                x.department_name.toString() === props?.cateFiltData &&
                x.pending_status?.toUpperCase() === resTabValue &&
                x.item_name.includes(props.FiltKeyData)
              : x.patho_test_type?.toUpperCase() == "CTSCAN" &&
                x.department_name.toString() === props?.cateFiltData &&
                x.pending_status?.toUpperCase() === resTabValue
        : props?.GroupByData === "CATEGORY"
          ? props.cateFiltData === "All Category" && props.FiltKeyData !== ""
            ? x.patho_test_type?.toUpperCase() == "CTSCAN" &&
              x?.department_name === resTabValue &&
              x.item_name
                ?.toUpperCase()
                .includes(props.FiltKeyData?.toUpperCase())
            : props.cateFiltData === "All Category" && props.FiltKeyData === ""
              ? x.patho_test_type?.toUpperCase() == "CTSCAN" &&
                x?.department_name === resTabValue
              : props?.cateFiltData !== "All Category" &&
                  props.FiltKeyData !== ""
                ? x.patho_test_type?.toUpperCase() == "CTSCAN" &&
                  x.department_name.toString() === props?.cateFiltData &&
                  x.department_name === resTabValue &&
                  x.item_name
                    ?.toUpperCase()
                    .includes(props.FiltKeyData?.toUpperCase())
                : x.patho_test_type?.toUpperCase() == "CTSCAN" &&
                  x.department_name.toString() === props?.cateFiltData &&
                  x.department_name === resTabValue
          : x.patho_test_type?.toUpperCase() == "CTSCAN",
    );
    const cData =
      radioResults?.data?.filter(
        (x: { patho_test_type: string }) =>
          x.patho_test_type?.toUpperCase() == "CTSCAN",
      )?.length > 0
        ? aData?.map((data: ICTScanData) => {
            return {
              billing_date: data?.billing_date,
              result_type: data?.result_type,
              billing_line_id: data?.billing_line_id,
              billing_header_id: data?.billing_header_id,
              line_number: data?.line_number,
              item_name: data?.item_name,
              item_id: data?.item_id,
              service_department_id: data?.service_department_id,
              patho_test_type: data?.patho_test_type,
              save_status: data?.save_status,
              save_status_value: data?.save_status_value,
              pending_status: data?.pending_status,
              sample_required: data?.sample_required,
              status: data?.status,
              house_type: data?.house_type,
              package_name: data?.package_name,
              id: data?.id,
              ddl_radiologist: data?.ddl_radiologist,
              remarks_label: data?.remarks_label,
              special_instruction_label_abnormal:
                data?.special_instruction_label_abnormal,
              special_instruction_label_normal:
                data?.special_instruction_label_normal,
              test_component_id: data?.test_component_id,
              note_type: data?.note_type,
              note_type_remarks: data?.note_type_remarks,
              special_instruction_normal: data?.special_instruction_normal,
              special_instruction_abnormal: data?.special_instruction_abnormal,
              remarks: data?.remarks,
              sample_type: data?.sample_type,
              sample_collection_date: data?.sample_collection_date,
              sample_collected_by: data?.sample_collected_by,
              report_date: data?.report_date
                ? new Date(data?.report_date)
                : null,
              report_time: data?.report_time
                ? new Date(`1900-01-01T${data.report_time}`)
                : null,
              is_show_remarks: data?.is_show_remarks,
              is_special_instruction: data?.is_special_instruction,
              details: data?.details?.map((x) => {
                return {
                  text_type_result: x?.text_type_result,
                  test_name: x?.test_name,
                  test_component_nr_id: 0,
                  result_line_id: x?.result_line_id,
                };
              }),
              chk_checkbox: data?.chk_checkbox,
              file_details: data?.file_details
                ? JSON.parse(data?.file_details?.toString())
                : [],
            };
          })
        : [];
    return cData;
  }, [
    props?.FiltKeyData,
    props?.GroupByData,
    apiRadioData,
    props?.cateFiltData,
    resTabValue,
  ]);
  const ctScanData = React.useMemo(() => {
    const data =
      isradioResultsLoading === false && isradioResultsFetching === false
        ? ctScanApiData &&
          ctScanDataSetup &&
          [...ctScanDataSetup, ...ctScanApiData]?.map((x) => {
            return {
              ...x,
              report_date: x?.report_date
                ? new Date(x.report_date)
                : new Date(),
              report_time: x?.report_time
                ? new Date(x?.report_time)
                : new Date(),
            };
          })
        : [];
    return data;
  }, [
    ctScanApiData,
    ctScanDataSetup,
    isradioResultsLoading,
    isradioResultsFetching,
  ]);

  const mriDataSetup = React.useMemo(
    () =>
      setUpData?.filter((x: any) =>
        props?.GroupByData === "APPROVAL_STATUS"
          ? props.cateFiltData === "All Category" && props.FiltKeyData !== ""
            ? x.patho_test_type?.toUpperCase() == "MRI" &&
              x.pending_status?.toUpperCase() === resTabValue &&
              x.item_name.includes(props.FiltKeyData)
            : props.cateFiltData === "All Category" && props.FiltKeyData === ""
              ? x.patho_test_type?.toUpperCase() == "MRI" &&
                x.pending_status?.toUpperCase() === resTabValue
              : props?.cateFiltData !== "All Category" &&
                  props.FiltKeyData !== ""
                ? x.patho_test_type?.toUpperCase() == "MRI" &&
                  x.department_name.toString() === props?.cateFiltData &&
                  x.pending_status?.toUpperCase() === resTabValue &&
                  x.item_name.includes(props.FiltKeyData)
                : x.patho_test_type?.toUpperCase() == "MRI" &&
                  x.department_name.toString() === props?.cateFiltData &&
                  x.pending_status?.toUpperCase() === resTabValue
          : props?.GroupByData === "CATEGORY"
            ? props.cateFiltData === "All Category" && props.FiltKeyData !== ""
              ? x.patho_test_type?.toUpperCase() == "MRI" &&
                x?.department_name === resTabValue &&
                x.item_name
                  ?.toUpperCase()
                  .includes(props.FiltKeyData?.toUpperCase())
              : props.cateFiltData === "All Category" &&
                  props.FiltKeyData === ""
                ? x.patho_test_type?.toUpperCase() == "MRI" &&
                  x?.department_name === resTabValue
                : props?.cateFiltData !== "All Category" &&
                    props.FiltKeyData !== ""
                  ? x.patho_test_type?.toUpperCase() == "MRI" &&
                    x.department_name.toString() === props?.cateFiltData &&
                    x.department_name === resTabValue &&
                    x.item_name
                      ?.toUpperCase()
                      .includes(props.FiltKeyData?.toUpperCase())
                  : x.patho_test_type?.toUpperCase() == "MRI" &&
                    x.department_name.toString() === props?.cateFiltData &&
                    x.department_name === resTabValue
            : x.patho_test_type?.toUpperCase() == "MRI",
      ),

    [
      props?.FiltKeyData,
      props?.GroupByData,
      setUpData,
      props?.cateFiltData,
      resTabValue,
    ],
  );

  const mriApiData = React.useMemo(() => {
    const aData = apiRadioData?.filter((x: any) =>
      props?.GroupByData === "APPROVAL_STATUS"
        ? props.cateFiltData === "All Category" && props.FiltKeyData !== ""
          ? x.patho_test_type?.toUpperCase() == "MRI" &&
            x.pending_status?.toUpperCase() === resTabValue &&
            x.item_name.includes(props.FiltKeyData)
          : props.cateFiltData === "All Category" && props.FiltKeyData === ""
            ? x.patho_test_type?.toUpperCase() == "MRI" &&
              x.pending_status?.toUpperCase() === resTabValue
            : props?.cateFiltData !== "All Category" && props.FiltKeyData !== ""
              ? x.patho_test_type?.toUpperCase() == "MRI" &&
                x.department_name.toString() === props?.cateFiltData &&
                x.pending_status?.toUpperCase() === resTabValue &&
                x.item_name.includes(props.FiltKeyData)
              : x.patho_test_type?.toUpperCase() == "MRI" &&
                x.department_name.toString() === props?.cateFiltData &&
                x.pending_status?.toUpperCase() === resTabValue
        : props?.GroupByData === "CATEGORY"
          ? props.cateFiltData === "All Category" && props.FiltKeyData !== ""
            ? x.patho_test_type?.toUpperCase() == "MRI" &&
              x?.department_name === resTabValue &&
              x.item_name
                ?.toUpperCase()
                .includes(props.FiltKeyData?.toUpperCase())
            : props.cateFiltData === "All Category" && props.FiltKeyData === ""
              ? x.patho_test_type?.toUpperCase() == "MRI" &&
                x?.department_name === resTabValue
              : props?.cateFiltData !== "All Category" &&
                  props.FiltKeyData !== ""
                ? x.patho_test_type?.toUpperCase() == "MRI" &&
                  x.department_name.toString() === props?.cateFiltData &&
                  x.department_name === resTabValue &&
                  x.item_name
                    ?.toUpperCase()
                    .includes(props.FiltKeyData?.toUpperCase())
                : x.patho_test_type?.toUpperCase() == "MRI" &&
                  x.department_name.toString() === props?.cateFiltData &&
                  x.department_name === resTabValue
          : x.patho_test_type?.toUpperCase() == "MRI",
    );
    const cData =
      radioResults?.data?.filter(
        (x: { patho_test_type: string }) =>
          x.patho_test_type?.toUpperCase() == "MRI",
      )?.length > 0
        ? aData?.map((data: ICTScanData) => {
            return {
              billing_date: data?.billing_date,
              result_type: data?.result_type,
              billing_line_id: data?.billing_line_id,
              billing_header_id: data?.billing_header_id,
              line_number: data?.line_number,
              item_name: data?.item_name,
              item_id: data?.item_id,
              service_department_id: data?.service_department_id,
              patho_test_type: data?.patho_test_type,
              save_status: data?.save_status,
              save_status_value: data?.save_status_value,
              pending_status: data?.pending_status,
              sample_required: data?.sample_required,
              status: data?.status,
              house_type: data?.house_type,
              package_name: data?.package_name,
              id: data?.id,
              ddl_radiologist: data?.ddl_radiologist,
              remarks_label: data?.remarks_label,
              special_instruction_label_abnormal:
                data?.special_instruction_label_abnormal,
              special_instruction_label_normal:
                data?.special_instruction_label_normal,
              test_component_id: data?.test_component_id,
              note_type: data?.note_type,
              note_type_remarks: data?.note_type_remarks,
              special_instruction_normal: data?.special_instruction_normal,
              special_instruction_abnormal: data?.special_instruction_abnormal,
              remarks: data?.remarks,
              sample_type: data?.sample_type,
              sample_collection_date: data?.sample_collection_date,
              sample_collected_by: data?.sample_collected_by,
              report_date: data?.report_date
                ? new Date(data?.report_date)
                : null,
              report_time: data?.report_time
                ? new Date(`1900-01-01T${data.report_time}`)
                : null,
              is_show_remarks: data?.is_show_remarks,
              is_special_instruction: data?.is_special_instruction,
              details: data?.details?.map((x) => {
                return {
                  text_type_result: x?.text_type_result,
                  test_name: x?.test_name,
                  test_component_nr_id: 0,
                  result_line_id: x?.result_line_id,
                };
              }),
              chk_checkbox: data?.chk_checkbox,
              file_details: data?.file_details
                ? JSON.parse(data?.file_details?.toString())
                : [],
            };
          })
        : [];
    return cData;
  }, [
    props?.FiltKeyData,
    props?.GroupByData,
    apiRadioData,
    props?.cateFiltData,
    resTabValue,
  ]);
  const mriData = React.useMemo(() => {
    const data =
      isradioResultsLoading === false && isradioResultsFetching === false
        ? mriApiData && mriApiData?.length > 0
          ? mriApiData?.map((x) => {
              return { ...x };
            })
          : mriDataSetup?.map((x) => {
              return {
                ...x,
                report_date: x?.report_date
                  ? new Date(x.report_date)
                  : new Date(),
                report_time: x?.report_time
                  ? new Date(x?.report_time)
                  : new Date(),
              };
            })
        : [];
    return data;
  }, [mriApiData, mriDataSetup, isradioResultsLoading, isradioResultsFetching]);

  const xRayDataSetup = React.useMemo(
    () =>
      setUpData?.filter((x: any) =>
        props?.GroupByData === "APPROVAL_STATUS"
          ? props.cateFiltData === "All Category" && props.FiltKeyData !== ""
            ? x.patho_test_type?.toUpperCase() == "XRAY" &&
              x.pending_status?.toUpperCase() === resTabValue &&
              x.item_name.includes(props.FiltKeyData)
            : props.cateFiltData === "All Category" && props.FiltKeyData === ""
              ? x.patho_test_type?.toUpperCase() == "XRAY" &&
                x.pending_status?.toUpperCase() === resTabValue
              : props?.cateFiltData !== "All Category" &&
                  props.FiltKeyData !== ""
                ? x.patho_test_type?.toUpperCase() == "XRAY" &&
                  x.department_name.toString() === props?.cateFiltData &&
                  x.pending_status?.toUpperCase() === resTabValue &&
                  x.item_name.includes(props.FiltKeyData)
                : x.patho_test_type?.toUpperCase() == "XRAY" &&
                  x.department_name.toString() === props?.cateFiltData &&
                  x.pending_status?.toUpperCase() === resTabValue
          : props?.GroupByData === "CATEGORY"
            ? props.cateFiltData === "All Category" && props.FiltKeyData !== ""
              ? x.patho_test_type?.toUpperCase() == "XRAY" &&
                x?.department_name === resTabValue &&
                x.item_name
                  ?.toUpperCase()
                  .includes(props.FiltKeyData?.toUpperCase())
              : props.cateFiltData === "All Category" &&
                  props.FiltKeyData === ""
                ? x.patho_test_type?.toUpperCase() == "XRAY" &&
                  x?.department_name === resTabValue
                : props?.cateFiltData !== "All Category" &&
                    props.FiltKeyData !== ""
                  ? x.patho_test_type?.toUpperCase() == "XRAY" &&
                    x.department_name.toString() === props?.cateFiltData &&
                    x.department_name === resTabValue &&
                    x.item_name
                      ?.toUpperCase()
                      .includes(props.FiltKeyData?.toUpperCase())
                  : x.patho_test_type?.toUpperCase() == "XRAY" &&
                    x.department_name.toString() === props?.cateFiltData &&
                    x.department_name === resTabValue
            : x.patho_test_type?.toUpperCase() == "XRAY",
      ),

    [
      props?.FiltKeyData,
      props?.GroupByData,
      setUpData,
      props?.cateFiltData,
      resTabValue,
    ],
  );

  const xrayApiData = React.useMemo(() => {
    const aData = apiRadioData?.filter((x: any) =>
      props?.GroupByData === "APPROVAL_STATUS"
        ? props.cateFiltData === "All Category" && props.FiltKeyData !== ""
          ? x.patho_test_type?.toUpperCase() == "XRAY" &&
            x.pending_status?.toUpperCase() === resTabValue &&
            x.item_name.includes(props.FiltKeyData)
          : props.cateFiltData === "All Category" && props.FiltKeyData === ""
            ? x.patho_test_type?.toUpperCase() == "XRAY" &&
              x.pending_status?.toUpperCase() === resTabValue
            : props?.cateFiltData !== "All Category" && props.FiltKeyData !== ""
              ? x.patho_test_type?.toUpperCase() == "XRAY" &&
                x.department_name.toString() === props?.cateFiltData &&
                x.pending_status?.toUpperCase() === resTabValue &&
                x.item_name.includes(props.FiltKeyData)
              : x.patho_test_type?.toUpperCase() == "XRAY" &&
                x.department_name.toString() === props?.cateFiltData &&
                x.pending_status?.toUpperCase() === resTabValue
        : props?.GroupByData === "CATEGORY"
          ? props.cateFiltData === "All Category" && props.FiltKeyData !== ""
            ? x.patho_test_type?.toUpperCase() == "XRAY" &&
              x?.department_name === resTabValue &&
              x.item_name
                ?.toUpperCase()
                .includes(props.FiltKeyData?.toUpperCase())
            : props.cateFiltData === "All Category" && props.FiltKeyData === ""
              ? x.patho_test_type?.toUpperCase() == "XRAY" &&
                x?.department_name === resTabValue
              : props?.cateFiltData !== "All Category" &&
                  props.FiltKeyData !== ""
                ? x.patho_test_type?.toUpperCase() == "XRAY" &&
                  x.department_name.toString() === props?.cateFiltData &&
                  x.department_name === resTabValue &&
                  x.item_name
                    ?.toUpperCase()
                    .includes(props.FiltKeyData?.toUpperCase())
                : x.patho_test_type?.toUpperCase() == "XRAY" &&
                  x.department_name.toString() === props?.cateFiltData &&
                  x.department_name === resTabValue
          : x.patho_test_type?.toUpperCase() == "XRAY",
    );
    const cData =
      radioResults?.data?.filter(
        (x: { patho_test_type: string }) =>
          x.patho_test_type?.toUpperCase() == "XRAY",
      )?.length > 0
        ? aData?.map((data: ICTScanData) => {
            return {
              billing_date: data?.billing_date,
              result_type: data?.result_type,
              billing_line_id: data?.billing_line_id,
              billing_header_id: data?.billing_header_id,
              line_number: data?.line_number,
              item_name: data?.item_name,
              item_id: data?.item_id,
              service_department_id: data?.service_department_id,
              patho_test_type: data?.patho_test_type,
              save_status: data?.save_status,
              save_status_value: data?.save_status_value,
              pending_status: data?.pending_status,
              sample_required: data?.sample_required,
              status: data?.status,
              house_type: data?.house_type,
              package_name: data?.package_name,
              id: data?.id,
              ddl_radiologist: data?.ddl_radiologist,
              remarks_label: data?.remarks_label,
              special_instruction_label_abnormal:
                data?.special_instruction_label_abnormal,
              special_instruction_label_normal:
                data?.special_instruction_label_normal,
              test_component_id: data?.test_component_id,
              note_type: data?.note_type,
              note_type_remarks: data?.note_type_remarks,
              special_instruction_normal: data?.special_instruction_normal,
              special_instruction_abnormal: data?.special_instruction_abnormal,
              remarks: data?.remarks,
              sample_type: data?.sample_type,
              sample_collection_date: data?.sample_collection_date,
              sample_collected_by: data?.sample_collected_by,
              report_date: data?.report_date
                ? new Date(data?.report_date)
                : null,
              report_time: data?.report_time
                ? new Date(`1900-01-01T${data.report_time}`)
                : null,
              is_show_remarks: data?.is_show_remarks,
              is_special_instruction: data?.is_special_instruction,
              details: data?.details?.map((x) => {
                return {
                  text_type_result: x?.text_type_result,
                  test_name: x?.test_name,
                  test_component_nr_id: 0,
                  result_line_id: x?.result_line_id,
                };
              }),
              chk_checkbox: data?.chk_checkbox,
              file_details: data?.file_details
                ? JSON.parse(data?.file_details?.toString())
                : [],
            };
          })
        : [];
    return cData;
  }, [
    props?.FiltKeyData,
    props?.GroupByData,
    apiRadioData,
    props?.cateFiltData,
    resTabValue,
  ]);
  const xRayData = React.useMemo(() => {
    const data =
      isradioResultsLoading === false && isradioResultsFetching === false
        ? xrayApiData &&
          xRayDataSetup &&
          [...xrayApiData, ...xRayDataSetup]?.map((x) => {
            return {
              ...x,
              report_date: x?.report_date
                ? new Date(x.report_date)
                : new Date(),
              report_time: x?.report_time
                ? new Date(x?.report_time)
                : new Date(),
            };
          })
        : [];
    return data;
  }, [
    xrayApiData,
    xRayDataSetup,
    isradioResultsLoading,
    isradioResultsFetching,
  ]);

  console.log("textData--", textData);
  React.useEffect(() => {
    if (
      props?.GroupByData == "APPROVAL_STATUS" &&
      ssdata?.filter((x) => x?.pending_status?.toUpperCase() === "PENDING")
        ?.length > 0 &&
      props?.saveTab === ""
    ) {
      setResTabValue("PENDING");
    } else if (
      props?.GroupByData == "APPROVAL_STATUS" &&
      ssdata?.filter((x) => x?.pending_status?.toUpperCase() === "APPROVED")
        ?.length > 0 &&
      props?.saveTab === ""
    ) {
      setResTabValue("APPROVED");
    } else if (
      props?.GroupByData == "APPROVAL_STATUS" &&
      ssdata?.filter((x) => x?.pending_status?.toUpperCase() === "DIS_APPROVED")
        ?.length > 0 &&
      props?.saveTab === ""
    ) {
      setResTabValue("DIS_APPROVED");
    } else if (
      props?.GroupByData == "APPROVAL_STATUS" &&
      ssdata?.filter((x) => x?.pending_status?.toUpperCase() === "HOLD")
        ?.length > 0 &&
      props?.saveTab === ""
    ) {
      setResTabValue("HOLD");
    }
  }, [ssdata, props?.GroupByData, props?.saveTab]);
  const filterCateWise = React.useMemo(() => {
    debugger;
    if (props?.GroupByData === "CATEGORY") {
      const uniqueDeptIds: string[] = [];
      ssdata?.forEach((item) => {
        if (!uniqueDeptIds?.includes(item.department_name)) {
          uniqueDeptIds?.push(item.department_name);
        }
      });
      return uniqueDeptIds;
    } else {
      return [];
    }
  }, [ssdata, props.GroupByData]);
  const countCategories: Record<string, number> = filterCateWise?.reduce(
    (acc, tab) => {
      const totalCount = ssdata?.filter(
        (num) => num?.department_name === tab,
      )?.length;

      acc[tab] = totalCount;
      return acc;
    },
    {} as Record<string, number>,
  );
  React.useEffect(() => {
    if (filterCateWise && filterCateWise?.length > 0) {
      setResTabValue(filterCateWise[0]?.toString());
    }
  }, [filterCateWise, props.GroupByData]);
  const CategoryTabs = filterCateWise?.map((x, index) => (
    <Tab
      key={x}
      disableIndicator
      variant="soft"
      value={x}
      sx={{
        flex: "none",
        scrollSnapAlign: "start",
        //order: item.sequence
      }}
    >
      {x} ({countCategories[x]})
    </Tab>
  ));
  const pLink = {
    textAlign: "left",
    backgroundColor: "transparent",
    margin: 0,
    padding: 0,
    border: "none",
    cursor: "pointer",
    userSelect: "none",
  };
  const tabViewNav: SxProps = {
    background: "#ffffff",
    color: " #06b6d4",
    //width: "1rem",
    boxShadow:
      "0 3px 1px -2px rgba(0, 0, 0, 0.2), 0 2px 2px 0 rgba(0, 0, 0, 0.14), 0 1px 5px 0 rgba(0, 0, 0, 0.12)",
    borderRadius: 0,
    ...pLink,
    minWidth: "20px",
    width: "20px",
  };
  const tabSx = {
    overflowX: "auto",
    overflowY: "hidden",
    scrollBehavior: "smooth",
    scrollbarWidth: "none",
    overscrollBehavior: "contain auto",
    position: "relative",
    width: "100%",
  };
  const [isTabOverflow, setIsTabOverflow] = React.useState<boolean | null>(
    false,
  );

  const counts: Record<string, number> = resultEntryTabs.reduce(
    (acc, tab) => {
      const totalCount =
        ssdata?.filter(
          (x) => x.pending_status?.toUpperCase() === tab?.value?.toUpperCase(),
        )?.length || 0;
      acc[tab.value] = totalCount;
      return acc;
    },
    {} as Record<string, number>,
  );

  React.useEffect(() => {
    if (props.GroupByData === "CATEGORY") {
      if (
        props.cateFiltData !== "All Category" &&
        props.cateFiltData !== null
      ) {
        setResTabValue(props?.cateFiltData as string);
      } else {
        setResTabValue(ssdata[0]?.department_name);
      }
    }
  }, [props.GroupByData, props.cateFiltData]);
  const groupedData = groupBy(filterCateWise, "CATEGORY");

  console.log("GroupByData--", setUpData);
  return (
    <FormProvider {...formMethods}>
      <Grid container sx={containerSpacing2CSS}>
        <Grid xs={12}>
          {props?.GroupByData === "APPROVAL_STATUS" && (
            <Tabs
              variant="outlined"
              aria-label="Pricing plan"
              sx={{
                // width: 343,
                borderRadius: "lg",
                boxShadow: "sm",
                overflow: "auto",
              }}
              onChange={(event, index) => {
                setResTabValue(index as string);
                props?.handleTabChange &&
                  props?.handleTabChange(index as string);
              }}
              value={resTabValue}
            >
              <TabList
                disableUnderline
                tabFlex={1}
                sx={{
                  [`& .${tabClasses.root}`]: {
                    fontSize: "sm",
                    fontWeight: "lg",
                    [`&[aria-selected="true"]`]: {
                      color: "primary.500",
                      bgcolor: "background.surface",
                    },
                    [`&.${tabClasses.focusVisible}`]: {
                      outlineOffset: "-4px",
                    },
                  },
                }}
              >
                {resultEntryTabs.map((tab, index) => (
                  <Tab
                    key={index}
                    disableIndicator
                    variant="soft"
                    value={tab.value}
                    sx={{
                      flexGrow: 1,
                    }}
                  >
                    {tab.label == "Pending" ? (
                      <CheckboxRF
                        name="chk_check_all_pending"
                        disabled={tab?.label == "Pending" ? false : true}
                      />
                    ) : tab.label == "Approved" ? (
                      <CheckboxRF
                        name="chk_check_all_approved"
                        disabled={tab?.label == "Approved" ? false : true}
                      />
                    ) : tab.label == "Disapproved" ? (
                      <CheckboxRF
                        name="chk_check_all_disapproved"
                        disabled={tab?.label == "Disapproved" ? false : true}
                      />
                    ) : tab.label == "Hold" ? (
                      <CheckboxRF
                        name="chk_check_all_hold"
                        disabled={tab?.label === "Hold" ? false : true}
                      />
                    ) : (
                      ""
                    )}{" "}
                    {`${tab.label} (${counts[tab.value]})`}
                  </Tab>
                ))}
              </TabList>
              {/* {MammofilteredData && (
                <Dms_radiology_mammogram_test_seg
                  Filterdata={MammofilteredData}
                  ref={IInvMammoDataRef}
                   billingNo={props?.billingNo}
                  patientIds={props?.patientIds}
                />
              )} */}
              {usgData && (
                <Dms_radiology_test_result_entry_usg_segment
                  edit={props?.edit}
                  usgSampleData={usgData}
                  ref={usgDataRef}
                  billingNo={props?.billingNo}
                  patientIds={props?.patientIds}
                  header_ref_id={props?.header_ref_id}
                  chkCheckboxValue={chkCheckboxValue}
                />
              )}
              {ctScanData && (
                <Dms_radiology_test_result_entry_ct_scan_segment
                  ctSampleData={ctScanData}
                  edit={props?.edit}
                  ref={ctScanDataRef}
                  billingNo={props?.billingNo}
                  header_ref_id={props?.header_ref_id}
                  patientIds={props?.patientIds}
                  chkCheckboxValue={chkCheckboxValue}
                />
              )}
              {textData && (
                <Dms_radiology_test_result_entry_text_segment
                  textSampleData={textData}
                  edit={props?.edit}
                  ref={textDataRef}
                  billingNo={props?.billingNo}
                  patientIds={props?.patientIds}
                  header_ref_id={props?.header_ref_id}
                  chkCheckboxValue={chkCheckboxValue}
                />
              )}
              {mriData && (
                <Dms_radiology_test_result_entry_mri_segment
                  mriSampleData={mriData}
                  edit={props?.edit}
                  ref={mriDataRef}
                  billingNo={props?.billingNo}
                  patientIds={props?.patientIds}
                  header_ref_id={props?.header_ref_id}
                  chkCheckboxValue={chkCheckboxValue}
                />
              )}
              {xRayData && (
                <Dms_radiology_test_result_entry_xray_segment
                  xraySampleData={xRayData}
                  edit={props?.edit}
                  ref={xrayDataRef}
                  billingNo={props?.billingNo}
                  patientIds={props?.patientIds}
                  header_ref_id={props?.header_ref_id}
                  chkCheckboxValue={chkCheckboxValue}
                />
              )}

              {echoData && (
                <Dms_radiology_echo_test_seg
                  filterData={echoData}
                  edit={props?.edit}
                  ref={echoDataRef}
                  billingNo={props?.billingNo}
                  patientIds={props?.patientIds}
                  patientDetails={props?.patientDetail}
                  chkCheckboxValue={chkCheckboxValue}
                />
              )}
            </Tabs>
          )}
        </Grid>

        {props?.GroupByData === "CATEGORY" && (
          <Grid container sx={containerSpacing2CSS} xs={12}>
            <Grid xs={12} sm={5}>
              <Stack
                direction={"column"}
                sx={{
                  display: "flex",
                }}
              >
                <FormLabelAT>Print With Heading</FormLabelAT>
                <SwitchRF
                  sx={{ display: "flex", alignSelf: "start" }}
                  size="sm"
                  name="swt_print_with_heading"
                  startDecorator={"Inactive"}
                  endDecorator={"Active"}
                />
              </Stack>
            </Grid>
            <Grid xs={10} sm={5}>
              <Stack
                direction={"column"}
                sx={{
                  display: "flex",
                }}
              >
                <FormLabelAT>Attached Digital Signature</FormLabelAT>
                <SwitchRF
                  sx={{ display: "flex", alignSelf: "start" }}
                  size="sm"
                  name="swt_attached_digital_signature"
                  startDecorator={"Inactive"}
                  endDecorator={"Active"}
                />
              </Stack>
            </Grid>
            <Grid
              xs={2}
              sm={2}
              sx={{
                alignItems: "flex-end",
                display: "flex",
                justifyContent: "flex-end",
              }}
            >
              <ButtonGroup
                size="sm"
                ref={anchorRef}
                variant="soft"
                color="primary"
                aria-label="split button"
              >
                <Tooltip arrow title={options[selectedIndex].tooltip}>
                  <Button
                    // sx={{
                    //   flex: "1 1 auto",
                    // }}
                    onClick={() => handleOnClick}
                    startDecorator={options[selectedIndex].icon}
                  >
                    {options[selectedIndex].label}
                  </Button>
                </Tooltip>
                <IconButton
                  sx={{
                    "--IconButton-size": "1.65rem",
                  }}
                  color="primary"
                  aria-controls={Buttonopen ? "split-button-menu" : undefined}
                  aria-expanded={Buttonopen ? "true" : undefined}
                  aria-label="select merge strategy"
                  aria-haspopup="menu"
                  onMouseDown={() => {
                    actionRef.current = () => setButtonOpen(!Buttonopen);
                  }}
                  onKeyDown={() => {
                    actionRef.current = () => setButtonOpen(!Buttonopen);
                  }}
                  onClick={() => {
                    actionRef.current?.();
                  }}
                >
                  <ArrowDropDownIcon sx={{ ...iconSize_15px }} />
                </IconButton>
              </ButtonGroup>
              <Menu
                open={Buttonopen}
                onClose={() => setButtonOpen(false)}
                anchorEl={anchorRef.current}
                size="sm"
              >
                {options.map((option, index) => (
                  // <Tooltip arrow title={options[selectedIndex].tooltip}>
                  <MenuItem
                    key={option.code}
                    selected={index === selectedIndex}
                    onClick={(event) => handleMenuItemClick(event, index)}
                  >
                    <ListItemDecorator>{option.icon}</ListItemDecorator>{" "}
                    {option.label}
                  </MenuItem>
                  // </Tooltip>
                ))}
              </Menu>
            </Grid>

            <Grid xs={12}>
              <Box>
                <Stack
                  sx={{
                    flexDirection: "row",
                    overflow: "hidden",
                    position: "relative",
                    width: "100%",
                  }}
                >
                  {isTabOverflow && (
                    <IconButton
                      size="sm"
                      sx={{
                        left: "0",
                        ...tabViewNav,
                        padding: 0,
                      }}
                      onClick={() => {
                        if (tabListRef.current) {
                          tabListRef.current.scrollLeft -= 300;
                        }
                      }}
                    >
                      <ChevronLeftIcon fontSize="small"></ChevronLeftIcon>
                    </IconButton>
                  )}
                  <Tabs
                    variant="outlined"
                    aria-label="Pricing plan"
                    // sx={{
                    //   width: "calc(100 % - 1px)",
                    //   borderRadius: "lg",
                    //   boxShadow: "sm",
                    //   overflow: "auto",
                    // }}
                    sx={{
                      ...tabSx,
                      display: "flex",
                      justifyContent: "space-between",
                    }}
                    slotProps={{ root: { ref: tabListRef } }}
                    onChange={(event, index) => {
                      setResTabValue(index as string);
                    }}
                    value={resTabValue}
                  >
                    <TabList disableUnderline tabFlex={1} sx={TabBackColor}>
                      {CategoryTabs}
                    </TabList>
                    {usgData && (
                      <Dms_radiology_test_result_entry_usg_segment
                        edit={props?.edit}
                        usgSampleData={usgData}
                        ref={usgDataRef}
                        billingNo={props?.billingNo}
                        patientIds={props?.patientIds}
                        header_ref_id={props?.header_ref_id}
                        chkCheckboxValue={chkCheckboxValue}
                      />
                    )}
                    {ctScanData && (
                      <Dms_radiology_test_result_entry_ct_scan_segment
                        ctSampleData={ctScanData}
                        edit={props?.edit}
                        ref={ctScanDataRef}
                        billingNo={props?.billingNo}
                        patientIds={props?.patientIds}
                        header_ref_id={props?.header_ref_id}
                        chkCheckboxValue={chkCheckboxValue}
                      />
                    )}
                    {textData && (
                      <Dms_radiology_test_result_entry_text_segment
                        textSampleData={textData}
                        edit={props?.edit}
                        ref={textDataRef}
                        billingNo={props?.billingNo}
                        patientIds={props?.patientIds}
                        header_ref_id={props?.header_ref_id}
                        chkCheckboxValue={chkCheckboxValue}
                      />
                    )}
                    {mriData && (
                      <Dms_radiology_test_result_entry_mri_segment
                        mriSampleData={mriData}
                        edit={props?.edit}
                        ref={mriDataRef}
                        billingNo={props?.billingNo}
                        patientIds={props?.patientIds}
                        header_ref_id={props?.header_ref_id}
                        chkCheckboxValue={chkCheckboxValue}
                      />
                    )}
                    {xRayData && (
                      <Dms_radiology_test_result_entry_xray_segment
                        xraySampleData={xRayData}
                        edit={props?.edit}
                        ref={xrayDataRef}
                        billingNo={props?.billingNo}
                        patientIds={props?.patientIds}
                        header_ref_id={props?.header_ref_id}
                        chkCheckboxValue={chkCheckboxValue}
                      />
                    )}

                    {echoData && (
                      <Dms_radiology_echo_test_seg
                        filterData={echoData}
                        edit={props?.edit}
                        ref={echoDataRef}
                        billingNo={props?.billingNo}
                        patientIds={props?.patientIds}
                        patientDetails={props?.patientDetail}
                        chkCheckboxValue={chkCheckboxValue}
                      />
                    )}
                  </Tabs>{" "}
                  {isTabOverflow && (
                    <IconButton
                      size="sm"
                      sx={{
                        right: "0",
                        ...tabViewNav,
                      }}
                      onClick={() => {
                        if (tabListRef.current) {
                          tabListRef.current.scrollLeft += 300;
                        }
                      }}
                    >
                      <ChevronRightIcon fontSize="small"></ChevronRightIcon>
                    </IconButton>
                  )}
                </Stack>
              </Box>
            </Grid>
          </Grid>
        )}
      </Grid>
    </FormProvider>
  );
};
export default React.memo(Dms_radiology_test_result_investigation_tabs_seg);
Dms_radiology_test_result_investigation_tabs_seg.displayName =
  "Dms_radiology_test_result_investigation_tabs_seg";
