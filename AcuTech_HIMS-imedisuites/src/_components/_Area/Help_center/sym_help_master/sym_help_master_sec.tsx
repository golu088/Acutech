"use client";
import { Button, Grid, Stack } from "@mui/joy";
import * as React from "react";
import Sym_help_master_seg from "./sym_help_master_seg";
import { containerSpacing1CSS, headerStackFluid1CSS } from "@acutech_appearance/customStyle";
import { useCheckAuthentication } from '@acutech_hooks/useAuthentication';
import NavigatorContainer from "@acutech_CONTAINTER/NavigatorContainer";
import ReplayIcon from "@mui/icons-material/Replay";
import Sym_help_master_nav_seg from "./sym_help_master_nav_seg";
import { FormProvider, useForm } from "react-hook-form";
import { ErrorBoundary } from "react-error-boundary";
import ActionContainer from "@acutech_CONTAINTER/ActionContainer";
import ButtonContainer from "@acutech_CONTAINTER/ButtonContainer";
import { v4 as uuidv4 } from "uuid";
import { useQuery } from "@tanstack/react-query";
import { CustomPageLoadError } from '@acutech_utils/uErrors/CustomPageLoadError';
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import { IHelpMasterFormTabs, Isaving } from "./Isym_help_master_sec";
import { GetHelpMasterDetailsEP, InsertUpdateHelpMasterEP } from "@acutech_WEP_MASTER/SYM/sym_help_masterWEB/sym_help_masterWEB";
import { toast } from "react-toastify";
import { checkTransformCode } from "@acutech_utils/appConstants";
import Loader1 from "../../../_Layouts/Loader1";
import { iconSize_14px } from "@acutech_appearance/iconSize";
import SaveIcon from '@mui/icons-material/Save';
import LayoutSet1 from "../../../_Layouts/LayoutSet1";
import AddIcon from '@mui/icons-material/Add';
import UpdateButtonContainer, { buttonCodes } from "@acutech_CONTAINTER/UpdateButtonContainer";
import dynamic from "next/dynamic";
import { GetUserPermissionEP } from "@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/sym_user_permissionsWEB";
import { IPermissionData } from "@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/Isym_user_permissionsWEB";
import { ISegment } from "@acutech_modules/FDS/fds_patient_registration_form/IRegistrationForm";

const Sym_master_help_Iframe_popup = dynamic(() => import("./sym_master_help_Iframe_popup"), { ssr: false })

