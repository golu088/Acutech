"use client";
import { containerSpacing1CSS } from "@acutech_appearance/customStyle";
import { Button, Grid } from "@mui/joy";
import * as React from "react";
import { Stack } from "@mui/joy";
import { headerStackFluid1CSS } from "@acutech_appearance/customStyle";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import NavigatorContainer from "@acutech_CONTAINTER/NavigatorContainer";
import { FormProvider, useForm } from "react-hook-form";
import { ErrorBoundary } from "react-error-boundary";
import ActionContainer from "@acutech_CONTAINTER/ActionContainer";
import ButtonContainer, {
  buttonCodes,
} from "@acutech_CONTAINTER/ButtonContainer";
import { v4 as uuidv4 } from "uuid";
import Sym_user_master_segment from "./sym_user_master_segment";
import Sym_user_profile_grid_segment from "./sym_user_profile_grid_segment";
import { AllCommunityModule, ModuleRegistry } from "ag-grid-community";
import Sym_user_navigator_segment from "./sym_user_navigator_segment";
import Sym_user_profile_navigator_segment from "./sym_user_profile_navigator_segment";
import { useQuery } from "@tanstack/react-query";
import { GetUserPermissionEP } from "@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/sym_user_permissionsWEB";
import {
  GetUserDetailsEP,
  InsertUpdateUserEP,
} from "@acutech_WEP_FORMS/SYM/sym_users/sym_usersWEB";
import { toast } from "react-toastify";
import {
  GetUserJobProfileWebpageListEP,
  InsertUpdateUserJobProfileWebpageEP,
} from "@acutech_WEP_FORMS/SYM/sym_job_profiles_master/sym_job_profiles_masterWEB";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { iconSize_14px } from "@acutech_appearance/iconSize";
import SaveIcon from "@mui/icons-material/Save";
import UpdateButtonContainer from "@acutech_CONTAINTER/UpdateButtonContainer";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import {
  IPermissionData,
  ISegment,
} from "@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/Isym_user_permissionsWEB";
import PersonIcon from "@mui/icons-material/Person";
import { SxProps } from "@mui/material";
import { IModalUserDetails } from "./Isym_user_master";
ModuleRegistry.registerModules([AllCommunityModule]);

const gridItemSx: SxProps = {
  flex: 1,
  width: "100%",
  background: "#e8f9fd45",
  borderColor: "rgb(177 207 237)",
  borderWidth: ".66px",
  borderStyle: "solid",
  borderRadius: "sm",
};

interface IProps {
  user_id?: number | null;
  userPermission: IPermissionData | undefined;
}

interface IDefaultValues { }
interface Idata {
  isValidated?: boolean;
  param?: IDefaultValues;
}

interface IUserRef {
  getData: () => Idata;
  clearAll: () => boolean;
}
interface IProfileRef {
  getData: () => any;
  clearAll: () => any;
}

