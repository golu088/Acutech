/*
 * @Author: Raja Ray
 * @Date: 2024-05-17 12:57:10
 * @Last Modified by: Raja Ray
 * @Last Modified time: 2024-05-17 17:42:36
 */
"use client";
import * as React from "react";
import CommonSubheaderButton1, {
  buttonCodes,
} from "../../../../_Layouts/CommonSubheaderButton1";
import UpdateButtonContainer, {
  buttonCodes as updateButtonCodes,
} from "@acutech_CONTAINTER/UpdateButtonContainer";

import {
  Avatar,
  Box,
  Button,
  CircularProgress,
  DialogTitle,
  FormControl,
  FormLabel,
  Grid,
  IconButton,
  Input,
  Modal,
  ModalClose,
  ModalDialog,
  ModalOverflow,
  Option,
  Select,
  Stack,
  Tab,
  TabList,
  TabPanel,
  Tabs,
  Tooltip,
  tabClasses,
} from "@mui/joy";
import Ems_employee_master_personal_details_segment from "./ems_employee_master_personal_details_segment";
import Ems_employee_master_personal_info_segment from "./ems_employee_master_personal_info_segment";
import Ems_employee_master_personal_info_ids_segment from "./ems_employee_master_personal_info_ids_segment";
import Ems_employee_master_addresses_segment from "./ems_employee_master_addresses_segment";
import Ems_employee_master_bank_info_segment from "./ems_employee_master_bank_info_segment";
import Ems_employee_master_assignment_segment from "./ems_employee_master_assignment_segment";
import Ems_employee_master_previous_job_info_segment from "./ems_employee_master_previous_job_info_segment";
import Ems_employee_master_reporting_segment from "./ems_employee_master_reporting_segment";
import PersonPinIcon from "@mui/icons-material/PersonPin";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import AddIcon from "@mui/icons-material/Add";
import { v4 as uuidv4 } from "uuid";

import Ems_employee_master_form_dependent_segment from "./ems_employee_master_form_dependent_segment";
import Ems_employee_master_degrees_info_form_segment from "./ems_employee_master_degrees_info_form_segment";
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import { useQuery } from "@tanstack/react-query";
import {
  IEmployee,
  IProviderType,
  IRegistrationFormTab,
  ITab,
} from "./Iems_employee_master_form_rule";
import Ems_employee_master_employement_details_segment from "./ems_employee_master_employement_details_segment";
import { useMediaQuery } from "@mui/material";
import { toast } from "react-toastify";
import {
  GetEmployeeDetailsEP,
  InsertUpdateEmployeesEP,
} from "@acutech_WEP_MASTER/EMS/ems_employees_masterWEB/ems_employees_masterWEB";
import { containerSpacing1CSS, containerSpacing2CSS } from "@acutech_appearance/customStyle";
import { hookstate, useHookstate } from "@hookstate/core";
import { useEMPSection } from "./ems_employee_master_form_section_store";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import InputRF from "@acutech_lib/InputRF";
import GroupIcon from "@mui/icons-material/Group";
import SelectRF from "@acutech_lib/SelectRF";

import { useSearchParams } from "next/navigation";
import ActionContainer from "../../../_Containers/ActionContainer";
import ButtonContainer from "../../../_Containers/ButtonContainer";
import Loader1 from "../../../../_Layouts/Loader1";

import ReplayIcon from "@mui/icons-material/Replay";
import NavigatorContainer, {
  AppNavSample,
} from "../../../_Containers/NavigatorContainer";
import Ems_employee_master_navigator_sgm from "./ems_employee_master_navigator_sgm";
import Ems_employee_services_sgm from "./ems_employee_services_sgm";
import Ems_employee_master_form_model_sgm from "./ems_employee_master_form_model_sgm";
import { CustomPageLoadError } from "@acutech_utils/uErrors/CustomPageLoadError";
import { ErrorBoundary } from "react-error-boundary";
import { IPermissionData } from "@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/Isym_user_permissionsWEB";

export type IPData = {
  isValidated: boolean;
  params: JSON;
};
type Ipersonal = {
  //bindBookingData(data: JSON): boolean;
  getData(): IPData;
  clearAll: () => void;
};

type Iemployeement = {
  // bindData(data: JSON): boolean;
  getData(Vada?: boolean): IPData | undefined;
  clearAll: () => void;
};
type Iemployeedetails = {
  getData(): IPData;
  clearAll: () => void;
};
type Icontact = {
  getData(): IPData;
  clearAll: () => void;
};
type Iaddress = {
  getData(): JSON;
  clearAll: () => void;
};
type Iassignments = {
  getData(): JSON;
  clearAll: () => void;
};
type Ireports = {
  getData(): JSON;
  clearAll: () => void;
};
type Iprevious = {
  getData(): JSON;
  clearAll: () => void;
};
type Ibanks = {
  getData(): JSON;
  clearAll: () => void;
};
type Idegrees = {
  getData(): JSON;
  clearAll: () => void;
};
type Idependent = {
  getData(): IPData;
  clearAll: () => void;
};
type Iservice = {
  getData(): IPData;
  clearAll: () => void;
};
interface Iemployee {
  EmployeePersonalDetailsPopup: boolean;
}
interface Iflips {
  flipstyle: string;
}
export interface IDefaultValue {
  ddl_ddl_relation_id: number;
  txt_dependent_name: string;
}
interface Iprops {
  employeeId: number;
  userPermission: IPermissionData | undefined;
}

