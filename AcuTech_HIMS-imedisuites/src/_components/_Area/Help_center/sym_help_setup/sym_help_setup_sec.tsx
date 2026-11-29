"use client";
import { containerSpacing1CSS } from "@acutech_appearance/customStyle";
import { Grid, Tooltip, Typography } from "@mui/joy";
import * as React from "react";
import { Button, Stack } from "@mui/joy";
import { headerStackFluid1CSS } from "@acutech_appearance/customStyle";
import { useCheckAuthentication } from '@acutech_hooks/useAuthentication';
import NavigatorContainer from "@acutech_CONTAINTER/NavigatorContainer";
import ReplayIcon from "@mui/icons-material/Replay";
import { FormProvider, useForm } from "react-hook-form";
import { ErrorBoundary } from "react-error-boundary";
import ActionContainer from "@acutech_CONTAINTER/ActionContainer";
import ButtonContainer from "@acutech_CONTAINTER/ButtonContainer";
import { v4 as uuidv4 } from "uuid";
import { useQuery } from "@tanstack/react-query";
import { CustomPageLoadError } from '@acutech_utils/uErrors/CustomPageLoadError';
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import Sym_help_setup_seg from "./sym_help_setup_seg";
import { IHelpSetupFormTabs, Isaving } from "./Isym_help_setup_sec";
import Sym_help_setup_nav1_seg from "./sym_help_setup_nav1_seg";
import Sym_help_setup_nav2_seg from "./Sym_help_setup_nav2_seg";
import { toast } from "react-toastify";
import { GetHelpSetupDetailsEP, InsertUpdateHelpSetupEP } from "@acutech_WEP_FORMS/SYM/sym_help_masterWEB";
import Sym_setup_help_master_list_seg from "./sym_setup_help_master_list_seg";
import LayoutSet2 from "../../../_Layouts/LayoutSet2";
import { iconSize_14px } from "@acutech_appearance/iconSize";
import AddIcon from '@mui/icons-material/Add';
import SaveIcon from '@mui/icons-material/Save';
import LayoutSet1 from "../../../_Layouts/LayoutSet1";
import { GetHelpMasterListEP, InsertUpdateHelpMasterListEP } from "@acutech_WEP_MASTER/SYM/sym_help_masterWEB/sym_help_masterWEB";
import { checkTransformCode } from "@acutech_utils/appConstants";
import { IHelpContentMasterList } from "@acutech_WEP_MASTER/SYM/sym_help_masterWEB/Isym_help_masterWEB";
import Loader1 from "../../../_Layouts/Loader1";
import FullscreenIcon from '@mui/icons-material/Fullscreen';
import dynamic from "next/dynamic";
import Sym_help_master_sec from "../sym_help_master/sym_help_master_sec";
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import UpdateButtonContainer, { buttonCodes } from "@acutech_CONTAINTER/UpdateButtonContainer";
import { GetUserPermissionEP } from "@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/sym_user_permissionsWEB";
import { ISegment } from "@acutech_modules/FDS/fds_patient_registration_form/IRegistrationForm";

const Sym_help_setup_grid_pop_up_seg = dynamic(() => import("./sym_help_setup_grid_pop_up_seg"), { ssr: false })
interface IProps {
  help_id: number;
  help_content_sequence_id?: number;
}

interface IDefaultValues {
  help_content_sequence_id?: number | null;
  ddl_module: string | null;
  ddl_web_page?: number | null;
  ddl_help_id?: IHelpContentMasterList | null;
  ddl_layout_type?: string;
  txt_short_description?: string;
  txt_long_description?: string;
  ddl_layout_content_alignment?: string;
  txt_sequence?: string;
  txt_md_value?: string;
  txt_sm_value?: string;
  txt_layout_style?: string;
  txt_css_style?: string;
  txt_help_code?: string;
  help_content_detail_id?: number;
}
interface Idata {
  isValidated?: boolean;
  param?: IDefaultValues;
}