const Sym_user_master_section = ({ user_id, userPermission }: IProps) => {
  const [UserId, setUserId] = React.useState<Number>(0);
  const [JobProfileId, setJobProfileId] = React.useState<{
    job_profile_master_id: number;
    job_profile_code: string;
  }>({ job_profile_master_id: 0, job_profile_code: "" });
  const [checkSelected, setCheckSelected] = React.useState<boolean>(false);
  const [checkSelected1, setCheckSelected1] = React.useState<boolean>(false);
  const UserRef = React.useRef<IUserRef>(null);
  const ProfileRef = React.useRef<IProfileRef>(null);
  const UpdateButtonRef = React.useRef(null);
  const [sectionProperties, setSectionProperties] = React.useState({
    isNewLoading: false,
    issaving: false,
    isNewLoading1: false,
    isSavingLoading1: false,
    isSavingLoading2: false,
    isNewLoading2: false,
    sectionKey: uuidv4(),
    isNavigator: false,
    isNavigator1: false,
    iscopy: false,
  });
  const [updateProperties, setupdateProperties] = React.useState({
    isDisable: false,
    isCancel: false,
    isEditing: false,
  });
  const [validProperties, setValidProperties] = React.useState({
    isAction: "",
    isValid: true,
  });
  const [updateProperties2, setupdateProperties2] = React.useState({
    isDisable: false,
    isCancel: false,
    isEditing: false,
  });
  const [validProperties2, setValidProperties2] = React.useState({
    isAction: "",
    isValid: true,
  });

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

  const handleOnClick = React.useCallback(
    async (
      flag: buttonCodes,
      value: string,
      anchor?: HTMLElement | null,
      isEditable?: boolean,
    ) => {
      if (flag === "NEW") {
        setSectionProperties((prev) => ({
          ...prev,
          isNewLoading: true,
          isNavigator: false,
        }));
        window.history.replaceState(null, "", window.location.pathname);
        setUserId(0);
        setJobProfileId({
          job_profile_code: "",
          job_profile_master_id: 0,
        });
        setCheckSelected(true);
        setCheckSelected1(true);
        await UserRef?.current?.clearAll();
        await ProfileRef?.current?.clearAll();
        setupdateProperties((prev) => ({
          ...prev,
          isDisable: false,
          isEditing: false,
        }));
        setSectionProperties((prev) => ({
          ...prev,
          isNewLoading: false,
          sectionKey: uuidv4(),
        }));
      }
    },
    [],
  );

  const {
    data: User,
    isLoading: isUserLoading,
    isFetching: isUserFetching,
    refetch: UserDataRef,
  } = useQuery({
    queryKey: ["UserData", UserId],
    enabled: Number(UserId) > 0,
    refetchOnWindowFocus: false,
    queryFn: async () => {
      //   const json_filter = JSON.stringify({ "help_id": HelpContentSeqId?.help_id });
      return await GetUserDetailsEP("", Number(UserId), "", true, 5, 1);
    },
  });

  const {
    data: JobProfileWebpageList,
    isLoading: isJobProfileWebpageListLoading,
    isFetching: isJobProfileWebpageListFetching,
    refetch: JobProfileWebpageListDataRef,
  } = useQuery({
    queryKey: ["JobProfileWebpageListData", JobProfileId.job_profile_master_id],
    enabled: Number(JobProfileId.job_profile_master_id) > 0,
    refetchOnWindowFocus: false,
    queryFn: async () => {
      //   const json_filter = JSON.stringify({ "help_id": HelpContentSeqId?.help_id });
      return await GetUserJobProfileWebpageListEP(
        Number(UserId),
        Number(JobProfileId.job_profile_master_id),
        "",
        true,
        5,
        1,
        null,
      );
    },
  });
  //   const {
  //     isLoading: isUserpremissionLoading,
  //     error: Userpremissionerror,
  //     data: UserPremissionDetails,
  //     isFetching: isUserPremissionFetching,
  //     isError: isUserPremissionError,
  //     refetch: Userpremissionref,
  //   } = useQuery({
  //     queryKey: ["UserPremissionDetailkey"],
  //     refetchOnWindowFocus: false,
  //     queryFn: async () => {
  //       return await GetUserPermissionEP("SYM/sym_user_master", true, 5, 1, "");
  //     },
  //   });

  const handleOnSave = async () => {
    setSectionProperties((prev) => ({
      ...prev,
      isSavingLoading1: true,
    }));
    let UserData = await UserRef?.current?.getData();

    console.log("UserData", UserData);
    if (
      UserData === undefined ||
      UserData === null ||
      UserData.isValidated === false
    ) {
      setSectionProperties((prev) => ({
        ...prev,
        isSavingLoading1: false,
      }));
      return;
    }

    // console.log("JsonData", UserData?.param)

    const jsonObj = {
      json_User: UserData?.param ? JSON.stringify([UserData?.param]) : null,
      status: true,
      user_id: 0,
      session_id: "",
      language_id: 0,
      location_id: 0,
      installation_id: 1,
      org_id: 5,
      json_filter: null,
    };
    // console.log("jsonOBject", jsonObj)
    try {
      setSectionProperties((prev) => ({ ...prev, isSavingLoading1: true }));
      const res = await InsertUpdateUserEP(jsonObj);
      toast[res.action as "success"](res?.title || res?.error);
      setSectionProperties((prev) => ({
        ...prev,
        isSavingLoading1: false,
        isNavigator: true,
        isNavigator1: true,
      }));
      if (res.action === "success") {
        await UserDataRef();
        await UserRef.current?.getData();
        const newUrl = `/SYM/sym_user_master?user_id=${res?.data[0]?.user_id}`;
        window.history.replaceState(null, "", newUrl);
      }
    } catch (error) {
      toast.error("something went wrong");
    } finally {
      setSectionProperties((prev) => ({
        ...prev,
        isSavingLoading1: false,
      }));
    }
  };

  const handleOnUpdateClick = async () => {
    setSectionProperties((prev) => ({
      ...prev,
      isSavingLoading1: true,
    }));
    let UserData = await UserRef?.current?.getData();

    if (
      UserData === undefined ||
      UserData === null ||
      UserData.isValidated === false
    ) {
      setSectionProperties((prev) => ({
        ...prev,
        isSavingLoading1: false,
      }));
      setupdateProperties((prev) => ({
        ...prev,
        isDisable: false,
        isEditing: true,
      }));

      return;
    }

    const jsonobj = {
      json_User: UserData?.param ? JSON.stringify([UserData?.param]) : null,
      status: true,
      user_id: 0,
      session_id: "",
      language_id: 0,
      location_id: 0,
      installation_id: 1,
      org_id: 5,
      json_filter: null,
    };
    // console.log("jsonobj", jsonobj);
    try {
      setSectionProperties((prev) => ({ ...prev, isSavingLoading1: true }));
      const res = await InsertUpdateUserEP(jsonobj);
      toast[res.action as "success" | "error"](res?.title || res?.error);
      if (res?.action === "success") {
        setSectionProperties((prev) => ({
          ...prev,
          isSavingLoading1: false,
          isNavigator: true,
          isNavigator1: true,
        }));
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
        await UserDataRef();
        await UserRef.current?.getData();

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
  React.useEffect(() => {
    const myEffectFun2 = async () => {
      if (user_id && user_id > 0) {
        setUserId(user_id ?? 0);
      }
      setJobProfileId({
        job_profile_code: "",
        job_profile_master_id: 0,
      });
      setCheckSelected1(true);
      await ProfileRef?.current?.clearAll();
    };
    myEffectFun2();
  }, [user_id]);
  React.useEffect(() => {
    if (User?.data !== null && User?.data) {
      setCheckSelected(false);
      setCheckSelected1(false);
    }
    if (Number(UserId) > 0) {
      setupdateProperties((prev) => ({
        ...prev,
        isDisable: true,
        isEditing: false,
      }));
    }
    if (Number(JobProfileId.job_profile_master_id) > 0) {
      setupdateProperties2((prev) => ({
        ...prev,
        isDisable: true,
        isEditing: false,
      }));
    }
  }, [User?.data, UserId, JobProfileId.job_profile_master_id]);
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
  const handleOnSubheaderButtonClick = (flag: buttonCodes, value: string) => {
    if (flag === "UPDATE") {
      handleOnUpdateClick();
    }
  };
  const handleOnProfileSave = async () => {
    setSectionProperties((prev) => ({
      ...prev,
      isSavingLoading2: true,
    }));
    const ProfileData = await ProfileRef?.current?.getData();
    if (!ProfileData || ProfileData?.length === 0) {
      toast.error("Please select webpage");
      return;
    }

    const finalProfileData = ProfileData.map((item: any) => ({
      ...item,
      job_profile_master_id: JobProfileId.job_profile_master_id ?? null,
      user_id: UserId ?? null,
      sym_user_profile_form_id:
        item?.sym_user_profile_form_id > 0
          ? item?.sym_user_profile_form_id
          : null,
    }));
    const jsonObj = {
      json_profile_data: finalProfileData
        ? JSON.stringify([finalProfileData])
        : null,
      status: true,
      user_id: 0,
      session_id: "",
      language_id: 0,
      location_id: 0,
      installation_id: 1,
      org_id: 5,
      json_filter: null,
    };
    console.log("jsonOBject", jsonObj);
    try {
      setSectionProperties((prev) => ({ ...prev, isSavingLoading2: true }));
      const res = await InsertUpdateUserJobProfileWebpageEP(jsonObj);
      toast[res.action as "success"](res?.title || res?.error);
      setSectionProperties((prev) => ({
        ...prev,
        isSavingLoading2: false,
        isNavigator1: true,
      }));
      if (res.action === "success") {
        await JobProfileWebpageListDataRef();

        // if (res?.data[0]?.job_profile_master_id > 0) {
        //     setJobProfileId(res?.data[0]?.job_profile_master_id)
        // }
      }
    } catch (error) {
      toast.error("something went wrong");
    } finally {
      setSectionProperties((prev) => ({
        ...prev,
        isSavingLoading2: false,
      }));
    }
  };
  const handleOnProfileUpdate = async () => {
    setSectionProperties((prev) => ({
      ...prev,
      isSavingLoading2: true,
    }));
    const ProfileData = await ProfileRef?.current?.getData();
    if (!ProfileData || ProfileData?.length === 0) {
      toast.error("Please select webpage");
      return;
    }

    const finalProfileData = ProfileData.map((item: any) => ({
      ...item,
      job_profile_master_id: JobProfileId.job_profile_master_id ?? null,
      user_id: UserId ?? null,
      sym_user_profile_form_id:
        item?.sym_user_profile_form_id > 0
          ? item?.sym_user_profile_form_id
          : null,
    }));

    const jsonobj = {
      json_profile_data: finalProfileData
        ? JSON.stringify(finalProfileData)
        : null,
      status: true,
      user_id: 0,
      session_id: "",
      language_id: 0,
      location_id: 0,
      installation_id: 1,
      org_id: 5,
      json_filter: null,
    };
    console.log("jsonobj", jsonobj);
    try {
      setSectionProperties((prev) => ({ ...prev, isSavingLoading2: true }));
      const res = await InsertUpdateUserJobProfileWebpageEP(jsonobj);
      toast[res.action as "success" | "error"](res?.title);
      if (res?.action === "success") {
        setSectionProperties((prev) => ({
          ...prev,
          isSavingLoading2: false,
          isNavigator1: true,
        }));
        setupdateProperties2((prev) => ({
          ...prev,
          isDisable: true,
          isEditing: false,
        }));

        setValidProperties2((x) => ({
          ...x,
          isValid: true,
          isAction: "success",
        }));
        await JobProfileWebpageListDataRef();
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

  const segmentDisable2 = (
    disabled?: boolean,
    isCancel?: boolean,
    isEditing?: boolean,
  ) => {
    setupdateProperties2((prev) => ({
      ...prev,
      isDisable: disabled ?? false,
      isCancel: isCancel ?? false,
      isEditing: isEditing ?? false,
    }));
  };
  const handleOnSubheaderButtonClick2 = (flag: buttonCodes, value: string) => {
    if (flag === "UPDATE") {
      handleOnProfileUpdate();
    }
  };
  const tabCreateUser = React.useMemo(() => {
    const segmentList = userPermission?.segment_list || [];

    const allowedSegment = segmentList?.find(
      (segment: ISegment) => segment?.segment_code === "tab_create_user",
    );

    return allowedSegment;
  }, [userPermission]);
  const tabUserProfile = React.useMemo(() => {
    const segmentList = userPermission?.segment_list || [];

    const allowedSegment = segmentList?.find(
      (segment: ISegment) => segment?.segment_code === "tab_user_profile",
    );

    return allowedSegment;
  }, [userPermission]);

  const mUserDetails = React.useMemo(() => {
    if (User?.data) {
      const vUser = User?.data[0];
      return {
        user_id: vUser?.user_id,
        txt_first_name: vUser?.txt_first_name,
        txt_last_name: vUser?.txt_last_name,
        txt_user_name: vUser?.txt_user_name,
        ddl_type_id: vUser?.ddl_type_id,
        // txt_password: vUser?.txt_password,
        dt_start_date: new Date(vUser?.dt_start_date),
        dt_end_date: vUser?.dt_end_date ? new Date(vUser?.dt_end_date) : null,
        swt_status: vUser?.swt_status,
        act_profile: vUser?.act_profile ?? [],
        ddl_salutaion_id: vUser?.ddl_salutaion_id,

      };
    }
  }, [User?.data]);

  const getUserModalDetails = React.useMemo(() => {
    const details: IModalUserDetails = {
      username: mUserDetails?.txt_user_name ?? "",
      user_full_name: `${mUserDetails?.txt_first_name ??
        ""} ${mUserDetails?.txt_last_name ?? ""}`,
      web_page_name: "",
      profile_name: JobProfileId?.job_profile_code ?? "",
      user_id: mUserDetails?.user_id ?? 0,
    };
    return details;
  }, [mUserDetails, JobProfileId]);

  return (
    <React.Fragment>
      <FormProvider {...formMethods}>
        <Stack sx={{ flexDirection: "row", gap: "12px", flex: 1 }}>
          <ErrorBoundary fallback={<div>Something went wrong...!</div>}>
            <Stack sx={{ flexDirection: "column", gap: "12px", flex: 1 }}>
              <ActionContainer renderFilters={undefined} renderMain={undefined}>
                <Stack about="actionstack" sx={headerStackFluid1CSS}>
                  <ButtonContainer
                    // actionMode={(Number(UserId) > 0) ? "EDIT" : "SAVE"}
                    P_ButtonSet={{
                      isNewVisible: true,
                      isNewLoading: sectionProperties.isNewLoading,
                      // isSaveVisible: true,
                      // isSaveLoading: sectionProperties.isSavingLoading1,
                      // isEditVisible: true,
                      // isUpdateLoading: sectionProperties?.isSavingLoading1,
                    }}
                    handleOnSubheaderButtonClick={handleOnClick}
                  ></ButtonContainer>
                </Stack>
              </ActionContainer>
              <Grid
                container
                sx={{ ...containerSpacing1CSS }}
                key={sectionProperties?.sectionKey}
              >
                {tabCreateUser?.segment_view_allowed && (
                  <Grid xs={12}>
                    <LayoutSet1
                      title={"Create User"}
                      widgetIcon={
                        <PersonIcon sx={{ color: "#007475" }}></PersonIcon>
                      }
                      toolbar={
                        <Stack
                          direction={"row"}
                          about="accordionToolbarContainer"
                          spacing={1}
                          justifyContent="center"
                          alignItems="center"
                          sx={{ display: "flex" }}
                        >
                          {Number(UserId) === 0 &&
                            tabCreateUser?.segment_add_allowed && (
                              <Button
                                loading={sectionProperties.isSavingLoading1}
                                onClick={() => handleOnSave()}
                                color="primary"
                                startDecorator={
                                  <SaveIcon sx={{ ...iconSize_14px }} />
                                }
                              >
                                {"Save"}
                              </Button>
                            )}

                          {Number(UserId) > 0 &&
                            tabCreateUser?.segment_update_allowed && (
                              <UpdateButtonContainer
                                handleOnSubheaderButtonClick={
                                  handleOnSubheaderButtonClick
                                }
                                id={Number(UserId)}
                                P_ButtonSet={{
                                  isUpdateVisible: true,
                                  isEditVisible: tabCreateUser?.segment_update_allowed
                                    ? true
                                    : false,
                                  // isEditVisible: true,
                                  isCancelVisible: true,
                                  isUpdateLoading:
                                    sectionProperties.isSavingLoading1,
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
                          {/* requirement by bharti mam'am for copy btn*/}
                          {/* {(Number(UserId) > 0) && (
                                                    <Button
                                                        loading={sectionProperties.iscopy}
                                                        // onClick={() => handleOnMasterSave("COPY")}
                                                        size='sm'
                                                        color="primary" startDecorator={<ContentCopyIcon fontSize='small' />}>{"Copy"}</Button>
                                                )} */}
                        </Stack>
                      }
                    >
                      <Sym_user_master_segment
                        ref={UserRef}
                        mUserDetails={mUserDetails}
                        UserId={UserId}
                        updateProperties={updateProperties?.isDisable}
                      />
                    </LayoutSet1>
                  </Grid>
                )}
                {tabUserProfile?.segment_view_allowed && (
                  <Grid xs={12}>
                    <LayoutSet1
                      title={"User Profile"}
                      widgetIcon={
                        <PersonIcon sx={{ color: "#007475" }}></PersonIcon>
                      }
                      toolbar={
                        <Stack
                          direction={"row"}
                          about="accordionToolbarContainer"
                          spacing={1}
                          justifyContent="center"
                          alignItems="center"
                          sx={{ display: "flex" }}
                        >
                          {Number(JobProfileId.job_profile_master_id) === 0 &&
                            tabUserProfile?.segment_add_allowed && (
                              <Button
                                loading={sectionProperties.isSavingLoading1}
                                onClick={() => handleOnProfileSave()}
                                color="primary"
                                startDecorator={
                                  <SaveIcon sx={{ ...iconSize_14px }} />
                                }
                              >
                                {"Save"}
                              </Button>
                            )}

                          {Number(JobProfileId.job_profile_master_id) > 0 && (
                            <UpdateButtonContainer
                              handleOnSubheaderButtonClick={
                                handleOnSubheaderButtonClick2
                              }
                              id={Number(JobProfileId.job_profile_master_id)}
                              P_ButtonSet={{
                                isUpdateVisible: true,
                                isEditVisible: tabUserProfile?.segment_update_allowed
                                  ? true
                                  : false,
                                isCancelVisible: true,
                                isUpdateLoading:
                                  sectionProperties.isSavingLoading2,
                              }}
                              is_Disable={segmentDisable2}
                              is_Valid={{
                                valid: validProperties2?.isValid,
                                action: validProperties2?.isAction,
                              }}
                              ref={UpdateButtonRef}
                            ></UpdateButtonContainer>
                          )}
                        </Stack>
                      }
                    >
                      <Sym_user_profile_grid_segment
                        JobProfileWebpageList={
                          JobProfileWebpageList?.data ?? []
                        }
                        loading={
                          isJobProfileWebpageListFetching ||
                          isJobProfileWebpageListLoading
                        }
                        updateProperties={updateProperties2?.isDisable}
                        userModalDetails={{
                          ...getUserModalDetails,
                          user_id: Number(UserId),
                        }}
                        ref={ProfileRef}
                        onHandleRefresh={function (): void {
                          JobProfileWebpageListDataRef();
                        }}
                      />
                    </LayoutSet1>
                  </Grid>
                )}
              </Grid>
            </Stack>
          </ErrorBoundary>
          <NavigatorContainer
            formControlSx={{
              backgroundColor: "white",
              background: "white",
              border: "none",
            }}
            height="calc(100vh - 65px)"
          >
            <Grid
              xs={12}
              container
              sx={{
                flexDirection: "column",
                justifyContent: "space-between",
                width: "100%",
                height: "100%",
                margin: 0,
                alignItems: "center",
                gap: "4px",
              }}
            >
              <Grid xs={12} sx={gridItemSx}>
                <Sym_user_navigator_segment
                  sectionProperty={sectionProperties.isNavigator}
                  checkSelected={checkSelected}
                  UserId={Number(UserId)}
                />
              </Grid>

              <Grid xs={12} sx={gridItemSx}>
                <Sym_user_profile_navigator_segment
                  UserId={Number(UserId)}
                  setJobProfileId={setJobProfileId}
                  JobProfileId={JobProfileId.job_profile_master_id}
                  sectionProperty={sectionProperties.isNavigator1}
                  checkSelected={checkSelected1}
                />
              </Grid>
            </Grid>
          </NavigatorContainer>
        </Stack>
      </FormProvider>
    </React.Fragment>
  );
};
export default React.memo(Sym_user_master_section);
Sym_user_master_section.displayName = "Sym_user_master_section";