const Ems_employee_master_form_section = (props: Iprops) => {
  const EMPFromstore = useEMPSection();
  const storeEmpTabList = React.useMemo(() => EMPFromstore.getPersonalInfo(), [
    EMPFromstore.getPersonalInfo,
  ]);
  console.log("storeEmpTabList", storeEmpTabList);
  const [providerTypes, setProviderTypes] = React.useState<IProviderType[]>([]);
  const [gender, Setgender] = React.useState<string[]>([]);
  const [checkSelected, setCheckSelected] = React.useState<boolean>(false);

  const employeeRef = React.useRef<Iemployeedetails>(null);
  const employementRef = React.useRef<Iemployeement>(null);
  const personalRef = React.useRef<Ipersonal>(null);
  const contactRef = React.useRef<Icontact>(null);
  const addressRef = React.useRef<Iaddress>(null);
  const assignmentsRef = React.useRef<Ireports>(null);
  const reportRef = React.useRef<Iassignments>(null);
  const previousRef = React.useRef<Iprevious>(null);
  const serviceRef = React.useRef<Iservice>(null);
  const bankRef = React.useRef<Ibanks>(null);
  const degreesRef = React.useRef<Idegrees>(null);
  const dependentRef = React.useRef<Idependent>(null);
  const [employee, setemployee] = React.useState<Iemployee>({
    EmployeePersonalDetailsPopup: false,
  });

  const [employeeId, setemployeeId] = React.useState<number>(props?.employeeId);

  React.useEffect(() => {
    if (props?.employeeId>0) {
      setemployeeId(props?.employeeId), 
      EmployeeDetailsref();
    }
  }, [props?.employeeId]);

  const [tabindex, setTabIndex] = React.useState(0);
  const [parenttabindex, setParentTabIndex] = React.useState(0);
  const [sectionProperty, setSectionProperties] = React.useState({
    isSavingLoading: false,
    isNewLoading: false,
    isNavigator: false,
  });
  const [popupData, setpopupData] = React.useState<IDefaultValue[]>([
    {
      ddl_ddl_relation_id: 0,
      txt_dependent_name: "",
    },
  ]);

  //var search = searchParams.get('Employee_id');

  const employeeSectionStore = useEMPSection();
  const [flips, setflips] = React.useState<Iflips>({
    flipstyle: "",
  });

  const defaultValue: IDefaultValue = {
    ddl_ddl_relation_id: 0,
    txt_dependent_name: "",
  };
  const formMethods = useForm({
    defaultValues: defaultValue,
  });
  const {
    getValues,
    reset,
    handleSubmit,
    watch,
    setValue,
    control,
    formState: { isValid: fromIsValid },
  } = formMethods;

  console.log("vvproviderTypes", providerTypes[0]?.provider_type_name)

  const [isModelOpen, setModelOpen] = React.useState<boolean>(false);
  const isXs = useMediaQuery("(max-width:575.98px)");
  const isSm = useMediaQuery("(min-width:576px) and (max-width:767.98px)");
  const isMd = useMediaQuery("(min-width:768px) and (max-width:1024.98px)");
  const isLg = useMediaQuery("(min-width:1025px) and (max-width:1199.98px)");
  const isXl = useMediaQuery("(min-width:1200px)");

  const getPermission = React.useMemo(() => {
    return {
      add_allowed: props?.userPermission?.add_allowed ?? false,
      update_allowed: props?.userPermission?.update_allowed ?? false,
      delete_allowed: props?.userPermission?.delete_allowed ?? false,
      print_allowed_allowed: props?.userPermission?.print_allowed ?? false,
    };
  }, [props?.userPermission]);
  const width = isXs
    ? "98%"
    : isSm
    ? "100%"
    : isMd
    ? "90%"
    : isLg || isXl
    ? "75%"
    : "auto";

  const prevSelectedChildTab = React.useRef("personal_info_tab");

  var istab = true;
  if (width == "98%") {
    istab = false;
  }

  const {
    isLoading: isFormLoading,
    error: formError,
    data: formData,
    isFetching: isFormFetching,

    isRefetching: isFormRefetching,
    refetch: formref,
    isError: isFormError,
  } = useQuery({
    queryKey: ["Employee_master"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let formName = "ems_employee_master_form";

      const res = await GetUserFormRuleEP(formName);

      if (res.data) {
        return res.data[0];
      }
      return {};
    },
  });

  if (isFormError) {
    throw new CustomPageLoadError(
      "SERVER_ERROR",
      "E0001",
      "EmployeeFormDataQuery",
      "ems_employee_master_form",
      null,
      "System error message",
      "Custom",
      "Oh no! Something went wrong.",
    );
  }

  const segmentColValues:
    | IRegistrationFormTab
    | undefined = React.useMemo(() => {
    const segmentValues: IRegistrationFormTab = {};
    if (!isFormError && formData) {
      for (const [key, value] of Object.entries(formData)) {
        if (Array.isArray(value)) {
          for (const f_tabs of value) {
            segmentValues[
              (f_tabs.tab_internal_control_id as unknown) as "tab_employee_details"
            ] = f_tabs;

            for (const c_tabs of Object.entries(f_tabs)) {
              var ccl = new Map();
              if (Array.isArray(c_tabs[1])) {
                for (const f_ccl of c_tabs[1]) {
                  ccl.set(f_ccl.column_internal_control_id, f_ccl);
                }

                segmentValues[
                  (f_tabs?.tab_internal_control_id as unknown) as "tab_employee_details"
                ]!.columns = Object.fromEntries(ccl);
              }
            }
          }
        }
      }

      return {
        ...segmentValues,
      };
    }
  }, [formData]);

  const {
    isLoading: isEmployeeDetailsLoading,
    error: EmployeeDetailsError,
    data: EmployeeDetailsList,
    refetch: EmployeeDetailsref,
    isFetching: EmployeeDetailsFetching,
  } = useQuery({
    queryKey: ["EmployeeDetails",employeeId],
    refetchOnWindowFocus: false,

    enabled: employeeId > 0,
    queryFn: async () => await GetEmployeeDetailsEP(employeeId, true),
  });
console.log("EmployeeDetailsList121",EmployeeDetailsList)
  const handleOnAddButtonClick = (flag: string) => {
    /// if()
    setemployee({
      ...employee,

      EmployeePersonalDetailsPopup: true,
    });
  };
  const handleOnAddDepandent = async () => {
    setModelOpen(true);
  };

  const columns = segmentColValues?.tab_employee_and_dependent?.columns;

  React.useEffect(() => {
    const vEmployeeDetailsList = EmployeeDetailsList?.data?.map(
      (item: Iemployee[]) => {
        return { ...item, emp_dependent_ref_id: uuidv4() };
      },
    );

    const myEffectFun = async () => {
      debugger;
      /// employeeSectionStore.clearPersonalInfo();
      if (EMPFromstore?.setbulkPersonalInfo) {
        debugger;

        await EMPFromstore?.setbulkPersonalInfo(vEmployeeDetailsList);
      }
    };

    {
      !isEmployeeDetailsLoading &&
      (EmployeeDetailsList != undefined || EmployeeDetailsList != null)
        ? myEffectFun()
        : null;
    }
    console.log("vEmployeeDetailsList", vEmployeeDetailsList);

    //setTabList(old => [...old, EmployeeDetailsList]);
  }, [EmployeeDetailsList?.data]);

  const vEmployee = EmployeeDetailsList?.data?.find(
    (x: IEmployee) => x.txt_relation_code === "self",
  );

  const clearAll = async () => {
    setSectionProperties((prev) => ({
      ...prev,
      isNewLoading: true,
      isNavigator: false,
    }));

    //

    setemployeeId(0);
    await Promise.all([
      employeeRef.current?.clearAll(),
      serviceRef.current?.clearAll(),
      employementRef.current?.clearAll(),

      personalRef.current?.clearAll(),
      contactRef.current?.clearAll(),
      addressRef.current?.clearAll(),
      assignmentsRef.current?.clearAll(),
      reportRef.current?.clearAll(),
      previousRef.current?.clearAll(),
      bankRef.current?.clearAll(),
      degreesRef.current?.clearAll(),
       setupdateProperties((prev) => ({
        ...prev,
        isDisable: false,
        isEditing: false,
      }))
    ]);

    employeeSectionStore.clearPersonalInfo();
    prevSelectedChildTab.current = "personal_info_tab";
    setTabIndex(0);
    setParentTabIndex(0);

    //setTabList( [ sotreDefaultData]);

    window.history.replaceState(null, "", window.location.pathname);
    setSectionProperties((prev) => ({ ...prev, isNewLoading: false }));
    setCheckSelected(false);
  };
  const handleOnSubheaderButtonClick = (flag: buttonCodes, value: string) => {
    if (flag == "SAVE") {
      handleOnSave();
    }

    if (flag === "NEW") {
      clearAll();
    }
  };

  const handleOnSave = async () => {
    const employeeDetails = await employeeRef.current?.getData();

    const serviceList = await serviceRef.current?.getData();

    const employementDetails = await employementRef.current?.getData(
      employeeDetails?.isValidated,
    );

    if (!employementDetails?.isValidated || !employeeDetails?.isValidated) {
      return;
    }

    if (prevSelectedChildTab.current === "personal_info_tab") {
      const personalDetails = await personalRef.current?.getData();

      if (!personalDetails?.isValidated) {
        return;
      }
    } else if (prevSelectedChildTab.current === "contact_info_tab") {
      const contactDetails = await contactRef.current?.getData();

      if (!contactDetails?.isValidated) {
        return;
      }
    } else if (prevSelectedChildTab.current === "dependent_details_tab") {
      const DependentDetails = await dependentRef.current?.getData();

      if (!DependentDetails?.isValidated) {
        return;
      }
    }

    //var assignmentDetails = await assignmentsRef.current?.getData();

    // var reportDetails = await reportRef.current?.getData();

    // var previousDetails = await previousRef.current?.getData();

    // var bankDetails = await bankRef.current?.getData();

    // var degreesDetails = await degreesRef.current?.getData();
    // var addressDetails = await addressRef.current?.getData();

    var Vdata = employeeSectionStore.getPersonalInfo();

    const json_ems_employee: any = [...Vdata];

    console.log("handlesave", json_ems_employee);
    const imgdata = employeeSectionStore.getemp_image() ?? null;
    console.log("imgdata", imgdata);

    const requesty = {
      json_ems_employee: JSON.stringify(json_ems_employee),
      json_service_specialization: JSON.stringify(serviceList?.params ?? []),
      emp_image: imgdata.emp_image,
      web_page_url: "EMS/ems_employee_master",
      status: true,
      user_id: 1,
      session_id: "1",
      language_id: 0,
      location_id: 0,
      installation_id: 0,
      org_id: 5,
      json_filter: "",
    };

    try {
      setSectionProperties((prev) => ({ ...prev, isSavingLoading: true }));

      await InsertUpdateEmployeesEP(requesty).then(async (res) => {
        if (res.action == "success") {
          let action = res.action;
          debugger

          if (res?.data?.employee_id != null) {
           // EmployeeDetailsref();
            //setemployeeId(res?.data?.employee_id);
              const newUrl = `/EMS/ems_employee_master_form?Employee_id=${res?.data?.employee_id}`;
        window.history.replaceState(null, "", newUrl);
          }
          setSectionProperties((prev) => ({
            ...prev,
            isSavingLoading: false,
            isNavigator: true,
          }));
          toast[action as "success"](res?.title);
        } else {
          toast.error(
            //"Somethig went wrong. Please try Again.111",

            res?.title,
          );
          setSectionProperties((prev) => ({ ...prev, isSavingLoading: false }));
        }

        setSectionProperties((prev) => ({ ...prev, isSavingLoading: false }));
      });
    } catch (error) {
      setSectionProperties((prev) => ({ ...prev, isSavingLoading: false }));
      //setSegmentProperty({ ...segmentProperties, isSaving: false });
      toast.error("Somethig went wrong. Please try Again");
    }
  };

  const handleOnUpdate = async () => {
    let action: string = "";
    const employeeDetails = await employeeRef.current?.getData();

    const serviceList = await serviceRef.current?.getData();

    const employementDetails = await employementRef.current?.getData(
      employeeDetails?.isValidated,
    );

    if (!employementDetails?.isValidated || !employeeDetails?.isValidated) {
      return;
    }

    if (prevSelectedChildTab.current === "personal_info_tab") {
      const personalDetails = await personalRef.current?.getData();

      if (!personalDetails?.isValidated) {
        return;
      }
    } else if (prevSelectedChildTab.current === "contact_info_tab") {
      const contactDetails = await contactRef.current?.getData();

      if (!contactDetails?.isValidated) {
        return;
      }
    } else if (prevSelectedChildTab.current === "dependent_details_tab") {
      const DependentDetails = await dependentRef.current?.getData();

      if (!DependentDetails?.isValidated) {
        return;
      }
    }

    var Vdata = employeeSectionStore.getPersonalInfo();

    const json_ems_employee: any = [...Vdata];

    console.log("handlesave", json_ems_employee);
    const imgdata = employeeSectionStore.getemp_image() ?? null;
    console.log("imgdata", imgdata);

    const requesty = {
      json_ems_employee: JSON.stringify(json_ems_employee),
      json_service_specialization: JSON.stringify(serviceList?.params ?? []),
      emp_image: imgdata.emp_image,
      web_page_url: "EMS/ems_employee_master",
      status: true,
      user_id: 1,
      session_id: "1",
      language_id: 0,
      location_id: 0,
      installation_id: 0,
      org_id: 5,
      json_filter: "",
    };

    try {
      setSectionProperties((prev) => ({ ...prev, isSavingLoading: true }));

      await InsertUpdateEmployeesEP(requesty).then(async (res) => {
        if (res.action == "success") {
          action = res.action;

          if (res?.data?.employee_id != null) {
            setemployeeId(res?.data?.employee_id);
            EmployeeDetailsref();
          }
          setSectionProperties((prev) => ({
            ...prev,
            isSavingLoading: false,
            isNavigator: true,
          }));
          toast[action as "success"](res?.title);
        } else {
          toast.error(
            //"Somethig went wrong. Please try Again.111",

            res?.title,
          );
          setSectionProperties((prev) => ({ ...prev, isSavingLoading: false }));
        }

        setSectionProperties((prev) => ({ ...prev, isSavingLoading: false }));
      });
    } catch (error) {
      setSectionProperties((prev) => ({ ...prev, isSavingLoading: false }));
      //setSegmentProperty({ ...segmentProperties, isSaving: false });
      toast.error("Somethig went wrong. Please try Again");
    }
    return action;
  };

  const handleOnParentTabChange = async (
    index: number,
    e: React.SyntheticEvent | null,
  ) => {
    debugger;
    // setModelOpen(false)

    const isChildTabValidated = await onChangeTab(0, null);
    if (!isChildTabValidated) {
      return;
    }

    setParentTabIndex(index);
    setTabIndex(0);
    prevSelectedChildTab.current = "personal_info_tab";
  };

  const onChangeTab = React.useCallback(
    async (index: number, e: React.SyntheticEvent | null) => {
      debugger;
      console.log("index", index);
      console.log("prevSelectedChildTab", prevSelectedChildTab);

      if (prevSelectedChildTab.current === "personal_info_tab") {
        var personalDetails = await personalRef.current?.getData();
        if (personalDetails?.isValidated) {
          setTabIndex(index);
        } else {
          return false;
        }
      } else if (prevSelectedChildTab.current === "contact_info_tab") {
        var contactDetails = await contactRef.current?.getData();

        if (contactDetails?.isValidated) {
          setTabIndex(index);
        } else if (contactDetails === undefined) {
          setTabIndex(0);
          prevSelectedChildTab.current = "personal_info_tab";
        } else {
          return false;
        }
      } else if (prevSelectedChildTab.current === "dependent_details_tab") {
        var DependentDetails = await dependentRef.current?.getData();

        if (DependentDetails?.isValidated) {
          setTabIndex(index);
        } else if (contactDetails === undefined) {
          setTabIndex(0);
          prevSelectedChildTab.current = "personal_info_tab";
          return true;
        } else {
          return false;
        }
      } else {
        setTabIndex(index);
      }
      if (e && e.target) {
        prevSelectedChildTab.current = (e.target as HTMLButtonElement).name;
      }
      return true;
      // prevSelectedChildTab.current=e?.target?.name;
    },
    [prevSelectedChildTab],
  );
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
  const vemployeeId=employeeId
  const employeeIdRef = React.useRef<number>(props?.employeeId);

  //console.log("same employee id2",props?.employeeId,vemployeeId)
  const onHandleItemClick = React.useCallback(async (employee_id: number) => {
    debugger;
        const currentEmployeeId = employeeIdRef.current;

     console.log("same employee id1",currentEmployeeId,employee_id)
    if(currentEmployeeId==employee_id){
      console.log("same employee id",currentEmployeeId,employee_id)
      return;    }
    employeeIdRef.current = employee_id;

    setemployeeId(employee_id);
    employeeSectionStore.clearPersonalInfo();
    
    await Promise.all([
      employeeRef.current?.clearAll(),
      serviceRef.current?.clearAll(),
      employementRef.current?.clearAll(),

      personalRef.current?.clearAll(),
      contactRef.current?.clearAll(),
      addressRef.current?.clearAll(),
      assignmentsRef.current?.clearAll(),
      reportRef.current?.clearAll(),
      previousRef.current?.clearAll(),
      bankRef.current?.clearAll(),
      degreesRef.current?.clearAll(),
    ]);
      
    setSectionProperties((prev) => ({ ...prev, isNavigator: false }));
    setCheckSelected(true);
    //employeeRef()
  }, [props?.employeeId]);
  const handleOnChangeProvider = React.useCallback(
    async (providerType: IProviderType) => {
      //console.log("vProvider",vProvider)
      //setProvider(vProvider)
      ///setProviderType(providerType);
      // employeeSectionStore.clearPersonalInfo();
      providerTypes.length = 0;
      providerTypes.push(providerType);

      setProviderTypes([providerType]);

      //vvproviderType=providerType
      console.log("providerTypes", providerTypes);
    },
    [],
  );
  const handleOnchangeGender = React.useCallback(async (VGender: string) => {
    gender.length = 0;

    gender.push(VGender);
    Setgender([VGender]);
    console.log("gender1", gender);
  }, []);
  console.log("employeeId", employeeId);
  const handlePopup = React.useCallback(async () => {
    //     ahandleOnParentTbChange(VGender.vlength,null)
    setModelOpen(false);
  }, []);
  //  console.log("providerTypes1",providerTypes,(providerTypes[0]?.provider_type_name!="EMP" || providerTypes[0]?.provider_type_name!="''") )

  const mEmployeeData = (React.useMemo(() => storeEmpTabList[parenttabindex], [
    parenttabindex,
    storeEmpTabList,
  ]) as unknown) as any;

  console.log(
    "tab_employment_details",
    segmentColValues?.tab_employment_details?.tab_visibility,
  );
  console.log("txt_first_name121", EmployeeDetailsList?.data);

  //////////////
  const [updateProperties, setupdateProperties] = React.useState({
    isDisable: false,
    isCancel: false,
    isEditing: false,
    isloading:false
  });
  const [shouldFocusError, setShouldFocusError] = React.useState<boolean>();
  const UpdateButtonRef = React.useRef(null);

  React.useEffect(() => {
    if (Number(employeeId) > 0) {
      setupdateProperties((prev) => ({
        ...prev,
        isDisable: true,
        isEditing: false,
      }));
    }
    //setFocus("");
  }, [Number(employeeId)]);
  const segmentDisable = (
    disabled?: boolean,
    isCancel?: boolean,
    isEditing?: boolean,
  ) => {
    setupdateProperties((prev) => ({
      ...prev,
      isDisable: disabled ?? false,
      isCancel: isCancel ?? false,
      isEditing: isEditing ?? false,
    }));
  };
  const [validProperties, setValidProperties] = React.useState({
    isAction: "",
    isValid: true,
  });

  const handleOnUPdateSubheaderButtonClick = (
    flag: updateButtonCodes,
    value: string,
  ) => {
    if (flag === "UPDATE") {
      handleOnUpdateClick();
    }
    if (flag === "CANCEL") {
    }
  };

  const handleOnUpdateClick = async () => {
    let valid = true;
     setupdateProperties((prev) => ({
        ...prev,
        
        isloading: true,
      }));
    await handleSubmit(
      (param1: IDefaultValue) => {
        valid = true;
      },
      (param: FieldErrors<IDefaultValue>) => {
        setShouldFocusError(true);
        valid = false;
        const fieldError = (Object.keys(param)[0] as unknown) as IDefaultValue;
        const eProperty = (fieldError as unknown) as keyof FieldErrors<
          IDefaultValue
        >;
        toast.error(param[eProperty]?.message);
      },
    )();
    if (valid) {
      let action = await handleOnUpdate();
      setupdateProperties((prev) => ({
        ...prev,
        isDisable: true,
        isEditing: false,
      }));
      setValidProperties((x) => ({
        ...x,
        isValid: true,
        isAction: action === "success" ? "success" : "",
        // isAction: (action)?.toString() ?? ""
      }));
    } else {
      setValidProperties((x) => ({
        ...x,
        isValid: false,
        isAction: "",
      }));
    }
     setupdateProperties((prev) => ({
        ...prev,
        
        isloading: false,
      }));
  };

  if (isFormLoading === true && isFormError === false) {
    return (
      <Loader1
        msg={isFormLoading === true ? "Loading..." : "Checking.."}
      ></Loader1>
    );
  }

  return (
    <React.Fragment>
      <FormProvider {...formMethods}>
        {isFormError ? (
          <Button
            sx={{ alignSelf: "center", my: 1, mx: 1 }}
            startDecorator={<ReplayIcon></ReplayIcon>}
            variant="soft"
            loading={isFormLoading || isFormFetching || isFormRefetching}
            color="warning"
            onClick={() => {
              setSectionProperties((prev) => ({
                ...prev,
                sectionKey: uuidv4(),
              }));
            }}
          >
            Reload
          </Button>
        ) : (
          <Stack sx={{ flexDirection: "row", gap: "12px" }}>
            <Stack sx={{ flexDirection: "column", gap: "12px" }}>
              <ErrorBoundary fallback={<div>Something went wrong...!</div>}>
                <ActionContainer
                  renderFilters={undefined}
                  renderMain={undefined}
                >
                  {/* <Divider></Divider> */}

                  <Stack
                    sx={{
                      flexDirection: "row",
                      justifyContent: "space-between",
                      alignItems: "flex-end",
                    }}
                  >
                    <ButtonContainer
                      P_label={
                        segmentColValues?.tab_employee_master_form_sub_header
                          ?.tab_display_name_1
                      }
                      P_ButtonSet={{
                        isNewVisible: true,
                        isNewLoading: sectionProperty.isNewLoading,
                        isSaveVisible:
                          employeeId == 0 && getPermission?.add_allowed
                            ? true
                            : false,

                        isSaveLoading: sectionProperty.isSavingLoading,
                      }}
                      handleOnSubheaderButtonClick={
                        handleOnSubheaderButtonClick
                      }
                    ></ButtonContainer>
                  </Stack>
                </ActionContainer>
              </ErrorBoundary>

              <Grid container sx={containerSpacing2CSS}>
                {segmentColValues?.tab_employee_details?.tab_visibility && (
                  <Grid
                    xs={12}
                    sm={12}
                    md={12}
                    sx={{
                      order:
                        segmentColValues?.tab_employee_details?.tab_sequence_no,
                    }}
                  >
                    <Ems_employee_master_personal_details_segment
                      tab_employee_details={
                        segmentColValues?.tab_employee_details
                      }
                      ref={employeeRef}
                      vEmployeeData={
                        EmployeeDetailsList?.data ? vEmployee : undefined
                      }
                      VEmployment={vEmployee?.ddl_employment_status}
                      handleOnChangeProvider={handleOnChangeProvider}
                      handleOnchangeGender={handleOnchangeGender}
                      handleOnUpadte={handleOnUpdate}
                      admissionloading={sectionProperty?.isSavingLoading}
                    ></Ems_employee_master_personal_details_segment>
                  </Grid>
                )}

                {segmentColValues?.tab_service_and_specialization
                  ?.tab_visibility &&
                  providerTypes[0]?.provider_type_name != "EMP" &&
                  providerTypes[0]?.provider_type_name != undefined && (
                    <Grid
                      xs={12}
                      sm={12}
                      md={12}
                      sx={{
                        order:
                          segmentColValues?.tab_service_and_specialization
                            ?.tab_sequence_no,
                        //display:providerTypes[0]?.provider_type_name==="EMP" ? "none":"unset"
                      }}
                    >
                      <Ems_employee_services_sgm
                        providerTypes={providerTypes[0]}
                        ref={serviceRef}
                        employeeId={employeeId}
                        atc_specializations={vEmployee?.atc_specialization}
                        tab_service_and_specialization={
                          segmentColValues?.tab_service_and_specialization
                        }
                        handleOnUpadte={handleOnUpdate}
                        admissionloading={sectionProperty?.isSavingLoading}
                      ></Ems_employee_services_sgm>
                    </Grid>
                  )}

                {segmentColValues?.tab_employment_details?.tab_visibility && (
                  <Grid
                    xs={12}
                    sm={12}
                    md={12}
                    sx={{
                      order:
                        segmentColValues?.tab_employment_details
                          ?.tab_sequence_no,
                    }}
                  >
                    <Ems_employee_master_employement_details_segment
                      dt_date_of_joining={vEmployee?.dt_date_of_joining}
                      ddl_department_id={vEmployee?.ddl_department_id}
                      ddl_designation_id={vEmployee?.ddl_designation_id}
                      ddl_employee_type_id={vEmployee?.ddl_employee_type_id}
                      tab_employment_details={
                        segmentColValues?.tab_employment_details
                      }
                      employeeId={employeeId}
                      ref={employementRef}
                      handleOnUpadte={handleOnUpdate}
                      admissionloading={sectionProperty?.isSavingLoading}
                    ></Ems_employee_master_employement_details_segment>
                  </Grid>
                )}

                {segmentColValues?.tab_employee_and_dependent
                  ?.tab_visibility && (
                  <Grid
                    xs={12}
                    sm={12}
                    md={12}
                    sx={{
                      order:
                        segmentColValues?.tab_employee_and_dependent
                          ?.tab_sequence_no,
                    }}
                  >
                    <LayoutSet1
                      title={
                        segmentColValues?.tab_employee_and_dependent
                          ?.tab_display_name_1
                      }
                      toolbar={
                        <Stack direction={"row"} spacing={1}>
                          <Button
                            size="sm"
                            variant="soft"
                            color="primary"
                            endDecorator={<AddIcon fontSize="small" />}
                            onClick={handleOnAddDepandent}
                            disabled={updateProperties?.isDisable}
                          >
                            {
                              segmentColValues?.tab_employee_and_dependent
                                .tab_tool_tip
                            }
                          </Button>

                          {employeeId > 0 && (
                            <UpdateButtonContainer
                              handleOnSubheaderButtonClick={
                                handleOnUPdateSubheaderButtonClick
                              }
                              id={Number(employeeId)}
                              P_ButtonSet={{
                                isUpdateVisible: true,
                                isEditVisible: true,
                                isCancelVisible: true,

                                isUpdateLoading:
                                  updateProperties?.isloading,
                                // isEditLoading: false,
                                // isCancelLoading: false,
                              }}
                              is_Disable={segmentDisable}
                              is_Valid={{
                                valid: validProperties?.isValid,
                                action: validProperties?.isAction,
                              }}
                              ref={UpdateButtonRef}
                            ></UpdateButtonContainer>
                          )}
                        </Stack>

                        // <Tooltip title={segmentColValues?.tab_employee_and_dependent.tab_tool_tip}><IconButton
                        //     onClick={handleOnAddDepandent}
                        //     size="sm"
                        //     variant="soft"
                        //     aria-label="Add"
                        //      color="primary"

                        //     sx={{
                        //         height: "20px",
                        //         width: "20px",
                        //         minHeight: "1vh",
                        //     }}
                        // >
                        //     <AddIcon fontSize="small" />
                        // </IconButton></Tooltip>
                      }
                    >
                      <Grid xs={12} sm={12} md={12} padding={"0px"}>
                        <Tabs
                          variant="outlined"
                          aria-label="Pricing plan"
                          // defaultValue={0}
                          value={parenttabindex}
                          sx={{
                            // width: 343,

                            borderRadius: "lg",
                            boxShadow: "sm",
                            overflow: "auto",
                          }}
                          onChange={(
                            e: React.SyntheticEvent | null,
                            val: number | string | null,
                          ) => {
                            if (typeof val === "number") {
                              handleOnParentTabChange(val, e);
                            }
                          }}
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
                            {storeEmpTabList &&
                              storeEmpTabList?.map((x, index: number) => (
                                <Tab
                                  disableIndicator
                                  variant="soft"
                                  key={x.emp_dependent_ref_id}
                                  sx={{
                                    flex: "none",
                                    scrollSnapAlign: "start",
                                  }}
                                >
                                  {x?.txt_relation_code === "self" ? (
                                    <PersonPinIcon />
                                  ) : (
                                    <GroupIcon />
                                  )}{" "}
                                  {x?.txt_relation_code === "self"
                                    ? x?.txt_relation_code
                                    : `${x?.txt_first_name} (${x?.txt_relation_code})`}
                                </Tab>
                              ))}
                          </TabList>
                          {storeEmpTabList && storeEmpTabList.length > 0 && (
                            <TabPanel value={parenttabindex}>
                              <Tabs
                                variant="outlined"
                                aria-label="Pricing plan"
                                orientation={istab ? "horizontal" : "vertical"}
                                // defaultValue={0}
                                sx={{
                                  // width: 343,
                                  borderRadius: "lg",
                                  boxShadow: "sm",
                                  overflow: "auto",
                                }}
                                value={tabindex}
                                onChange={(
                                  e: React.SyntheticEvent | null,
                                  val: number | string | null,
                                ) => {
                                  if (typeof val === "number") {
                                    onChangeTab(val, e);
                                  }
                                }}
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
                                  // onChange={(e: React.SyntheticEvent | null, val: number | string | null) => {
                                  //     if (typeof val === 'number') {
                                  //         handleOnchange(val);
                                  //     }
                                  // }}
                                >
                                  {columns?.lbl_personal_info
                                    ?.column_visibility && (
                                    <Tab
                                      variant="soft"
                                      name="personal_info_tab"
                                      ///sx={{ display: x.txt_relation_code === "Self" ? "none" :"unset"  }}
                                      disableIndicator
                                      sx={{
                                        order:
                                          columns?.lbl_personal_info
                                            ?.column_sequence_no,
                                      }}
                                    >
                                      {
                                        columns?.lbl_personal_info
                                          ?.column_display_name_1
                                      }
                                    </Tab>
                                  )}
                                  {columns?.lbl_dependent_details
                                    ?.column_visibility && (
                                    <Tab
                                      variant="soft"
                                      name={"dependent_details_tab"}
                                      disableIndicator
                                      sx={{
                                        display:
                                          storeEmpTabList[parenttabindex]
                                            ?.txt_relation_code === "self"
                                            ? "none"
                                            : "unset",
                                        order:
                                          columns?.lbl_dependent_details
                                            ?.column_sequence_no,
                                      }}
                                    >
                                      {
                                        columns?.lbl_dependent_details
                                          ?.column_display_name_1
                                      }
                                    </Tab>
                                  )}

                                  {columns?.lbl_ids_contact_info
                                    ?.column_visibility && (
                                    <Tab
                                      disableIndicator
                                      variant="soft"
                                      name="contact_info_tab"
                                      sx={{
                                        order:
                                          columns?.lbl_ids_contact_info
                                            ?.column_sequence_no,
                                      }}
                                    >
                                      {
                                        columns?.lbl_ids_contact_info
                                          ?.column_display_name_1
                                      }
                                    </Tab>
                                  )}

                                  {columns?.lbl_addresses
                                    ?.column_visibility && (
                                    <Tab
                                      disableIndicator
                                      name="addresses_tab"
                                      variant="soft"
                                      sx={{
                                        order:
                                          columns?.lbl_addresses
                                            ?.column_sequence_no,
                                      }}
                                    >
                                      {
                                        columns?.lbl_addresses
                                          ?.column_display_name_1
                                      }
                                    </Tab>
                                  )}
                                  {columns?.lbl_assignments
                                    ?.column_visibility && (
                                    <Tab
                                      disableIndicator
                                      name="assignments_tab"
                                      variant="soft"
                                      sx={{
                                        display:
                                          storeEmpTabList[parenttabindex]
                                            ?.txt_relation_code === "self"
                                            ? "unset"
                                            : "none",
                                        order:
                                          columns?.lbl_assignments
                                            ?.column_sequence_no,
                                      }}
                                    >
                                      {
                                        columns?.lbl_assignments
                                          ?.column_display_name_1
                                      }
                                    </Tab>
                                  )}
                                  {columns?.lbl_report_to
                                    ?.column_visibility && (
                                    <Tab
                                      disableIndicator
                                      name="report_tab"
                                      variant="soft"
                                      sx={{
                                        display:
                                          storeEmpTabList[parenttabindex]
                                            ?.txt_relation_code === "self"
                                            ? "unset"
                                            : "none",
                                        order:
                                          columns?.lbl_report_to
                                            ?.column_sequence_no,
                                      }}
                                    >
                                      {
                                        columns?.lbl_report_to
                                          ?.column_display_name_1
                                      }
                                    </Tab>
                                  )}
                                  {columns?.lbl_previous_job_info
                                    ?.column_visibility && (
                                    <Tab
                                      disableIndicator
                                      variant="soft"
                                      name="previous_job_info_tab"
                                      sx={{
                                        display:
                                          storeEmpTabList[parenttabindex]
                                            ?.txt_relation_code === "self"
                                            ? "unset"
                                            : "none",
                                        order:
                                          columns?.lbl_previous_job_info
                                            ?.column_sequence_no,
                                      }}
                                    >
                                      {
                                        columns?.lbl_previous_job_info
                                          ?.column_display_name_1
                                      }
                                    </Tab>
                                  )}
                                  {columns?.lbl_bank_info
                                    ?.column_visibility && (
                                    <Tab
                                      disableIndicator
                                      variant="soft"
                                      name="bank_info_tab"
                                      sx={{
                                        display:
                                          storeEmpTabList[parenttabindex]
                                            ?.txt_relation_code === "self"
                                            ? "unset"
                                            : "none",
                                        order:
                                          columns?.lbl_bank_info
                                            ?.column_sequence_no,
                                      }}
                                    >
                                      {
                                        columns?.lbl_bank_info
                                          ?.column_display_name_1
                                      }
                                    </Tab>
                                  )}
                                  {columns?.lbl_degrees_info
                                    ?.column_visibility && (
                                    <Tab
                                      disableIndicator
                                      variant="soft"
                                      name="degrees_info_tab"
                                      sx={{
                                        display:
                                          storeEmpTabList[parenttabindex]
                                            ?.txt_relation_code === "self"
                                            ? "unset"
                                            : "none",
                                        order:
                                          columns?.lbl_degrees_info
                                            ?.column_sequence_no,
                                      }}
                                    >
                                      {
                                        columns?.lbl_degrees_info
                                          ?.column_display_name_1
                                      }
                                    </Tab>
                                  )}
                                </TabList>
                                <TabPanel
                                  value={1}
                                  // sx={{ display: x.txt_relation_code === "self" ? "none" : "unset"}}
                                >
                                  <Ems_employee_master_form_dependent_segment
                                    vEmployeeData={mEmployeeData}
                                    VDependent={popupData[tabindex]}
                                    pindex={parenttabindex}
                                    emp_dependent_ref_id={
                                      mEmployeeData?.emp_dependent_ref_id
                                    }
                                    cindex={tabindex}
                                    tab_dependent_details={
                                      segmentColValues?.tab_dependent_details
                                    }
                                    updateProperties={updateProperties}
                                    ref={dependentRef}
                                  ></Ems_employee_master_form_dependent_segment>
                                </TabPanel>
                                <TabPanel value={0}>
                                  <Ems_employee_master_personal_info_segment
                                    vEmployeeData={mEmployeeData}
                                    pindex={parenttabindex}
                                    cindex={tabindex}
                                    gender={gender[parenttabindex]}
                                    tab_personal_info={
                                      segmentColValues?.tab_personal_info
                                    }
                                    ref={personalRef}
                                    updateProperties={updateProperties}
                                  ></Ems_employee_master_personal_info_segment>
                                </TabPanel>

                                <TabPanel value={2}>
                                  <Ems_employee_master_personal_info_ids_segment
                                    vEmployeeData={mEmployeeData}
                                    pindex={parenttabindex}
                                    tab_ids_contact_info={
                                      segmentColValues?.tab_ids_contact_info
                                    }
                                    updateProperties={updateProperties}
                                    ref={contactRef}
                                    cindex={tabindex}
                                  ></Ems_employee_master_personal_info_ids_segment>
                                </TabPanel>
                                <TabPanel value={3}>
                                  <Ems_employee_master_addresses_segment
                                    vEmployeeData={
                                      mEmployeeData?.employee_address_list ?? []
                                    }
                                    employee_dependent_id={
                                      mEmployeeData?.employee_dependent_id
                                    }
                                    emp_dependent_ref_id={
                                      mEmployeeData?.emp_dependent_ref_id
                                    }
                                    pindex={parenttabindex}
                                    tab_addresses={
                                      segmentColValues?.tab_addresses
                                    }
                                    ref={addressRef}
                                    updateProperties={updateProperties}
                                  ></Ems_employee_master_addresses_segment>
                                </TabPanel>
                                <TabPanel value={4}>
                                  <Ems_employee_master_assignment_segment
                                    vEmployeeData={mEmployeeData}
                                    pindex={parenttabindex}
                                    tab_assignments={
                                      segmentColValues?.tab_assignments
                                    }
                                    ref={assignmentsRef}
                                    cindex={tabindex}
                                    updateProperties={updateProperties}
                                  ></Ems_employee_master_assignment_segment>
                                </TabPanel>
                                <TabPanel value={5}>
                                  <Ems_employee_master_reporting_segment
                                    vEmployeeData={
                                      mEmployeeData?.employee_report_to ?? []
                                    }
                                    employee_id={employeeId}
                                    pindex={parenttabindex}
                                    tab_report_to={
                                      segmentColValues?.tab_report_to
                                    }
                                    emp_dependent_ref_id={
                                      mEmployeeData?.emp_dependent_ref_id
                                    }
                                    ref={reportRef}
                                    updateProperties={updateProperties}
                                  ></Ems_employee_master_reporting_segment>
                                </TabPanel>
                                <TabPanel value={6}>
                                  <Ems_employee_master_previous_job_info_segment
                                    vEmployeeData={
                                      mEmployeeData?.employee_previous_job ?? []
                                    }
                                    pindex={parenttabindex}
                                    tab_previous_job_info={
                                      segmentColValues?.tab_previous_job_info
                                    }
                                    ref={previousRef}
                                    emp_dependent_ref_id={
                                      mEmployeeData?.emp_dependent_ref_id
                                    }
                                    updateProperties={updateProperties}
                                  ></Ems_employee_master_previous_job_info_segment>
                                </TabPanel>
                                <TabPanel value={7}>
                                  <Ems_employee_master_bank_info_segment
                                    vEmployeeData={
                                      mEmployeeData?.employee_bank_details ?? []
                                    }
                                    pindex={parenttabindex}
                                    tab_bank_info={
                                      segmentColValues?.tab_bank_info
                                    }
                                    ref={bankRef}
                                    emp_dependent_ref_id={
                                      mEmployeeData?.emp_dependent_ref_id
                                    }
                                    updateProperties={updateProperties}
                                  ></Ems_employee_master_bank_info_segment>
                                </TabPanel>
                                <TabPanel value={8}>
                                  <Ems_employee_master_degrees_info_form_segment
                                    vEmployeeData={
                                      mEmployeeData?.employee_degree_info ?? []
                                    }
                                    pindex={parenttabindex}
                                    tab_degrees_Info={
                                      segmentColValues?.tab_degrees_Info
                                    }
                                    ref={degreesRef}
                                    updateProperties={updateProperties}
                                  ></Ems_employee_master_degrees_info_form_segment>
                                </TabPanel>
                              </Tabs>
                            </TabPanel>
                          )}
                        </Tabs>
                      </Grid>
                    </LayoutSet1>
                  </Grid>
                )}

                <Grid sm={12} md={12} xs={12}>
                  <Ems_employee_master_form_model_sgm
                    handleOnParentTabChange={handleOnParentTabChange}
                    handlePopup={handlePopup}
                    isModelOpen={isModelOpen}
                  ></Ems_employee_master_form_model_sgm>
                </Grid>
              </Grid>
            </Stack>

            <NavigatorContainer>
              <ErrorBoundary fallback={<div>Something went wrong...!</div>}>
                <Ems_employee_master_navigator_sgm
                  onHandleItemClick={onHandleItemClick}
                  sectionProperty={sectionProperty.isNavigator}
                  checkSelected={checkSelected}
                  sec_employee_id={employeeId}
                ></Ems_employee_master_navigator_sgm>
              </ErrorBoundary>
            </NavigatorContainer>
          </Stack>
        )}
      </FormProvider>
    </React.Fragment>
  );
};
export default React.memo(Ems_employee_master_form_section);
Ems_employee_master_form_section.displayName =
  "Ems_employee_master_form_section";