interface ImasterRef {
  getData: () => Idata;
  clearAll: () => boolean;
}
interface ImasterlistRef {
  getData: () => Idata;
  clearAll: () => boolean;
}
interface IHeaderId {
  help_id?: number | null;
  help_content_sequence_id?: number | null;
}
const Sym_help_setup_sec = ({ help_id }: IProps) => {
  const [HelpContentSeqId, setHelpContentSeqId] = React.useState<IHeaderId>({
    help_id: help_id ? help_id : 0,
    help_content_sequence_id: 0
  });
  const UpdateButtonRef = React.useRef(null);
  const [checkSelected, setCheckSelected] = React.useState<boolean>(false);
  const [checkSelected1, setCheckSelected1] = React.useState<boolean>(false)
  const HelpMasterSeqRef = React.useRef<ImasterRef>(null);
  const HelpMasterRef = React.useRef<ImasterlistRef>(null);
  const [open, setOpen] = React.useState<boolean>(false);
  // const [MasterOpen, setMasterOpen] = React.useState<boolean>(false);
  const [sectionProperties, setSectionProperties] = React.useState<Isaving>({
    isNewLoading: false,
    issaving: false,
    isNewLoading1: false,
    isSavingLoading1: false,
    isSavingLoading2: false,
    isNewLoading2: false,
    sectionKey: uuidv4(),
    isNavigator: false,
    isNavigator1: false,
    iscopy: false
  });
  const [updateProperties, setupdateProperties] = React.useState({
    isDisable: false,
    isCancel: false,
    isEditing: false,
  })
  const [validProperties, setValidProperties] = React.useState({
    isAction: "",
    isValid: true,
  })
  const [updateProperties2, setupdateProperties2] = React.useState({
    isDisable: false,
    isCancel: false,
    isEditing: false,
  })
  const [validProperties2, setValidProperties2] = React.useState({
    isAction: "",
    isValid: true,
  })
  const [helpData, setHelpData] = React.useState<any>({});
  const [showMasterSection, setShowMasterSection] = React.useState(false);
  // console.log("")/
  const { SessionUser, isAuthLoading } = useCheckAuthentication();
  const formMethods = useForm({
    mode: "onBlur",
    // defaultValues: defaultValue,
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
  const segmentDisable = (disabled?: boolean, isCancel?: boolean, isEditing?: boolean) => {
    setupdateProperties((prev) => ({
      ...prev,
      isDisable: disabled ?? false,
      isCancel: isCancel ?? false,
      isEditing: isEditing ?? false
    }))

  }
  const handleOnSubheaderButtonClick = (flag: buttonCodes, value: string) => {
    if (flag === "UPDATE") {
      handleOnMasterUpdateClick()
    }
  }
  const segmentDisable2 = (disabled?: boolean, isCancel?: boolean, isEditing?: boolean) => {
    setupdateProperties2((prev) => ({
      ...prev,
      isDisable: disabled ?? false,
      isCancel: isCancel ?? false,
      isEditing: isEditing ?? false
    }))

  }
  const handleOnSubheaderButtonClick2 = (flag: buttonCodes, value: string) => {
    if (flag === "UPDATE") {
      handleOnUpdateClick()
    }
  }


  React.useEffect(() => {
    const myEffectFun2 = async () => {
      if (help_id && help_id > 0) {
        setHelpContentSeqId({
          help_id: help_id,
          help_content_sequence_id: 0
        });
      }
    }
    myEffectFun2();
  }, [help_id]);
  const onHandlePopupOpenClose = React.useCallback((isOpen: boolean) => {
    React.startTransition(() => {
      setOpen(isOpen)
    });

  }, [])
  const HelpContentCall = React.useCallback((help_data?: any) => {
    debugger;
    setHelpData(help_data ?? {});
  }, [helpData])
  const handleOnClick = async (flag: string) => {
    if (flag == 'SAVE') {
      handleOnSave()

    } else if (flag === "NEW") {
      setSectionProperties((prev) => ({ ...prev, isNewLoading: true, isNavigator: false }))
      setHelpContentSeqId({ help_id: 0, help_content_sequence_id: 0 });
      window.history.replaceState(null, '', window.location.pathname);
      await HelpMasterSeqRef?.current?.clearAll();
      await HelpMasterRef?.current?.clearAll();
      setupdateProperties((prev) => ({
        ...prev,
        isDisable: false,
        isEditing: false,
      }));
      setSectionProperties((prev) => ({ ...prev, isNewLoading: false, isNavigator: false }))
      setCheckSelected(true);
      setCheckSelected1(true);
      setShowMasterSection(false);
      setHelpData({})
    }
  }
  const handleOnMasterSave = async (flag: string) => {
    setSectionProperties((prev) => ({
      ...prev,
      isSavingLoading1: true,
      iscopy: true
    }));
    const helpMasterData = await HelpMasterRef?.current?.getData();
    if (
      helpMasterData === undefined ||
      helpMasterData === null ||
      helpMasterData.isValidated === false
    ) {
      setSectionProperties((prev) => ({
        ...prev,
        isSavingLoading1: false,
        iscopy: false
      }));
      return;
    }

    const jsonobj = {
      "json_help_master_list": JSON.stringify([{
        ...helpMasterData?.param,
        txt_help_code: checkTransformCode(helpMasterData?.param?.txt_help_code)
      }]),
      "web_page_url": "",
      "status": true,
      "user_id": 0,
      "session_id": "",
      "language_id": 0,
      "location_id": 0,
      "installation_id": 1,
      "org_id": 5,
      "json_filter": flag === 'COPY' ? JSON.stringify({ Flag: 'COPY', help_id: HelpContentSeqId?.help_id }) : null

    }
    // console.log("jsonobj", jsonobj);
    try {
      setSectionProperties((prev) => ({ ...prev, isSavingLoading1: true, iscopy: true }))
      const res = await InsertUpdateHelpMasterListEP(jsonobj);
      toast[res.action as 'success' | 'error'](res?.title);
      setSectionProperties((prev) => ({ ...prev, isSavingLoading1: false, isNavigator: true, iscopy: false }))

      if (res?.data[0]?.help_id > 0) {
        const newUrl = `/help_center/sym_help_setup?help_id=${res?.data[0]?.help_id}`;
        window.history.replaceState(null, "", newUrl);
      }

    } catch (error) {
      toast.error("something went wrong!");
    } finally {
      setSectionProperties((prev) => ({
        ...prev,
        isSavingLoading1: false,
        iscopy: false
      }));
    }
  }
  const handleOnMasterUpdateClick = async () => {
    setSectionProperties((prev) => ({
      ...prev,
      isSavingLoading1: true,
    }));
    const helpMasterData = await HelpMasterRef?.current?.getData();
    if (
      helpMasterData === undefined ||
      helpMasterData === null ||
      helpMasterData.isValidated === false
    ) {
      setSectionProperties((prev) => ({
        ...prev,
        isSavingLoading1: false,
        iscopy: false
      }));
      setupdateProperties((prev) => ({
        ...prev,
        isDisable: false,
        isEditing: true,
      }));
      return;
    }

    const jsonobj = {
      "json_help_master_list": JSON.stringify([{
        ...helpMasterData?.param,
        txt_help_code: checkTransformCode(helpMasterData?.param?.txt_help_code)
      }]),
      "web_page_url": "",
      "status": true,
      "user_id": 0,
      "session_id": "",
      "language_id": 0,
      "location_id": 0,
      "installation_id": 1,
      "org_id": 5,
      "json_filter": null

    }
    // console.log("jsonobj", jsonobj);
    try {
      setSectionProperties((prev) => ({ ...prev, isSavingLoading1: true, }))
      const res = await InsertUpdateHelpMasterListEP(jsonobj);
      toast[res.action as "success" | "error"](res?.title);
      if (res?.action === "success") {
        setupdateProperties((prev) => ({
          ...prev,
          isDisable: true,
          isEditing: false,
        }));

        setValidProperties((x) => ({
          ...x,
          isValid: true,
          isAction: "success",
        }));
        await ListRef();
      } else {
        setValidProperties((x) => ({
          ...x,
          isValid: false,
          isAction: "",
        }));
      }


    } catch (error) {
      toast.error("Something went wrong during update!");
    } finally {
      setSectionProperties((prev) => ({
        ...prev,
        isSavingLoading1: false,
      }));
    }
  };
  const handleOnSave = async () => {
    setSectionProperties((prev) => ({
      ...prev,
      isSavingLoading2: true,
    }));
    const helpMasterData = await HelpMasterSeqRef?.current?.getData();
    if (
      helpMasterData === undefined ||
      helpMasterData === null ||
      helpMasterData.isValidated === false
    ) {
      setSectionProperties((prev) => ({
        ...prev,
        isSavingLoading2: false,
      }));
      return;
    }

    const jsonobj = {
      "json_help_setup": JSON.stringify([{
        ...helpMasterData?.param,
        help_id: HelpContentSeqId?.help_id,
        help_content_detail_id: helpMasterData?.param?.ddl_help_id?.content_id ?? helpMasterData?.param?.help_content_detail_id
      }]),
      "web_page_url": window.location.pathname.substring(1),
      "status": true,
      "user_id": 0,
      "session_id": "",
      "language_id": 0,
      "location_id": 0,
      "installation_id": 1,
      "org_id": 5,
      "json_filter": ""
    }
    // console.log("jsonobj", jsonobj);
    try {
      setSectionProperties((prev) => ({ ...prev, isSavingLoading2: true }))
      const res = await InsertUpdateHelpSetupEP(jsonobj);
      toast[res.action as 'success' | 'error'](res?.title);
      setSectionProperties((prev) => ({ ...prev, isSavingLoading2: false, isNavigator1: true }))

      if (res?.data[0]?.help_content_sequence_id > 0) {
        setHelpContentSeqId(prev => ({
          ...prev,
          help_content_sequence_id: res?.data[0]?.help_content_sequence_id,
        }));
      }

    } catch (error) {
      // toast.error("something went wrong!");s
    } finally {
      setSectionProperties((prev) => ({
        ...prev,
        isSavingLoading2: false,
      }));
    }
  }
  const handleOnUpdateClick = async () => {
    setSectionProperties((prev) => ({
      ...prev,
      isSavingLoading2: true,
    }));
    const helpMasterData = await HelpMasterSeqRef?.current?.getData();
    if (
      helpMasterData === undefined ||
      helpMasterData === null ||
      helpMasterData.isValidated === false
    ) {
      setSectionProperties((prev) => ({
        ...prev,
        isSavingLoading2: false,
      }));
      setupdateProperties2((prev) => ({
        ...prev,
        isDisable: false,
        isEditing: true,
      }));
      return;
    }

    const jsonobj = {
      "json_help_setup": JSON.stringify([{
        ...helpMasterData?.param,
        help_id: HelpContentSeqId?.help_id,
        help_content_detail_id: helpMasterData?.param?.ddl_help_id?.content_id ?? helpMasterData?.param?.help_content_detail_id
      }]),
      "web_page_url": window.location.pathname.substring(1),
      "status": true,
      "user_id": 0,
      "session_id": "",
      "language_id": 0,
      "location_id": 0,
      "installation_id": 1,
      "org_id": 5,
      "json_filter": ""
    }
    // console.log("jsonobj", jsonobj);
    try {
      setSectionProperties((prev) => ({ ...prev, isSavingLoading2: true }))
      const res = await InsertUpdateHelpSetupEP(jsonobj);
      toast[res.action as "success" | "error"](res?.title);
      if (res?.action === "success") {
        setupdateProperties((prev) => ({
          ...prev,
          isDisable: true,
          isEditing: false,
        }));

        setValidProperties2((x) => ({
          ...x,
          isValid: true,
          isAction: "success",
        }));
        await ListRef();
      } else {
        setValidProperties2((x) => ({
          ...x,
          isValid: false,
          isAction: "",
        }));
      }


    } catch (error) {
      toast.error("Something went wrong during update!");
    } finally {
      setSectionProperties((prev) => ({
        ...prev,
        isSavingLoading2: false,
      }));
    }
  };
  const handleOnNew = async (flag: string) => {
    if (flag == 'MASTER') {
      setSectionProperties((prev) => ({ ...prev, isNewLoading1: true, isNavigator: false }))
      setHelpContentSeqId({ help_id: 0, help_content_sequence_id: 0 });
      window.history.replaceState(null, '', window.location.pathname);
      setupdateProperties((prev) => ({
        ...prev,
        isDisable: false,
        isEditing: false,
      }));
      await HelpMasterRef?.current?.clearAll();
      setSectionProperties((prev) => ({ ...prev, isNewLoading1: false, isNavigator: false }))
      setCheckSelected(true);
      setShowMasterSection(false);
      setHelpData({})
    } else if (flag === "SETUP") {
      setSectionProperties((prev) => ({ ...prev, isNewLoading2: true, isNavigator: false }))
      await HelpMasterSeqRef?.current?.clearAll();
      setupdateProperties2((prev) => ({
        ...prev,
        isDisable: false,
        isEditing: false,
      }));
      setHelpContentSeqId(prev => ({
        ...prev,
        help_content_sequence_id: 0,
      }));
      setSectionProperties((prev) => ({ ...prev, isNewLoading2: false, isNavigator: false }))
      setCheckSelected1(true);
      setShowMasterSection(false);
      setHelpData({})
    }
  }
  const { data: MasterList, isLoading: isListLoading, isFetching: isListFetching, refetch: ListRef } = useQuery({
    queryKey: ['HelpMasterListKey', HelpContentSeqId?.help_id],
    enabled: Number(HelpContentSeqId?.help_id) > 0,
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const json_filter = JSON.stringify({ "help_id": HelpContentSeqId?.help_id });
      return await GetHelpMasterListEP("", '', true, 5, 1, json_filter)
    }
  });
  React.useEffect(() => {
    if (Number(HelpContentSeqId?.help_id) > 0) {
      setupdateProperties((prev) => ({
        ...prev,
        isDisable: true,
        isEditing: false
      }))

    }
  }, [Number(HelpContentSeqId?.help_id)])
  const {
    isLoading: isDetailsLoading,
    error: DetailsErrors,
    data: HelpSetUpDetails,
    refetch: HelpSetUpDetailsref,
  } = useQuery({
    queryKey: ["ContentDetails", HelpContentSeqId?.help_content_sequence_id],
    enabled: Number(HelpContentSeqId?.help_content_sequence_id) > 0,
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetHelpSetupDetailsEP(Number(HelpContentSeqId?.help_content_sequence_id), true, 5, 1, "");
    },
  });
  React.useEffect(() => {
    if (Number(HelpContentSeqId?.help_content_sequence_id) > 0) {
      setupdateProperties2((prev) => ({
        ...prev,
        isDisable: true,
        isEditing: false
      }))

    }
  }, [Number(HelpContentSeqId?.help_content_sequence_id)])
  const {
    isLoading: isUserpremissionLoading,
    error: Userpremissionerror,
    data: UserPremissionDetails,
    isFetching: isUserPremissionFetching,
    isError: isUserPremissionError,
    refetch: Userpremissionref,
  } = useQuery({
    queryKey: ["UserSetupPremissionDetailkey"],
    // enabled: Number(patientId) > 0,
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetUserPermissionEP(
        "help_center/sym_help_setup",
        true,
        5,
        1,
        ""
      );
    },
  });
  const isViewAllowedList = React.useMemo(() => {
    const segmentList = UserPremissionDetails?.data?.segment_list || [];

    const allowedSegment = segmentList?.find(
      (segment: ISegment) =>
        segment?.segment_code === 'tab_popup_help_setup'
    );

    return allowedSegment;
  }, [UserPremissionDetails?.data]);
  const isViewAllowedSetUp = React.useMemo(() => {
    const segmentList = UserPremissionDetails?.data?.segment_list || [];

    const allowedSegment = segmentList?.find(
      (segment: ISegment) =>
        segment?.segment_code === 'tab_help_setup'
    );

    return allowedSegment;
  }, [UserPremissionDetails?.data]);
  const {
    isLoading: isFormLoading,
    error: formError,
    data: formData,
    isFetching: isFormFetching,
    isError: isFormError,
    isRefetching: isFormRefetching,
    refetch,
  } = useQuery({
    queryKey: ["sym_help_setup"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let resForm = await GetUserFormRuleEP("sym_help_setup");
      if (resForm) {
        return resForm.data[0];
      } else {
        return {};
      }
    },
  });
  React.useEffect(() => {
    if (MasterList?.data !== null && MasterList?.data) {
      setCheckSelected(false)
    }
    if (HelpSetUpDetails?.data !== null && HelpSetUpDetails?.data) {
      setCheckSelected1(false)
    }
  }, [MasterList?.data, HelpSetUpDetails?.data])

  const segmentColValues: IHelpSetupFormTabs | undefined = React.useMemo(() => {
    const segmentValues: IHelpSetupFormTabs = {};
    if (!isFormError && (formData)) {
      for (const [key, value] of Object.entries(formData)) {
        if (Array.isArray(value)) {
          for (const f_tabs of value) {
            segmentValues[f_tabs.tab_internal_control_id as unknown as "tab_help_setup"] = f_tabs;
            for (const c_tabs of Object.entries(f_tabs)) {
              var ccl = new Map();
              if (Array.isArray(c_tabs[1])) {
                for (const f_ccl of c_tabs[1]) {
                  ccl.set(f_ccl.column_internal_control_id, f_ccl);
                }
                if (segmentValues) {
                  segmentValues[f_tabs?.tab_internal_control_id as unknown as "tab_help_setup"]!.columns = Object.fromEntries(ccl);
                }
              }
            }
          }
        }
      }

      return {
        ...segmentValues as IHelpSetupFormTabs,
        column_form_rule_id: formData?.column_form_rule_id as Number,
        form_name: formData?.form_name as string,
        display_name: formData?.display_name as string
      } as IHelpSetupFormTabs;
    }
  }, [formData]);
  const mSetupDetails = React.useMemo(() => {
    if (HelpSetUpDetails?.data) {
      const vContent = HelpSetUpDetails?.data[0];
      return {
        help_content_sequence_id: vContent?.help_content_sequence_id ?? null,
        ddl_module: vContent?.ddl_module ?? null,
        ddl_web_page: vContent?.ddl_web_page ?? null,
        ddl_help_id: vContent?.ddl_help_id ?? null,
        ddl_layout_type: vContent?.ddl_layout_type ?? "",
        txt_short_description: vContent?.txt_short_description ?? "",
        txt_long_description: vContent?.txt_long_description ?? "",
        ddl_layout_content_alignment: vContent?.ddl_layout_content_alignment ?? "",
        txt_sequence: vContent?.txt_sequence ?? "",
        txt_md_value: vContent?.txt_md_value ?? "",
        txt_sm_value: vContent?.txt_sm_value ?? "",
        txt_layout_style: vContent?.txt_layout_style ?? "",
        txt_css_style: vContent?.txt_css_style ?? "",
        help_content_detail_id: vContent?.help_content_detail_id ?? null,
        swt_status: vContent?.status ?? false
      }

    }
  }, [HelpSetUpDetails?.data]);
  React.useEffect(() => {
    if (updateProperties?.isCancel) {
      reset({ ...mSetupDetails })
    }
  }, [updateProperties?.isCancel, mSetupDetails])
  const mMasterDetails = React.useMemo(() => {
    if (MasterList?.data) {
      const vContent = MasterList?.data[0];
      return {
        help_id: vContent?.help_id || null,
        ddl_module_id: vContent?.module_id || null,
        ddl_web_page_id: vContent?.web_page_id || null,
        txt_help_code: vContent?.help_code || "",
        txt_help_name: vContent?.help_name || "",
        txt_short_desc: vContent?.help_short_description || "",
        txt_long_desc: vContent?.help_long_description || "",
        swt_status: vContent?.Status_code || false,
        web_page_name: vContent?.web_page_name || '',
        status_id: vContent?.status_id || ''
      }
    }
  }, [MasterList?.data])
  React.useEffect(() => {
    if (updateProperties?.isCancel) {
      reset({ ...mMasterDetails })
    }
  }, [updateProperties?.isCancel, mMasterDetails])
  React.useEffect(() => {
    debugger;
    if (helpData?.content_id) {
      setShowMasterSection(!!helpData?.content_id);
    } else if (helpData?.help_content_detail_id) {
      setShowMasterSection(!!helpData?.help_content_detail_id);
    } else {
      setShowMasterSection(false);
    }

  }, [helpData]);


  // console.log("isViewAllowedList", isViewAllowedList)
  if (isFormLoading === true && isFormError === false) {
    return (
      <Loader1
        msg={isFormLoading === true ? "Loading..." : "Checking.."}
      ></Loader1>
    );
  }
  if (isFormError) {
    throw new CustomPageLoadError("SERVER_ERROR", "E0001", "sym_help_setup", "sym_help_setup", null, "System error message", "Custom", "Oh no! Something went wrong.")
  }
  return (
    <React.Fragment>
      <FormProvider {...formMethods}>
        {isFormError ? (
          <Button sx={{ alignSelf: "center", my: 1, mx: 1 }} startDecorator={<ReplayIcon></ReplayIcon>} variant='soft' loading={isFormLoading || isFormFetching || isFormRefetching} color='warning' onClick={() => {
            setSectionProperties(prev => ({ ...prev, sectionKey: uuidv4() }))
          }}>Reload</Button>
        ) : (
          <Stack sx={{ flexDirection: "row", gap: '12px', flex: 1 }}>
            <ErrorBoundary fallback={<div>Something went wrong...!</div>}>
              <Stack sx={{ flexDirection: "column", gap: '12px', flex: 1 }}>
                <ActionContainer renderFilters={undefined} renderMain={undefined}>
                  <Stack about="actionstack" sx={headerStackFluid1CSS}>
                    <ButtonContainer
                      P_ButtonSet={{
                        isNewVisible: true,
                        isNewLoading: sectionProperties.isNewLoading,
                        isSaveVisible: false,
                        // isSaveLoading: sectionProperties.isSavingLoading,
                      }}
                      handleOnSubheaderButtonClick={handleOnClick}>
                      {Number(HelpContentSeqId?.help_id) > 0 && (

                        <Button
                          onClick={() => onHandlePopupOpenClose(true)}
                          startDecorator={<FullscreenIcon fontSize="small" />}>
                          {"Preview"}
                        </Button>
                      )}

                    </ButtonContainer>
                  </Stack>
                </ActionContainer>
                <Grid container sx={{ ...containerSpacing1CSS }}>
                  {(segmentColValues?.tab_popup_help_setup?.tab_visibility && isViewAllowedList?.segment_view_allowed) && (
                    <Grid xs={12}>
                      <LayoutSet1
                        title={segmentColValues?.tab_popup_help_setup?.tab_display_name_1}
                        toolbar={<Stack direction={'row'} about="accordionToolbarContainer"
                          spacing={1}
                          justifyContent="center"
                          alignItems="center"
                          sx={{ display: "flex", }}>
                          {segmentColValues?.tab_popup_help_setup?.columns?.btn_new?.column_visibility && (
                            <Button
                              loading={sectionProperties.isNewLoading1}
                              onClick={() => handleOnNew('MASTER')}
                              size='sm'
                              variant="soft"
                              color="primary" startDecorator={<AddIcon fontSize='small' />}>{segmentColValues?.tab_popup_help_setup?.columns?.btn_new?.column_display_name_1}</Button>
                          )}

                          {(segmentColValues?.tab_popup_help_setup?.columns?.btn_save?.column_visibility && Number(HelpContentSeqId?.help_id) === 0 && isViewAllowedList?.segment_add_allowed) &&
                            (
                              <Button
                                loading={sectionProperties.isSavingLoading1}
                                onClick={() => handleOnMasterSave('')}
                                color="primary"
                                startDecorator={<SaveIcon sx={{ ...iconSize_14px }} />}
                              >
                                {"Save"}
                              </Button>

                            )}
                          {(Number(HelpContentSeqId?.help_id) > 0) && (


                            <UpdateButtonContainer
                              handleOnSubheaderButtonClick={handleOnSubheaderButtonClick}
                              id={Number(HelpContentSeqId?.help_id)}
                              P_ButtonSet={{
                                isUpdateVisible: true,
                                // isEditVisible: isViewAllowed?.segment_update_allowed ? true : false,
                                isEditVisible: isViewAllowedList?.segment_update_allowed ? true : false,
                                isCancelVisible: true,
                                isUpdateLoading: sectionProperties.isSavingLoading1,
                                // isEditLoading: false,
                                // isCancelLoading: false,
                              }}
                              is_Disable={segmentDisable}
                              is_Valid={{
                                valid: validProperties?.isValid,
                                action: validProperties?.isAction
                              }}
                              ref={UpdateButtonRef}
                            >

                            </UpdateButtonContainer>


                          )}


                          {Number(HelpContentSeqId?.help_id) > 0 && isViewAllowedList?.segment_download_allowed && (
                            <Button
                              loading={sectionProperties.iscopy}
                              onClick={() => handleOnMasterSave("COPY")}
                              size='sm'
                              color="primary" startDecorator={<ContentCopyIcon fontSize='small' />}>{"Copy"}</Button>
                          )}

                        </Stack>}>
                        <Sym_setup_help_master_list_seg tab_popup_help_setup={segmentColValues?.tab_popup_help_setup}
                          mMasterDetails={mMasterDetails}
                          updateProperties={updateProperties?.isDisable}
                          help_id={Number(HelpContentSeqId?.help_id)}

                          ref={HelpMasterRef}
                        />
                      </LayoutSet1>
                    </Grid>
                  )}

                  {(segmentColValues?.tab_help_setup?.tab_visibility && Number(HelpContentSeqId?.help_id) > 0 && isViewAllowedSetUp?.segment_view_allowed) && (
                    <Grid xs={12} >
                      <LayoutSet1 title={segmentColValues?.tab_help_setup?.tab_display_name_1 || "Help Content Setup"}
                        subtitle={
                          <Typography>
                            {mMasterDetails?.txt_help_code
                              && (
                                <Tooltip arrow title={"Code"}>
                                  <span>{mMasterDetails?.txt_help_code
                                  }</span>
                                </Tooltip>
                              )}
                            {mMasterDetails?.txt_help_name && (
                              <>
                                {" | "}
                                <Tooltip arrow title={"Help Name"}>
                                  <span>{mMasterDetails?.txt_help_name}</span>
                                </Tooltip>
                              </>
                            )}
                            {mMasterDetails?.web_page_name && (
                              <>
                                {" | "}
                                <Tooltip arrow title={"Web Page Name"}>
                                  <span>
                                    {mMasterDetails?.web_page_name}
                                  </span>
                                </Tooltip>
                              </>
                            )}

                          </Typography>
                        }
                        toolbar={<Stack direction={'row'}
                          spacing={1}
                          justifyContent="center"
                          alignItems="center"
                          sx={{ display: "flex", }}>
                          {segmentColValues?.tab_popup_help_setup?.columns?.btn_new?.column_visibility && (
                            <Button
                              loading={sectionProperties.isNewLoading2}
                              onClick={() => handleOnNew('SETUP')}
                              size='sm'
                              variant="soft"
                              color="primary" startDecorator={<AddIcon fontSize='small' />}>{segmentColValues?.tab_popup_help_setup?.columns?.btn_new?.column_display_name_1}</Button>
                          )}

                          {(segmentColValues?.tab_popup_help_setup?.columns?.btn_save?.column_visibility && Number(HelpContentSeqId?.help_content_sequence_id) <= 0 && isViewAllowedSetUp?.segment_add_allowed) && (
                            <Button
                              loading={sectionProperties.isSavingLoading2}
                              onClick={handleOnSave}
                              color="primary" startDecorator={<SaveIcon sx={{ ...iconSize_14px }} />}>
                              {"Save"}

                            </Button>
                          )}
                          {Number(HelpContentSeqId?.help_content_sequence_id) > 0 && isViewAllowedSetUp?.segment_update_allowed && (


                            <UpdateButtonContainer
                              handleOnSubheaderButtonClick={handleOnSubheaderButtonClick2}
                              id={Number(HelpContentSeqId?.help_content_sequence_id)}
                              P_ButtonSet={{
                                isUpdateVisible: true,
                                // isEditVisible: isViewAllowed?.segment_update_allowed ? true : false,
                                isEditVisible: isViewAllowedSetUp?.segment_update_allowed,
                                isCancelVisible: true,
                                isUpdateLoading: sectionProperties.isSavingLoading2,
                                // isEditLoading: false,
                                // isCancelLoading: false,
                              }}
                              is_Disable={segmentDisable2}
                              is_Valid={{
                                valid: validProperties2?.isValid,
                                action: validProperties2?.isAction
                              }}
                              ref={UpdateButtonRef}
                            >

                            </UpdateButtonContainer>


                          )}

                        </Stack>}>
                        <Sym_help_setup_seg
                          ref={HelpMasterSeqRef}
                          tab_help_setup={segmentColValues?.tab_help_setup}
                          tab_popup_help_setup={segmentColValues?.tab_popup_help_setup}
                          mSetupDetails={mSetupDetails}
                          updateProperties={updateProperties2?.isDisable}
                          HelpContentCall={HelpContentCall}
                        />
                      </LayoutSet1>
                    </Grid>

                  )}


                  {open && (
                    <Sym_help_setup_grid_pop_up_seg
                      open={open}
                      web_page_name={mMasterDetails?.web_page_name}
                      onHandlePopupOpenClose={onHandlePopupOpenClose}
                      help_id={Number(HelpContentSeqId?.help_id)}
                      Status_code={mMasterDetails?.swt_status} />
                  )}

                  {(showMasterSection || helpData?.content_id || helpData?.help_content_detail_id) && (
                    <Grid xs={12}>
                      <Sym_help_master_sec
                        Onshow="SET_UP"
                        help_content_detail_id={helpData?.content_id ?? helpData?.help_content_detail_id}
                      />
                    </Grid>
                  )}

                </Grid>


              </Stack>
            </ErrorBoundary>
            <NavigatorContainer formControlSx={{
              backgroundColor: "white",
              background: "white", border: "none",
            }}
              height="100vh"
            >
              < Grid xs={12} container sx={{ flexDirection: "column", justifyContent: "space-between", width: "100%", margin: 0, alignItems: "center", gap: "1px" }}>
                {/* <Stack sx={{ height: "100vh", width: "100%", position: "sticky", top: 0 }}> */}
                {/* <NavigatorContainer height={"50vh"}> */}
                {segmentColValues?.tab_help_setup_nav1?.tab_visibility && (

                  <Grid xs={12} sx={{
                    height: "44.5vh", width: "100%", position: "absolute", top: 0
                    , background: "#e8f9fd45",
                    borderColor: "rgb(177 207 237)",
                    borderWidth: ".66px",
                    borderStyle: "solid", borderRadius: 'sm',
                  }} >
                    <Sym_help_setup_nav1_seg tab_help_setup_nav1={segmentColValues?.tab_help_setup_nav1}
                      sectionProperty={sectionProperties.isNavigator} checkSelected={checkSelected} HelpContentSeqId={Number(HelpContentSeqId?.help_id)} />

                  </Grid>)}
                {/* </NavigatorContainer>
                <NavigatorContainer height={"50vh"}> */}
                {segmentColValues?.tab_help_setup_nav2?.tab_visibility && (
                  <Grid key={Number(HelpContentSeqId?.help_id)} xs={12} sx={{
                    height: "53.5vh", width: "100%", position: "absolute", bottom: 0
                    , background: "#e8f9fd45",
                    borderColor: "rgb(177 207 237)",
                    borderWidth: ".66px",
                    borderStyle: "solid", borderRadius: 'sm',
                  }}>
                    {/* <Divider sx={{ my: '3px', height: "1px" }}></Divider> */}
                    <Sym_help_setup_nav2_seg
                      tab_help_setup_nav2={segmentColValues?.tab_help_setup_nav2}
                      helpId={Number(HelpContentSeqId?.help_id)} setHelpContentSeqId={setHelpContentSeqId}
                      HelpContentSeqId={Number(HelpContentSeqId?.help_content_sequence_id)}
                      sectionProperty={sectionProperties.isNavigator1} checkSelected={checkSelected1} />

                  </Grid>
                )}
                {/* </NavigatorContainer> */}
                {/* </Stack> */}
              </Grid>
            </NavigatorContainer>
          </Stack>
        )
        }
      </FormProvider >
    </React.Fragment >
  );
};
export default React.memo(Sym_help_setup_sec);
Sym_help_setup_sec.displayName = "Sym_help_setup_sec";
