"use client";
import {
  Avatar,
  Box,
  Grid,
  List,
  ListDivider,
  ListItem,
  ListItemButton,
  ListItemContent,
  ListItemDecorator,
  Stack,
  Typography,
  Option,
  Button,
  IconButton,
  Chip,
  Checkbox,
  Sheet,
  Tooltip,
  Link,
  ToggleButtonGroup,
} from "@mui/joy";
import { deepOrange } from "@mui/material/colors";
import { AV_flipUpMap } from "@acutech_utils/AnimationVariant";
import InfoIcon from "@mui/icons-material/Info";
import * as React from "react";
import { Backdrop } from "@mui/material";
import { FormProvider, useForm } from "react-hook-form";
import { Components, Virtuoso } from "react-virtuoso";
import { AnimatePresence, motion } from "framer-motion";
import { AV_FadeInOut } from "@acutech_utils/AnimationVariant";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import InputRF from "@acutech_lib/InputRF";
import SelectRF from "@acutech_lib/SelectRF";
import SearchIcon from "@mui/icons-material/Search";
import ClearAllIcon from "@mui/icons-material/ClearAll";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import AccordionGroup, { AccordionGroupProps } from "@mui/joy/AccordionGroup";
import Accordion from "@mui/joy/Accordion";
import AccordionDetails from "@mui/joy/AccordionDetails";
import AccordionSummary from "@mui/joy/AccordionSummary";
import Dms_pathology_test_result_nav_tabs_seg from "./dms_pathology_test_result_nav_tabs_seg";
import FilterAltIcon from "@mui/icons-material/FilterAlt";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import {
  GlobalDateFormat,
  isParseDateFormatter,
} from "@acutech_utils/appConstants";
import ToggleButtonGroupRF from "@acutech_lib/ToggleButtonGroupRF";
import Dms_info_floating_seg from "./dms_info_floating_seg";
import {
  IFloadingRefs,
  INavigatorData,
  IPathoNavigatorTabDetails,
} from "./Idms_pathology_test_result_entry_sec";
import {
  GetPathologyIPDPatientEP,
  GetPathologyOPDPatientEP,
  GetPatientSavingStatusResultEP,
} from "@acutech_WEP_FORMS/DMS/dms_patient_test_resultWEB/dms_patient_test_resultWEB";
import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { GetPathologyTestCategoriesEP } from "@acutech_WEP_GLOBAL/DMS/dms_test_categoriesWEB/dms_test_categoriesWEB";
import { GetGetPathologistEP } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/ems_employeesWEB";
import DateTimePickerRF from "@acutech_lib/DateTimePickerRF";
import { RefreshSharp } from "@mui/icons-material";
import { GetStatusValueEP } from "@acutech_WEP_GLOBAL/SYM/SYM_StatusWEB/SYM_StatusWEB";
import { format } from "date-fns";
import PatientChipAT from "@acutech_lib/PatientChipAT";
import { toast } from "react-toastify";
import { IGetProfileValuesEP } from "@acutech_WEP_GLOBAL/SYM/sym_profilesWEB/Isym_profilesWEB";
import SwitchRF from "@acutech_lib/SwitchRF";
interface INavDefaultData {
  txt_search_key: string;
  ddl_status: boolean;
  dt_from_date: Date | null;
  dt_to_date: Date | null;
  ddl_category: string[];
  ddl_entry_status: string[];
  ddl_result_status: string[];
  tgl_check_all: string;
  swt_filter_type: boolean;
}
const initValues: INavDefaultData = {
  txt_search_key: "",
  ddl_status: true,
  swt_filter_type: false,
  dt_from_date: new Date(
    new Date().getFullYear(),
    new Date().getMonth(),
    new Date().getDate() - 6,
    0,
    1,
    0,
    0,
  ),
  dt_to_date: new Date(),
  tgl_check_all: "",
  ddl_category: [],
  ddl_entry_status: [],
  ddl_result_status: [],
};
type MUIComponentsListProps = {
  style?: React.CSSProperties;
  children: React.ReactNode;
};
interface IProp {
  tab_pathology_navigator_list?: IPathoNavigatorTabDetails;
  isNavLoad: boolean;

  profileValue: IGetProfileValuesEP | undefined;
  navClickShowback: (
    testType: string,
    age: string,
    gender: string,
    patient_name: string,
    temp_bill: string,
    bill_date: string,
    bill_no: string,
    patient_admission_number: string,
  ) => void;
  billingNo: {
    billing_num: string | number | null;
    bill_type: string | null;
    billing_header_no: string | number | null;
    billing_date: string | null;
    patient_test_result_id: string | null | number;
  };
}
const MUIComponentsList = ({
  ref: listRef,
  style,
  children,
}: MUIComponentsListProps & {
  ref: React.RefObject<HTMLDivElement>;
}) => {
  return (
    <List
      size="sm"
      style={{ padding: 0, ...style, margin: 0 } as React.CSSProperties}
      sx={{ "--ListItemDecorator-size": "56px" }}
      component="div"
      ref={listRef}
    >
      {children}
    </List>
  );
};