interface IDefault {
  help_content_detail_id: number | null;
  ddl_content_type: string;
  chk_text_content?: string;
  txt_url?: string;
  txt_link?: string;
  txt_link_title?: string;
  txt_content_code?: string;
  swt_status?: boolean;
  txt_content_display_name?: string;
}
interface Idata {
  isValidated?: boolean;
  param?: IDefault;
}
interface Iprops {
  help_content_detail_id: number;
  Onshow?: string;
  layout?: string | null;
}
interface ImasterRef {
  getData: () => Idata;
  clearAll: () => boolean;
}
const Sym_help_master_sec = ({ help_content_detail_id, Onshow, layout }: Iprops) => {
  const [ContentId, setContentId] = React.useState(0);
  const [checkSelected, setCheckSelected] = React.useState<boolean>(false)
  const HelpMasterRef = React.useRef<ImasterRef>(null);
  const [MasterOpen, setMasterOpen] = React.useState<boolean>(false);
  const UpdateButtonRef = React.useRef(null);
  const [sectionProperties, setSectionProperties] = React.useState<Isaving>({
    issaving: false,
    isNewLoading: false,
    isSavingLoading: false,
    sectionKey: uuidv4(),
    isNavigator: false
  });

  const [updateProperties, setupdateProperties] = React.useState({
    isDisable: false,
    isCancel: false,
    isEditing: false,
  })
  // const [shouldFocusError, setShouldFocusError] = React.useState<boolean>();

  const [validProperties, setValidProperties] = React.useState({
    isAction: "",
    isValid: true,
  })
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
      handleOnUpdateClick()
    }
  };
  const onHandlePopupmasterOpenClose = React.useCallback((isOpen: boolean) => {
    React.startTransition(() => {
      setMasterOpen(isOpen)
    });

  }, [])
  const handleOnClick = async (flag: string) => {
    if (flag == 'SAVE') {
      handleOnSave()

    } else if (flag === "NEW") {
      if (layout !== 'IFRAME') {
        window.history.replaceState(null, "", window.location.pathname);

        setSectionProperties((prev) => ({ ...prev, isNewLoading: true, isNavigator: false }))
        setContentId(0);
        window.history.replaceState(null, '', window.location.pathname);
        await HelpMasterRef?.current?.clearAll();
        setSectionProperties((prev) => ({ ...prev, isNewLoading: false, isNavigator: false }))
        setCheckSelected(true);
        setupdateProperties((prev) => ({
          ...prev,
          isDisable: false,
          isEditing: false,
        }));
      } else {
        await HelpMasterRef?.current?.clearAll();
        setContentId(0);
        setSectionProperties((prev) => ({ ...prev, isNewLoading: false, isNavigator: false }))
        setupdateProperties((prev) => ({
          ...prev,
          isDisable: false,
          isEditing: false,
        }));
      }
    }
    else if (flag === 'SETUP_NEW') {
      await onHandlePopupmasterOpenClose(true)
    }
  }

  const {
    isLoading: isUserpremissionLoading,
    error: Userpremissionerror,
    data: UserPremissionDetails,
    isFetching: isUserPremissionFetching,
    isError: isUserPremissionError,
    refetch: Userpremissionref,
  } = useQuery({
    queryKey: ["UserPremissionDetailkey"],
    // enabled: Number(patientId) > 0,
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetUserPermissionEP(
        "help_center/sym_help_master",
        true,
        5,
        1,
        ""
      );
    },
  });
  const {
    isLoading: isDetailsLoading,
    error: DetailsErrors,
    data: ContentData,
    refetch: Contentdataref,
  } = useQuery({
    queryKey: ["ContentDetails", ContentId],
    enabled: Number(ContentId) > 0,
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetHelpMasterDetailsEP(ContentId, "", true);
    },
  });
  React.useEffect(() => {
    const myEffectFun2 = async () => {
      if (help_content_detail_id && help_content_detail_id > 0) {
        setContentId(help_content_detail_id);
        await Contentdataref();
      }
    }
    myEffectFun2();
  }, [help_content_detail_id]);

  React.useEffect(() => {
    if (ContentData?.data !== null && ContentData?.data) {
      setCheckSelected(false)
    }
  }, [ContentData?.data])



  React.useEffect(() => {
    if (Number(ContentId) > 0) {
      setupdateProperties((prev) => ({
        ...prev,
        isDisable: true,
        isEditing: false
      }))

    }
    // setFocus("dt_admission_date_time")
  }, [Number(ContentId)])

  const handleOnSave = async () => {
    setSectionProperties((prev) => ({
      ...prev,
      isSavingLoading: true,
    }));
    const helpMasterData = await HelpMasterRef?.current?.getData();
    if (
      helpMasterData === undefined ||
      helpMasterData === null ||
      helpMasterData.isValidated === false
    ) {
      setSectionProperties((prev) => ({
        ...prev,
        isSavingLoading: false,
      }));
      return;
    }

    const jsonobj = {
      "json_help_master": JSON.stringify([{
        ...helpMasterData?.param,
        txt_content_code: checkTransformCode(helpMasterData?.param?.txt_content_code),
        help_content_detail_id: ContentId ? ContentId : 0,
      }]),
      "editor": encodeURIComponent(helpMasterData?.param?.chk_text_content ?? ''),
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
    // console.log("jsonobj", jsonobj)
    try {
      setSectionProperties((prev) => ({ ...prev, isSavingLoading: true }))
      const res = await InsertUpdateHelpMasterEP(jsonobj);
      toast[res.action as 'success' | 'error'](res?.title);
      setSectionProperties((prev) => ({ ...prev, isSavingLoading: false, isNavigator: true }))

      if (res?.data[0]?.help_content_detail_id > 0) {
        const newUrl = `/help_center/sym_help_master?help_content_detail_id=${res?.data[0]?.help_content_detail_id}`;
        window.history.replaceState(null, "", newUrl);
      }
      if (res?.data[0]?.action === "UPDATE") {
        await Contentdataref();
      }
    } catch (error) {
      // toast.error("something went wrong!");s
    } finally {
      setSectionProperties((prev) => ({
        ...prev,
        isSavingLoading: false,

      }));
    }
  }
  const handleOnUpdateClick = async () => {
    setSectionProperties((prev) => ({
      ...prev,
      isSavingLoading: true,
    }));
    const helpMasterData = await HelpMasterRef?.current?.getData();
    if (
      helpMasterData === undefined ||
      helpMasterData === null ||
      helpMasterData.isValidated === false
    ) {
      setSectionProperties((prev) => ({
        ...prev,
        isSavingLoading: false,
      }));
      setupdateProperties((prev) => ({
        ...prev,
        isDisable: false,
        isEditing: true,
      }));
      return;
    }

    const jsonobj = {
      "json_help_master": JSON.stringify([{
        ...helpMasterData?.param,
        txt_content_code: checkTransformCode(helpMasterData?.param?.txt_content_code),
        help_content_detail_id: ContentId ? ContentId : 0,
      }]),
      "editor": encodeURIComponent(helpMasterData?.param?.chk_text_content ?? ''),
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
    // console.log("jsonobj", jsonobj)
    try {
      setSectionProperties((prev) => ({ ...prev, isSavingLoading: true }))
      const res = await InsertUpdateHelpMasterEP(jsonobj);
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
        await Contentdataref();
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
        isSavingLoading: false,
      }));
    }
  };


  const {
    isLoading: isFormLoading,
    error: formError,
    data: formData,
    isFetching: isFormFetching,
    isError: isFormError,
    isRefetching: isFormRefetching,
    refetch,
  } = useQuery({
    queryKey: ["sym_help_master"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let resForm = await GetUserFormRuleEP("sym_help_master");
      if (resForm) {
        return resForm.data[0];
      } else {
        return {};
      }
    },
  });
  if (isFormError) {
    throw new CustomPageLoadError("SERVER_ERROR", "E0001", "sym_help_setup", "sym_help_setup", null, "System error message", "Custom", "Oh no! Something went wrong.")
  }
  const segmentColValues: IHelpMasterFormTabs | undefined = React.useMemo(() => {
    const segmentValues: IHelpMasterFormTabs = {};
    if (!isFormError && (formData)) {
      for (const [key, value] of Object.entries(formData)) {
        if (Array.isArray(value)) {
          for (const f_tabs of value) {
            segmentValues[f_tabs.tab_internal_control_id as unknown as "tab_help_master"] = f_tabs;
            for (const c_tabs of Object.entries(f_tabs)) {
              var ccl = new Map();
              if (Array.isArray(c_tabs[1])) {
                for (const f_ccl of c_tabs[1]) {
                  ccl.set(f_ccl.column_internal_control_id, f_ccl);
                }
                if (segmentValues) {
                  segmentValues[f_tabs?.tab_internal_control_id as unknown as "tab_help_master"]!.columns = Object.fromEntries(ccl);
                }
              }
            }
          }
        }
      }

      return {
        ...segmentValues as IHelpMasterFormTabs,
        column_form_rule_id: formData?.column_form_rule_id as Number,
        form_name: formData?.form_name as string,
        display_name: formData?.display_name as string
      } as IHelpMasterFormTabs;
    }
  }, [formData]);

  const mContentDetails = React.useMemo(() => {
    if (ContentData && ContentData?.data && ContentId > 0) {
      const vContent = ContentData?.data[0];
      return {
        help_content_detail_id: vContent?.help_content_detail_id,
        ddl_content_type: vContent?.ddl_content_type,
        chk_text_content: vContent?.ddl_content_type !== "LINK" ? decodeURIComponent(vContent?.chk_text_content) : '',
        txt_url: vContent?.txt_url,
        txt_link: vContent?.txt_link,
        txt_link_title: vContent?.ddl_content_type === "LINK" ? decodeURIComponent(vContent?.chk_text_content) : '',
        txt_content_code: vContent?.content_code,
        txt_content_display_name: vContent?.txt_content_display_name !== null ? vContent?.txt_content_display_name : '',
        swt_status: vContent?.status ?? false

      }
    }
  }, [ContentData?.data, ContentId])
  React.useEffect(() => {
    if (updateProperties?.isCancel) {
      reset({ ...mContentDetails })
    }
  }, [updateProperties?.isCancel, mContentDetails])

  // const {
  //   tab_help_masterViewAllowed,
  // } = React.useMemo(() => {
  //   const segmentList = UserPremissionDetails?.data?.segment_list || [];

  //   const getViewAllowed = (code: string) =>
  //     segmentList.find((segment: { segment_code: string; }) => segment.segment_code === code)?.segment_view_allowed ?? false;

  //   return {
  //     tab_help_masterViewAllowed: getViewAllowed('tab_help_master'),
  //   };
  // }, [UserPremissionDetails]);

  const isViewAllowed = React.useMemo(() => {
    const segmentList = UserPremissionDetails?.data?.segment_list || [];

    const allowedSegment = segmentList?.find(
      (segment: ISegment) =>
        segment?.segment_code === 'tab_help_master'
    );

    return allowedSegment;
  }, [UserPremissionDetails?.data]);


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
          <Button sx={{ alignSelf: "center", my: 1, mx: 1 }} startDecorator={<ReplayIcon></ReplayIcon>} variant='soft' loading={isFormLoading || isFormFetching || isFormRefetching} color='warning' onClick={() => {
            setSectionProperties(prev => ({ ...prev, sectionKey: uuidv4() }))
          }}>Reload</Button>
        ) : (
          <Stack sx={{ flexDirection: "row", gap: '12px', flex: 1 }}>
            <ErrorBoundary fallback={<div>Something went wrong...!</div>}>
              <Stack sx={{ flexDirection: "column", gap: '12px', flex: 1 }}>
                {/* <ActionContainer renderFilters={undefined} renderMain={undefined}> */}
                {/* <Stack about="actionstack" sx={headerStackFluid1CSS}> */}
                {/* <ButtonContainer
                    P_ButtonSet={{
                      isNewVisible: true,
                      isNewLoading: sectionProperties.isNewLoading,
                      isSaveVisible: Number(ContentId === 0) ? true : false,
                      isSaveLoading: sectionProperties.isSavingLoading,
                    }}
                    handleOnSubheaderButtonClick={handleOnClick}>
                    {/* {Number(ContentId) > 0 && (
                      <Button
                        loading={sectionProperties.isSavingLoading}
                        onClick={() => handleOnSave()}
                        color="primary"
                        startDecorator={<SaveIcon sx={{ ...iconSize_14px }} />}
                      >Update</Button>
                    )} */}

                {/* </Butto/nContainer> */}
                {/* </Stack> */}
                {/* </ActionContainer> */}
                <Grid key={sectionProperties.sectionKey} container sx={{ ...containerSpacing1CSS }}>
                  {segmentColValues?.tab_help_master?.tab_visibility && isViewAllowed?.segment_view_allowed && (
                    <Grid xs={12}>

                      <LayoutSet1 title={segmentColValues?.tab_help_master?.tab_display_name_1 || "Help Master"}
                        toolbar={<Stack direction={'row'} about="accordionToolbarContainer"
                          spacing={2}
                          justifyContent="center"
                          alignItems="center"
                          sx={{ display: "flex", }}>
                          {isViewAllowed?.segment_download_allowed && (
                            <Button
                              loading={sectionProperties.isNewLoading}
                              onClick={() => handleOnClick(Onshow !== "SET_UP" ? 'NEW' : 'SETUP_NEW')}
                              size='sm'
                              variant="soft"
                              color="primary" startDecorator={<AddIcon fontSize='small' />}>{"New"}</Button>
                          )}
                          {/* {segmentColValues?.tab_popup_help_setup?.columns?.btn_save?.column_visibility && ( */}
                          {/* {Number(HelpContentSeqId?.help_id) */}
                          {Number(ContentId) === 0 && isViewAllowed?.segment_add_allowed && (
                            <Button
                              loading={sectionProperties.isSavingLoading}
                              onClick={() => handleOnClick('SAVE')}
                              color="primary"
                              startDecorator={<SaveIcon sx={{ ...iconSize_14px }} />}
                            >

                              Save
                            </Button>)}
                          {Number(ContentId) > 0 && Onshow !== "SET_UP" && (


                            <UpdateButtonContainer
                              handleOnSubheaderButtonClick={handleOnSubheaderButtonClick}
                              id={Number(ContentId)}
                              P_ButtonSet={{
                                isUpdateVisible: true,
                                // isEditVisible: isViewAllowed?.segment_update_allowed ? true : false,
                                isEditVisible: isViewAllowed?.segment_update_allowed,
                                isCancelVisible: true,
                                isUpdateLoading: sectionProperties.isSavingLoading,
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

                        </Stack>}
                      >
                        <Sym_help_master_seg
                          updateProperties={updateProperties?.isDisable}
                          tab_help_master={segmentColValues?.tab_help_master}
                          ContentId={ContentId}
                          ref={HelpMasterRef} mContentDetails={mContentDetails} /></LayoutSet1>
                    </Grid>
                  )}
                  {MasterOpen && (
                    <Sym_master_help_Iframe_popup open={MasterOpen} content_id={help_content_detail_id} onHandlePopupmasterOpenClose={onHandlePopupmasterOpenClose} />
                  )}

                </Grid>
              </Stack>
            </ErrorBoundary>
            {segmentColValues?.tab_help_master_nav?.tab_visibility && (Onshow !== "SET_UP") && !layout && (
              <NavigatorContainer>
                <ErrorBoundary fallback={<div>Something went wrong...!</div>}>
                  <Sym_help_master_nav_seg
                    sectionProperty={sectionProperties.isNavigator} checkSelected={checkSelected} ContentId={ContentId}
                    tab_help_master_nav={segmentColValues?.tab_help_master_nav} />
                </ErrorBoundary>
              </NavigatorContainer>
            )}


          </Stack>
        )}
      </FormProvider>
    </React.Fragment >
  );
};
export default React.memo(Sym_help_master_sec);
Sym_help_master_sec.displayName = "Sym_help_master_sec";