MUIComponentsList.displayName = "MUIComponentsList";
const MUIComponents = {
  List: MUIComponentsList,

  Item: ({ children, ...props }) => {
    return (
      <React.Fragment>
        <ListItem
          component="div"
          {...props}
          style={{ margin: 0, paddingBlock: 0 }}
        >
          <ListItemButton sx={{ margin: 0, paddingBlock: 0 }}>
            {children}
          </ListItemButton>
        </ListItem>
        <ListDivider sx={{ marginBlock: 0 }} inset={"gutter"} />
      </React.Fragment>
    );
  },

  // Group: ({ children, style, ...props }) => {
  //     return (
  //         <ListSubheader
  //             component="div"
  //             {...props}
  //             style={{
  //                 ...style,
  //                 backgroundColor: 'var(--ifm-color-content-inverse)',
  //                 margin: 0,
  //             }}
  //         >
  //             {children}
  //         </ListSubheader>
  //     )
  // },
} as Components;
const Dms_pathology_test_result_navigator_seg = ({
  ref,
  ...props
}: IProp & {
  ref: React.RefObject<unknown>;
}) => {
  const columns = props.tab_pathology_navigator_list?.columns;
  const [page, setPage] = React.useState(0);
  const router = useRouter();
  const [segmentProperties, setSegmentProperty] = React.useState({
    navFlag: "LOADED",
    navLabel: "Searching..",
    forceKey: +new Date(),
  });
  const formMethods = useForm({
    mode: "onBlur",
    defaultValues: initValues,
  });
  const {
    getValues,
    reset,
    handleSubmit,
    watch,
    setValue,
    control,
    register,

    formState: { isValid: fromIsValid },
  } = formMethods;
  const chipVarCol: (arg0: string) => {} = (txt_status: string) => {
    switch (txt_status) {
      case "Pending":
        return { variant: "outlined", color: "primary" };
      case "Approved":
        return { variant: "outlined", color: "success" };
      case "Disapproved":
        return { variant: "outlined", color: "danger" };
      default:
        return { variant: "outlined", color: "neutral" };
    }
  };
  const [selectedIndex, setSelectedIndex] = React.useState({
    Index: "",
  });

  console.log("billingNo--", props?.billingNo);
  const entrySatus = [
    { value: "Saved", label: "Saved" },
    { value: "Not Saved", label: "Not Saved" },
  ];
  const resultEntry = [
    { value: "Pending", label: "Pending" },
    { value: "Approved", label: "Approved" },
    { value: "Disapproved", label: "Disapproved" },
  ];

  const [tabValue, setTabValue] = React.useState<string>("OPD");
  const {
    isLoading: isnavigatorIPDListsLoading,
    error: navigatorIPDListserror,
    data: navigatorIPDLists,
    isFetching: isnavigatorIPDListsFetching,
    isError: isNavigatorIPDListsError,
    refetch: navigatorIPDListsref,
  } = useQuery({
    queryKey: ["pathology_test_result_entry_nav"],
    refetchOnWindowFocus: false,
    enabled: tabValue === "IPD",
    queryFn: async () => {
      let vValues = getValues();
      return await GetPathologyIPDPatientEP(
        allData ?? "",
        allData === "ALL"
          ? ""
          : vValues?.dt_from_date
            ? format(vValues?.dt_from_date as Date, "yyyy-MM-dd HH:mm:ss")
            : "",
        allData === "ALL"
          ? ""
          : vValues?.dt_to_date
            ? format(vValues?.dt_to_date as Date, "yyyy-MM-dd HH:mm:ss")
            : "",
        vValues?.txt_search_key,
        vValues?.ddl_entry_status.toString(),
        vValues?.ddl_result_status.toString(),
        props?.profileValue?.profile_defind_value ?? "",
        4,

        vValues?.ddl_category?.toString(),
        0,
        0,
        vValues?.ddl_status,
      );
    },
  });

  const {
    isLoading: isnavigatorOPDListsLoading,
    error: navigatorOPDListserror,
    data: navigatorOPDLists,
    isFetching: isnavigatorOPDListsFetching,
    isError: isnavigatorOPDListsError,
    refetch: navigatorOPDListsref,
  } = useQuery({
    queryKey: [
      "pathology_test_result_entry_nav",
      props?.profileValue?.profile_defind_value,
    ],
    enabled: tabValue === "OPD",
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let vValues = getValues();
      return await GetPathologyOPDPatientEP(
        allData ?? "",
        allData === "ALL"
          ? ""
          : vValues?.dt_from_date
            ? format(vValues?.dt_from_date as Date, "yyyy-MM-dd HH:mm:ss")
            : "",
        allData === "ALL"
          ? ""
          : vValues?.dt_to_date
            ? format(vValues?.dt_to_date as Date, "yyyy-MM-dd HH:mm:ss")
            : "",
        vValues?.txt_search_key,
        vValues?.ddl_entry_status.toString(),
        vValues?.ddl_result_status.toString(),
        props?.profileValue?.profile_defind_value ?? "",
        4,

        vValues?.ddl_category?.toString(),
        0,
        0,
        vValues?.ddl_status,
      );
    },
  });

  const {
    isLoading: isCategoryLoading,
    error: CategoryListserror,
    data: CategoryLists,
    isFetching: isCategoryFetching,
    isError: isCategoryError,
    refetch: Categoryref,
  } = useQuery({
    queryKey: ["pathology_test_result_entry_CategoryLists"],

    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetPathologyTestCategoriesEP("", 4, 0, "", true);
    },
  });

  const [clickInfo, setClickInfo] = React.useState<{
    isPopper: boolean;
    removeIndex: number;
    referenceElement: EventTarget | null;
    bill_header_id: number;
    temp_bill: string;
  }>({
    isPopper: false,
    removeIndex: 0,
    referenceElement: null,
    bill_header_id: 0,
    temp_bill: "",
  });
  const {
    isLoading: savedStatusLoading,
    error: savedStatusError,
    data: savedStatus,
    isFetching: isSavedStatusFetching,
    isError: isSavedStatusError,
    refetch: savedStatusref,
  } = useQuery({
    queryKey: [
      "pathology_test_result_PatientSavingStatusResult",
      clickInfo?.bill_header_id,
      clickInfo?.temp_bill,
    ],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetPatientSavingStatusResultEP(
        "",
        Number(clickInfo?.bill_header_id),
        tabValue === "IPD" ? clickInfo?.temp_bill : "",
        true,
      );
    },
  });

  const departmentData = CategoryLists?.data ?? [];
  React.useEffect(() => {
    if (
      (tabValue === "OPD" && navigatorOPDListserror) ||
      isnavigatorOPDListsFetching
    ) {
      setSegmentProperty((prev) => ({
        ...prev,
        navLabel: "Loading...",
        navFlag: "LOAD",
        forceKey: +new Date(),
      }));
    } else if (
      (tabValue === "IPD" && isnavigatorIPDListsFetching) ||
      navigatorIPDListserror
    ) {
      setSegmentProperty((prev) => ({
        ...prev,
        navLabel: "Loading...",
        navFlag: "LOAD",
        forceKey: +new Date(),
      }));
    } else if (tabValue === "OPD" && isnavigatorOPDListsError) {
      setSegmentProperty((prev) => ({
        ...prev,
        navLabel: `Something Went Wrong`,
        navFlag: "ERROR",
        forceKey: +new Date(),
      }));
    } else if (tabValue === "IPD" && isNavigatorIPDListsError) {
      setSegmentProperty((prev) => ({
        ...prev,
        navLabel: `Something Went Wrong`,
        navFlag: "ERROR",
        forceKey: +new Date(),
      }));
    } else if (tabValue === "OPD" && isnavigatorOPDListsFetching === false) {
      setSegmentProperty((prev) => ({
        ...prev,
        navLabel: `Count : ${
          navigatorOPDLists.data ? navigatorOPDLists.data.length : 0
        }`,
        navFlag: "LOADED",
        forceKey: +new Date(),
      }));
    } else if (tabValue === "IPD" && isnavigatorIPDListsFetching === false) {
      setSegmentProperty((prev) => ({
        ...prev,
        navLabel: `Count : ${
          navigatorIPDLists.data ? navigatorIPDLists.data.length : 0
        }`,
        navFlag: "LOADED",
        forceKey: +new Date(),
      }));
    }
    // setSegmentProperty((prev) => ({ ...prev, navLabel: `Count : ${sponsorlist.data ? sponsorlist.data.length : 0}`, navFlag: "LOADED" }));
  }, [
    isnavigatorOPDListsFetching,
    navigatorOPDListserror,
    navigatorOPDLists,
    navigatorIPDLists,
  ]);
  const {
    isLoading: isPathologistLoading,
    error: Pathologistserror,
    data: PathologistLists,
    isFetching: isPathologistFetching,
    isError: isPathologistError,
    refetch: Pathologistref,
  } = useQuery({
    queryKey: ["pathology_test_result_entry_CategoryLists"],

    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetGetPathologistEP("", 4, true);
    },
  });

  const {
    isLoading: issaveStatusListLoading,
    error: saveStatusListerror,
    data: saveStatusList,
    isFetching: issaveStatusListFetching,
    isError: issaveStatusListError,
    refetch: saveStatusListref,
  } = useQuery({
    queryKey: ["DMS_TEST_RESULT_STATUS"],

    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetStatusValueEP("DMS_TEST_RESULT_STATUS");
    },
  });

  const {
    isLoading: isapprovalStatusListLoading,
    error: approvalStatusListerror,
    data: approvalStatusList,
    isFetching: isapprovalStatusListFetching,
    isError: isapprovalStatusListError,
    refetch: approvalStatusListref,
  } = useQuery({
    queryKey: ["DMS_PATIENT_TEST_RESULT_STATUS"],

    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetStatusValueEP("DMS_PATIENT_TEST_RESULT_STATUS");
    },
  });

  // const {
  //   isLoading: isapprovalStatusListLoading,
  //   error: approvalStatusListerror,
  //   data: approvalStatusList,
  //   isFetching: isapprovalStatusListFetching,
  //   isError: isapprovalStatusListError,
  //   refetch: approvalStatusListref,
  // } = useQuery({
  //   queryKey: ["DMS_PATIENT_TEST_RESULT_STATUS"],

  //   refetchOnWindowFocus: false,
  //   queryFn: async () => {
  //     return await GetStatusValueEP("DMS_PATIENT_TEST_RESULT_STATUS");
  //   },
  // });

  React.useEffect(() => {
    if (props?.profileValue?.profile_defind_value !== "") {
      navigatorIPDListsref();
      navigatorOPDListsref();
    }
  }, [props?.profileValue?.profile_defind_value]);

  const navigatorList = [
    {
      requisition_no: "005359	",
      registration_no: "005359",
      test_result_id: 1,
      bill_type: "IPD",
      from_date: "10-10-2024",
      test_name: "Stool Test",

      to_date: "20-10-2024",
      equipment_no: " DF101",
      casuality_no: "00120",
      category: "pathology",
      entry_status: "saved",
      result_entry: "Pending",
      serial_no: "7592462",
      bill_date_time: "2024-11-05T13:15:30Z",
      temp_bill: "005472/1/9",
      addmission_no: "00123",
      patients_name: "Mr.Aman Kumar Sinha",
      age: "28y 06m 17d",
      gender: "Male",
      equipment_name: "ECG Machine",
      equipment_model_no: "8387218",
      requisition_date: "11-10-2024",
      manufacturer: "Poly Medicure. 3.7. Medical Equipment",
      opd_bill_no: "OP/07552/23-24",
    },
    {
      requisition_no: "005356",
      registration_no: "005356",
      test_result_id: 2,
      bill_type: "IPD",
      from_date: "10-10-2024",
      test_name: "RBC1",
      to_date: "20-10-2024",
      equipment_no: "DF0O1",
      casuality_no: "00121",
      category: "pathology",
      entry_status: "saved",
      result_entry: "Pending",
      serial_no: "7592462",
      bill_date_time: "2024-11-05T13:15:30Z",
      temp_bill: "005282/1/23",
      addmission_no: "00123",
      patients_name: "Mr.Naman Kumar Sinha",
      age: "22y 01m 17d",
      gender: "Male",
      equipment_name: "ECG Machine",
      equipment_model_no: "8387218",
      requisition_date: "11-10-2024",
      manufacturer: "Poly Medicure. 3.7. Medical Equipment",
      opd_bill_no: "OP/07547/23-24",
    },
    {
      requisition_no: "005101",
      registration_no: "005101",
      test_result_id: 3,
      bill_type: "IPD",
      from_date: "10-10-2024",
      test_name: "CBC",
      to_date: "20-10-2024",
      equipment_no: "DF002",
      casuality_no: "00122",
      category: "pathology",
      entry_status: "saved",
      result_entry: "Pending",
      serial_no: "7592462",
      bill_date_time: "2024-11-05T13:15:30Z",
      temp_bill: "001220/1/1",
      addmission_no: "00123",
      patients_name: "Mr.Chaman Kumar Sinha",
      opd_bill_no: "OP/07546/23-24",
      age: "71y 07m 17d",
      gender: "Male",
      equipment_name: "ECG Machine",
      equipment_model_no: "8387218",
      requisition_date: "11-10-2024",
      manufacturer: "Meril. 3.7. Medical Equipment",
    },
    {
      requisition_no: "005355",
      registration_no: "005355",
      test_result_id: 3,
      bill_type: "OPD",
      from_date: "10-10-2024",
      test_name: "CBC",
      opd_bill_no: "OP/07545/23-24",
      to_date: "20-10-2024",
      equipment_no: " DF102",
      casuality_no: "00123",
      category: "pathology",
      entry_status: "saved",
      result_entry: "Pending",
      serial_no: "7592462",
      bill_date_time: "2024-11-05T13:15:30Z",
      temp_bill: "005360/1/3",
      addmission_no: "00123",
      patients_name: "Mr.Vinod Kumar Sinha",
      age: "38y 06m 17d",
      gender: "Male",
      equipment_name: "ECG Machine",
      equipment_model_no: "8387218",
      requisition_date: "11-10-2024",
      manufacturer: "Meril. 3.7. Medical Equipment",
    },
    {
      requisition_no: "005354	",
      registration_no: "005354",
      test_result_id: 4,
      opd_bill_no: "OP/07544/23-24",
      bill_type: "OPD",
      from_date: "10-10-2024",
      test_name: "CBC",
      to_date: "20-10-2024",
      equipment_no: "HF003",
      casuality_no: "00124",
      category: "pathology",
      entry_status: "saved",
      result_entry: "Approved",
      serial_no: "7592462",
      bill_date_time: "2024-11-05T13:15:30Z",
      temp_bill: "005360/1/1",
      addmission_no: "00123",
      patients_name: "Mr.Rohit Singh Bisht",
      age: "58y 06m 17d",
      gender: "Male",
      equipment_name: "ECG Machine",
      equipment_model_no: "8387218",
      requisition_date: "11-10-2024",
      manufacturer: "Meril. 3.7. Medical Equipment",
    },
    {
      requisition_no: "005350",
      registration_no: "005359",
      test_result_id: 5,
      opd_bill_no: "OP/07541/23-24",
      bill_type: "Casualty",
      from_date: "10-10-2024",
      test_name: "CBC",
      to_date: "20-10-2024",
      equipment_no: " DF108",
      casuality_no: "00125",
      category: "pathology",
      entry_status: "saved",
      result_entry: "Approved",
      serial_no: "7592462",
      bill_date_time: "2024-11-05T13:15:30Z",
      temp_bill: "005346/1/1",
      addmission_no: "00123",
      patients_name: "Mr.Kamal Chandra Joshi",
      age: "50y 06m 17d",
      gender: "Male",
      equipment_name: "ECG Machine",
      equipment_model_no: "8387218",
      requisition_date: "11-10-2024",
      manufacturer: "Medikabazaar. 4.6. Medical Equipment",
    },
    {
      requisition_no: "005330",
      registration_no: "005330",
      test_result_id: 6,
      opd_bill_no: "OP/07518/23-24",
      bill_type: "Casualty",
      from_date: "10-10-2024",
      test_name: "CBC",
      to_date: "20-10-2024",
      equipment_no: " DF151",
      casuality_no: "00126",
      category: "pathology",
      entry_status: "saved",
      result_entry: "Approved",
      serial_no: "7592462",
      bill_date_time: "2024-11-05T13:15:30Z",
      temp_bill: "005473/1/10",
      addmission_no: "00123",
      patients_name: "Mr.Ganesh Rawat",
      age: "21 y",
      gender: "Male",
      equipment_name: "ECG Machine",
      equipment_model_no: "8387218",
      requisition_date: "11-10-2024",
      manufacturer: "Medikabazaar. 4.6. Medical Equipment",
    },
    {
      requisition_no: "005328",
      registration_no: "005359",
      test_result_id: 7,
      opd_bill_no: "OP/07552/23-24",
      bill_type: "Equipment",
      from_date: "10-10-2024",
      test_name: "CBC",
      to_date: "20-10-2024",
      equipment_no: " DF101",
      casuality_no: "00127",
      category: "pathology",
      entry_status: "saved",
      result_entry: "Approved",
      serial_no: "7592462",
      bill_date_time: "2024-11-05T13:15:30Z",
      temp_bill: "005361/1/1",
      addmission_no: "00123",
      patients_name: "Mr.sinha",
      age: "21 y",
      gender: "Male",
      equipment_name: "ECG Machine",
      equipment_model_no: "8387218",
      requisition_date: "11-10-2024",
      manufacturer: "Romsons Group Of Industries. 3.7.",
    },
    {
      requisition_no: "005326",
      registration_no: "005359",
      test_result_id: 8,
      opd_bill_no: "OP/07551/23-24",
      bill_type: "Equipment",
      from_date: "10-10-2024",
      test_name: "CBC",
      to_date: "20-10-2024",
      equipment_no: " DF101",
      casuality_no: "00128",
      category: "pathology",
      entry_status: "saved",
      result_entry: "Approved",
      serial_no: "7592462",
      bill_date_time: "2024-11-05T13:15:30Z",
      temp_bill: "005473/1/1",
      addmission_no: "00123",
      patients_name: "Mr.sinha",
      age: "21 y",
      gender: "Male",
      equipment_name: "ECG Machine",
      equipment_model_no: "8387218",
      requisition_date: "11-10-2024",
      manufacturer: "Romsons Group Of Industries. 3.7.",
    },
    {
      requisition_no: "005330",
      registration_no: "005359",
      test_result_id: 9,
      opd_bill_no: "OP/07521/23-24",
      bill_type: "Equipment",
      from_date: "10-10-2024",
      test_name: "CBC",
      to_date: "20-10-2024",
      equipment_no: " DF101",
      casuality_no: "00121",
      category: "pathology",
      entry_status: "notsaved",
      result_entry: "Disapproved",
      serial_no: "7592462",
      bill_date_time: "2024-11-05T13:15:30Z",
      temp_bill: "005473/1/13",
      addmission_no: "00123",
      patients_name: "Mr.sinha",
      age: "21 y",
      gender: "Male",
      equipment_name: "ECG Machine",
      equipment_model_no: "8387218",
      requisition_date: "11-10-2024",
      manufacturer: "Romsons Group Of Industries. 3.7.",
    },
    {
      requisition_no: "213",
      registration_no: "005359",
      test_result_id: 10,
      opd_bill_no: "OP/07511/23-24",
      bill_type: "Equipment",
      from_date: "10-10-2024",
      test_name: "CBC",
      to_date: "20-10-2024",
      equipment_no: " DF101",
      casuality_no: "00121",
      category: "pathology",
      entry_status: "notsaved",
      result_entry: "Disapproved",
      serial_no: "7592462",
      bill_date_time: "2024-11-05T13:15:30Z",
      temp_bill: "005473/1/12",
      addmission_no: "00123",
      patients_name: "Mr.sinha",
      age: "21 y",
      gender: "Male",
      equipment_name: "ECG Machine",
      equipment_model_no: "8387218",
      requisition_date: "11-10-2024",
      manufacturer: "Romsons Group Of Industries. 3.7.",
    },
    {
      requisition_no: "213",
      registration_no: "005359",
      opd_bill_no: "OP/07122/23-24",
      test_result_id: 11,
      bill_type: "Equipment",
      from_date: "10-10-2024",
      test_name: "CBC",
      to_date: "20-10-2024",
      equipment_no: " DF101",
      casuality_no: "00121",
      category: "Radiology ",
      entry_status: "partial saved",
      result_entry: "Disapproved",
      serial_no: "7592462",
      bill_date_time: "2024-11-05T13:15:30Z",
      temp_bill: "005473/1/10",
      addmission_no: "00123",
      patients_name: "Mr.sinha",
      age: "21 y",
      gender: "Male",
      equipment_name: "ECG Machine",
      equipment_model_no: "8387218",
      requisition_date: "11-10-2024",
      manufacturer: "Alcon. 3.7.",
    },
    {
      requisition_no: "213",
      registration_no: "005359",
      opd_bill_no: "OP/17552/23-24",
      test_result_id: 12,
      bill_type: "Equipment",
      from_date: "10-10-2024",
      test_name: "CBC",
      to_date: "20-10-2024",
      equipment_no: " DF101",
      casuality_no: "00121",
      category: "Radiology ",
      entry_status: "partial saved",
      result_entry: "Disapproved",
      serial_no: "7592462",
      bill_date_time: "2024-11-05T13:15:30Z",
      temp_bill: "005361/1/1",
      addmission_no: "00123",
      patients_name: "Mr.Gupta",
      age: "21 y",
      gender: "Male",
      equipment_name: "Defibrillators",
      equipment_model_no: "8387218",
      requisition_date: "11-10-2024",
      manufacturer: "Alcon. 3.7.",
    },
    {
      requisition_no: "213",
      registration_no: "005359",
      opd_bill_no: "OP/01552/23-24",
      test_result_id: 13,
      bill_type: "OPD",
      from_date: "10-10-2024",
      test_name: "CBC",
      to_date: "20-10-2024",
      equipment_no: " DF101",
      casuality_no: "00121",
      category: "radiology",
      entry_status: "partial saved",
      result_entry: "Disapproved",
      serial_no: "7592462",
      bill_date_time: "2024-11-05T13:15:30Z",
      temp_bill: "005472/1/9",
      addmission_no: "00123",
      patients_name: "Mr.Gupta",
      age: "21 y",
      gender: "Male",
      equipment_name: "Defibrillators",
      equipment_model_no: "8387218",
      requisition_date: "11-10-2024",
      manufacturer: "Alcon. 3.7.",
    },
    {
      requisition_no: "213",
      registration_no: "005359",
      opd_bill_no: "OP/03252/23-24",
      test_result_id: 14,
      bill_type: "IPD",
      from_date: "10-10-2024",
      test_name: "CBC",
      to_date: "20-10-2024",
      equipment_no: " DF101",
      casuality_no: "00121",
      category: "hametology",
      entry_status: "partial saved",
      result_entry: "Disapproved",
      serial_no: "7592462",
      bill_date_time: "2024-11-05T13:15:30Z",
      temp_bill: "005361/1/1",
      addmission_no: "00123",
      patients_name: "Mr.jaiswal",
      age: "21 y",
      gender: "Male",
      equipment_name: "Defibrillators",
      equipment_model_no: "8387218",
      requisition_date: "11-10-2024",
      manufacturer: "Alcon. 3.7.",
    },
    {
      requisition_no: "213",
      registration_no: "005359",
      opd_bill_no: "OP/03352/23-24",
      test_result_id: 15,
      bill_type: "IPD",
      from_date: "10-10-2024",
      test_name: "CBC",
      to_date: "20-10-2024",
      equipment_no: " DF101",
      casuality_no: "00121",
      category: "hametology",
      entry_status: "partial saved",
      result_entry: "Disapproved",
      serial_no: "7592462",
      bill_date_time: "2024-11-05T13:15:30Z",
      temp_bill: "005361/1/1",
      addmission_no: "00123",
      patients_name: "Mr.jaiswal",
      age: "21 y",
      gender: "Male",
      equipment_name: "Defibrillators",
      equipment_model_no: "8387218",
      requisition_date: "11-10-2024",
      manufacturer: "Alcon. 3.7.",
    },
    {
      requisition_no: "213",
      registration_no: "005359",
      opd_bill_no: "OP/17532/23-24",
      test_result_id: 16,
      bill_type: "OPD",
      from_date: "10-10-2024",
      test_name: "CBC",
      to_date: "20-10-2024",
      equipment_no: " DF101",
      casuality_no: "00121",
      category: "hametology",
      entry_status: "partial saved",
      result_entry: "Disapproved",
      serial_no: "7592462",
      bill_date_time: "2024-11-05T13:15:30Z",
      temp_bill: "005361/1/1",
      addmission_no: "00123",
      patients_name: "Mr.jaiswal",
      age: "21 y",
      gender: "Male",
      equipment_name: "Defibrillators",
      equipment_model_no: "8387218",
      requisition_date: "11-10-2024",
      manufacturer: "Poly Medicure. 3.7. Medical Equipment",
    },
  ];

  const tabValueCallback = React.useCallback((tabValue: string) => {
    setTabValue(tabValue);
  }, []);
  const [clickFilter, setClickFilter] = React.useState(false);
  const allData = watch("swt_filter_type") === true ? "ALL" : "BETWEEN";

  const [clickInfoId, setClickInfoId] = React.useState<IFloadingRefs>();
  const handleClickInfoCallback = React.useCallback((refid: IFloadingRefs) => {
    setClickInfoId(refid);
  }, []);

  const handleOnSearch = () => {
    const vValue = getValues();
    if (allData === "ALL" && vValue?.txt_search_key?.length < 3) {
      toast.error("Please Enter Minimum 3 Characters");
    } else if (tabValue === "OPD") {
      navigatorOPDListsref();
    } else if (tabValue === "IPD") {
      navigatorIPDListsref();
    }
  };
  const vValue = getValues();
  console.log("vvv", allData === "ALL" && vValue?.txt_search_key?.length < 4);
  const handleOnClearClick = () => {
    reset({ ...initValues });
    navigatorIPDListsref();
    navigatorOPDListsref();
  };

  React.useImperativeHandle(
    ref,
    () => ({
      refresh: async () => {
        navigatorIPDListsref();
        navigatorOPDListsref();
      },
    }),
    [navigatorIPDListsref, navigatorOPDListsref],
  );

  const handleOnEdit = React.useCallback(
    (data: INavigatorData) => {
      router.push(
        `/DMS/dms_patient_test_result_pathology?billing_number=${data?.billing_number}&bill_type=${tabValue}&billing_header_id=${data?.billing_header_id}&billing_date=${data?.billing_date}&patient_test_result_id=${data?.patient_test_result_id}`,
      );

      props.navClickShowback(
        tabValue,
        data?.age,
        data?.gender,
        data?.patient_name,
        data?.billing_number,
        data?.billing_date,
        data?.opd_bill_no ?? "",
        data?.patient_admission_number ?? "",
      );
    },
    [
      router,
      // props.patientsIdsCallback,
      props.navClickShowback,

      tabValue,
    ],
  );

  React.useEffect(() => {
    if (
      props?.billingNo &&
      props?.billingNo?.billing_num !== null &&
      props?.billingNo?.billing_num !== "" &&
      props?.billingNo?.bill_type &&
      props?.billingNo?.bill_type !== null &&
      navigatorOPDLists?.data &&
      navigatorIPDLists?.data
    ) {
      const fData =
        props?.billingNo?.bill_type === "OPD"
          ? navigatorOPDLists?.data?.find(
              (x: { billing_number: string }) =>
                x?.billing_number === props?.billingNo?.billing_num,
            )
          : props?.billingNo?.bill_type === "IPD"
            ? navigatorIPDLists?.data?.find(
                (x: { billing_number: string }) =>
                  x?.billing_number === props?.billingNo?.billing_num,
              )
            : {};
      setSelectedIndex({ Index: props?.billingNo?.billing_num?.toString() });
      // handleOnEditData(fData);
    } else {
      setSelectedIndex({ Index: "" });
    }
  }, [
    props?.billingNo,
    // handleOnEditData,
    navigatorOPDLists?.data,
    navigatorIPDLists?.data,
  ]);
  // React.useEffect(() => {
  //   if (tabValue === "OPD" && navigatorOPDLists?.action == "info") {
  //     toast.info(navigatorOPDLists?.title ?? "");
  //   } else if (tabValue === "IPD" && navigatorIPDLists?.action == "info") {
  //     toast.info(navigatorIPDLists?.title ?? "");
  //   }
  // }, [navigatorOPDLists, navigatorIPDLists, tabValue]);

  const [clickInfoData, setClickInfoData] = React.useState("");
  const handlOnInfoClose = () => {
    setClickInfo({
      ...clickInfo,
      isPopper: false,
      removeIndex: 0,
      referenceElement: null,
      bill_header_id: 0,
      temp_bill: "",
    });
  };

  const navFloatInfo = clickInfo.isPopper && (
    <React.Fragment>
      <Dms_info_floating_seg
        clickInfoData={clickInfoData}
        clickInfo={clickInfo}
        handleClickInfoCallback={handleClickInfoCallback}
        handlOnInfoClose={handlOnInfoClose}
        navigatorList={savedStatus?.data}
        billing_number={clickInfo?.temp_bill}
        isLoading={savedStatusLoading}
        NavData={
          tabValue === "OPD"
            ? (navigatorOPDLists?.data ?? [])
            : tabValue === "IPD"
              ? (navigatorIPDLists?.data ?? [])
              : navigatorList
        }
      />
    </React.Fragment>
  );
  return (
    <FormProvider {...formMethods}>
      <Stack sx={{ flexDirection: "column", flexGrow: 1, height: "100%" }}>
        <Box
          sx={{
            borderRadius: "sm",
            background: "#d0ecf4",
            px: 0.5,
            py: 0.45,
          }}
          about="Nav Header"
        >
          <Stack sx={{ flexDirection: "row", justifyContent: "space-between" }}>
            <Typography level="title-sm" color="primary">
              Navigator
            </Typography>
            <AnimatePresence mode="wait">
              <Typography
                component={motion.p}
                initial="enter"
                animate="center"
                exit="exit"
                level="title-sm"
                key={segmentProperties.forceKey}
                variants={AV_FadeInOut}
                color={
                  segmentProperties.navFlag === "ERROR" ? "danger" : "neutral"
                }
              >
                {segmentProperties.navLabel}
              </Typography>
            </AnimatePresence>
          </Stack>
          {columns?.tabs_test_types.column_visibility && (
            <Dms_pathology_test_result_nav_tabs_seg
              tabValueCallback={tabValueCallback}
            />
          )}
          <ListDivider inset="gutter" sx={{ mb: 1 }}></ListDivider>
          <Grid container sx={containerSpacing2CSS}>
            {clickFilter && (
              <Grid sm={12}>
                <SwitchRF
                  name="swt_filter_type"
                  startDecorator={"Between"}
                  endDecorator={"All"}
                  size="sm"
                  sx={{
                    alignSelf: "start",
                    flexDirection: "row",
                  }}
                ></SwitchRF>
              </Grid>
            )}
            {columns?.dt_from_date.column_visibility && (
              <Grid sm={5}>
                <DateTimePickerRF
                  name="dt_from_date"
                  title={columns?.dt_from_date?.column_display_name_1}
                  variant="outlined"
                  format={"dd/MM/yyyy HH:mm"}
                  ampm={false}
                  disabled={allData === "ALL"}
                ></DateTimePickerRF>
              </Grid>
            )}
            {columns?.dt_to_date?.column_visibility && (
              <Grid sm={5}>
                <DateTimePickerRF
                  name="dt_to_date"
                  title={"To Date"}
                  variant="outlined"
                  format={"dd/MM/yyyy HH:mm"}
                  ampm={false}
                  disabled={allData === "ALL"}
                ></DateTimePickerRF>
              </Grid>
            )}
            {columns?.btn_advance_filter?.column_visibility && (
              <Grid sm={2} display={"flex"} alignItems={"flex-end"}>
                <IconButton
                  onClick={() => setClickFilter(!clickFilter)}
                  variant="soft"
                  color={clickFilter === true ? "primary" : "neutral"}
                >
                  <Stack direction={"row"}>
                    <FilterAltIcon fontSize="small" />
                    <KeyboardArrowDownIcon
                      fontSize="small"
                      sx={
                        clickFilter
                          ? { transform: "rotate(180deg)" }
                          : { transform: "0deg" }
                      }
                    />
                  </Stack>
                </IconButton>
              </Grid>
            )}
            {clickFilter === true && (
              <Grid container sx={containerSpacing2CSS} xs={12}>
                {columns?.ddl_category?.column_visibility && (
                  <Grid xs={12} sm={12}>
                    <SelectRF
                      name="ddl_category"
                      label={columns?.ddl_category?.column_display_name_1}
                      title={columns?.ddl_category?.column_tool_tip ?? ""}
                      placeholder={
                        columns?.ddl_category?.column_place_holder ?? ""
                      }
                      multiple
                    >
                      {departmentData?.map(
                        (
                          dept: {
                            test_category_code: string;
                            test_category_id: number;
                            test_category_name: string;
                          },
                          index: number,
                        ) => (
                          <Option
                            key={dept?.test_category_id}
                            value={dept.test_category_id}
                            label={dept.test_category_name}
                          >
                            <Checkbox
                              overlay
                              label={dept.test_category_name}
                            ></Checkbox>
                          </Option>
                        ),
                      )}
                    </SelectRF>
                  </Grid>
                )}
                {columns?.ddl_entry_status?.column_visibility && (
                  <Grid xs={12} sm={12}>
                    <SelectRF
                      name="ddl_entry_status"
                      label={columns?.ddl_entry_status?.column_display_name_1}
                      title={columns?.ddl_entry_status?.column_tool_tip}
                      placeholder={
                        columns?.ddl_entry_status?.column_place_holder
                      }
                      multiple
                    >
                      {saveStatusList?.data?.map(
                        (
                          data: { description: string; code: string },
                          index: number,
                        ) => (
                          <Option
                            key={data?.code}
                            value={data.code}
                            label={data.description}
                          >
                            <Checkbox
                              overlay
                              label={data.description}
                            ></Checkbox>
                          </Option>
                        ),
                      )}
                    </SelectRF>
                  </Grid>
                )}
                {columns?.ddl_result_status?.column_visibility && (
                  <Grid xs={12} sm={12}>
                    <SelectRF
                      name="ddl_result_status"
                      label={columns?.ddl_result_status?.column_display_name_1}
                      title={columns?.ddl_result_status?.column_tool_tip ?? ""}
                      placeholder={
                        columns?.ddl_result_status?.column_place_holder ?? ""
                      }
                      multiple
                    >
                      {approvalStatusList?.data?.map(
                        (
                          data: { description: string; code: string },
                          index: number,
                        ) => (
                          <Option
                            key={data?.code}
                            value={data.code}
                            label={data.description}
                          >
                            <Checkbox
                              overlay
                              label={data.description}
                            ></Checkbox>
                          </Option>
                        ),
                      )}
                    </SelectRF>
                  </Grid>
                )}
              </Grid>
            )}
            {columns?.txt_search_key?.column_visibility && (
              <Grid sm={7}>
                <InputRF
                  name="txt_search_key"
                  label={columns?.txt_search_key?.column_display_name_1}
                  title={columns?.txt_search_key?.column_tool_tip ?? ""}
                  autoComplete="off"
                ></InputRF>
              </Grid>
            )}
            <Grid sm={5} display={"flex"} alignItems={"flex-end"}>
              <Stack
                sx={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignContent: "flex-end",
                  alignItems: "flex-end",
                  columnGap: 1,
                }}
              >
                {columns?.btn_search?.column_visibility && (
                  <Button
                    variant="soft"
                    color="warning"
                    sx={{ flexGrow: 1 }}
                    startDecorator={<SearchIcon />}
                    title={columns?.btn_search?.column_tool_tip ?? ""}
                    onClick={() => handleOnSearch()}
                    loading={
                      isnavigatorIPDListsFetching || isnavigatorOPDListsFetching
                    }
                  >
                    {columns?.btn_search?.column_display_name_1}
                  </Button>
                )}
                {columns?.btn_clear?.column_visibility && (
                  <IconButton
                    variant="soft"
                    color="danger"
                    onClick={handleOnClearClick}
                    title={columns?.btn_clear?.column_tool_tip ?? ""}
                  >
                    <ClearAllIcon />
                  </IconButton>
                )}
              </Stack>
            </Grid>
          </Grid>
        </Box>

        <Virtuoso
          className="scrollbox"
          data={
            tabValue === "OPD"
              ? (navigatorOPDLists?.data ?? [])
              : tabValue === "IPD"
                ? (navigatorIPDLists?.data ?? [])
                : navigatorList
          }
          components={MUIComponents}
          style={{ flexGrow: 1 }}
          itemContent={(index) => {
            const listaData =
              tabValue === "OPD"
                ? navigatorOPDLists?.data[index]
                : tabValue === "IPD"
                  ? navigatorIPDLists?.data[index]
                  : navigatorList[index];

            const isSelected = selectedIndex.Index === listaData.billing_number;

            return (
              <React.Fragment>
                <ListItemButton
                  onClick={() => {
                    handleOnEdit(listaData);
                    // handleOnEditData(listaData);
                    setSelectedIndex({
                      Index: listaData?.billing_number,
                    });
                  }}
                  sx={{
                    backgroundColor: isSelected
                      ? "#DDE7EE"
                      : listaData?.valuecolor,
                  }}
                  // sx={{
                  //   backgroundColor: isSelected
                  //     ? "var(--Highlighter-Foreground-Color)"
                  //     : "transparent",
                  //   padding: "4px",
                  // }}
                >
                  <ListItemDecorator
                    sx={{ "--ListItemDecorator-size": "20px" }}
                  >
                    {index + 1}
                  </ListItemDecorator>
                  <ListItemContent sx={{ boxSizing: "border-box" }}>
                    <Grid container sx={{ paddingLeft: "1px" }}>
                      <Grid xs={12}>
                        <Tooltip
                          arrow
                          enterDelay={150}
                          enterNextDelay={100}
                          color="primary"
                          variant="soft"
                          placement="left"
                          title={
                            <PatientChipAT
                              patient_id={listaData?.patient_id}
                              showPopUp={true}
                              patient={{
                                patient_visitor_name: listaData?.patient_name,
                                gender: listaData?.gender,
                                ssn: listaData?.ssn,
                                age: listaData?.age,
                              }}
                            />
                          }
                        >
                          {listaData?.valuecolor === "#B34B4B" ? (
                            <Typography
                              level={"title-sm"}
                              sx={{ color: "white" }}
                            >
                              {listaData.patient_name} {" | "}
                              {listaData?.age?.split(" ")[0]} |{" "}
                              {listaData?.gender?.charAt(0)?.toUpperCase()}
                            </Typography>
                          ) : (
                            <Typography level={"title-sm"}>
                              {listaData.patient_name} {" | "}
                              {listaData?.age?.split(" ")[0]} |{" "}
                              {listaData?.gender?.charAt(0)?.toUpperCase()}
                            </Typography>
                          )}
                        </Tooltip>
                      </Grid>
                      {/* <Grid xs={2}>
                        {" "}
                        <Typography level="title-sm" sx={{ color: "#20a6bb" }}>
                          {listaData.ssn}
                        </Typography>
                      </Grid> */}
                      {listaData?.valuecolor === "#B34B4B" ? (
                        <Grid xs={11}>
                          <Typography level="body-sm" sx={{ color: "white" }}>
                            <Tooltip arrow title={"Billing Number"}>
                              <span>{listaData?.billing_number} </span>
                            </Tooltip>

                            {listaData.ssn ? (
                              <Tooltip
                                arrow
                                title={"UHID No."}
                                sx={{ color: "white" }}
                              >
                                <span>{" | " + listaData.ssn}</span>
                              </Tooltip>
                            ) : (
                              ""
                            )}
                            {listaData?.billing_date ? (
                              <Tooltip
                                arrow
                                title={"Billing Date"}
                                sx={{ color: "white" }}
                              >
                                <span>{" | " + listaData?.billing_date}</span>
                              </Tooltip>
                            ) : (
                              ""
                            )}
                          </Typography>
                        </Grid>
                      ) : (
                        <Grid xs={11}>
                          <Typography level="body-sm">
                            <Tooltip arrow title={"Billing Number"}>
                              <span>{listaData?.billing_number} </span>
                            </Tooltip>

                            {listaData.ssn ? (
                              <Tooltip arrow title={"UHID No."}>
                                <span>{" | " + listaData.ssn}</span>
                              </Tooltip>
                            ) : (
                              ""
                            )}
                            {listaData?.billing_date ? (
                              <Tooltip arrow title={"Billing Date"}>
                                <span>{" | " + listaData?.billing_date}</span>
                              </Tooltip>
                            ) : (
                              ""
                            )}
                          </Typography>
                        </Grid>
                      )}
                      <Grid xs={1}>
                        <Link
                          sx={{
                            color: "#0e7490",
                            display: "flex",
                            opacity: "0.75",
                          }}
                          ref={
                            clickInfo.removeIndex === index
                              ? clickInfoId?.setReference
                              : null
                          }
                          onClick={(
                            event: React.MouseEvent<HTMLAnchorElement>,
                          ) => {
                            event.stopPropagation();
                            setClickInfoData(listaData.opd_bill_no);
                            setClickInfo({
                              ...clickInfo,
                              isPopper: true,
                              removeIndex: index,
                              referenceElement: event.currentTarget,
                              bill_header_id: listaData?.billing_header_id,
                              temp_bill: listaData?.billing_number,
                            });
                          }}
                        >
                          <InfoIcon sx={{ fontSize: "17px" }} />
                        </Link>
                      </Grid>
                    </Grid>
                  </ListItemContent>
                </ListItemButton>
              </React.Fragment>
            );
          }}
        />
      </Stack>{" "}
      {navFloatInfo}
    </FormProvider>
  );
};
export default React.memo(Dms_pathology_test_result_navigator_seg);
Dms_pathology_test_result_navigator_seg.displayName =
  "Dms_pathology_test_result_navigator_seg";
