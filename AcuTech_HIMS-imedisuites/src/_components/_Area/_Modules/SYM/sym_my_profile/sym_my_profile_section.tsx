"use client";
import * as React from "react";
import { Grid, Sheet, Stack, Tab, TabList, TabPanel, Tabs, tabClasses } from "@mui/joy";
import { containerSpacing1CSS, headerStackFluid1CSS } from "@acutech_appearance/customStyle";
import { ErrorBoundary } from "react-error-boundary";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { toastAT } from "@acutech_lib/ToastAT";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import ActionContainer from "@acutech_CONTAINTER/ActionContainer";
import ButtonContainer from "@acutech_CONTAINTER/ButtonContainer";

//import { InsertUpdateCommonEntitiesEP } from "@acutech_WEP_GLOBAL/SYM/sym_commonWEB/sym_commonWEB";

import Sym_my_profile_seg, { ISymMyProfileSegRef } from "./sym_my_profile_seg";
import Sym_my_profile_preference_tab_seg, { ISymMyProfilePreferenceTabSegRef } from "./sym_my_profile_preference_tab_seg";
import Sym_my_profile_account_tab_seg, { ISymMyProfileAccountTabSegRef } from "./sym_my_profile_account_tab_seg";

export interface ISymMyProfileSectionProps {
    user_name?: string;
    full_name?: string;
    email?: string;
    mobile?: string;
}

const tabSx = {
    overflowX: "auto" as const,
    overflowY: "hidden" as const,
};

const Sym_my_profile_section = (props: ISymMyProfileSectionProps) => {
    const { SessionUser, isAuthLoading } = useCheckAuthentication();

    const user_name = (SessionUser as any)?.user_name;
    const full_name = (SessionUser as any)?.full_name;
    console.log("SessionUser111", SessionUser);
    const profileSegRef = React.useRef<ISymMyProfileSegRef>(null);
    const accountTabSegRef = React.useRef<ISymMyProfileAccountTabSegRef>(null);
    const preferenceTabSegRef = React.useRef<ISymMyProfilePreferenceTabSegRef>(null);

    const [tabValue, setTabValue] = React.useState(0);
    const [isSaving, setIsSaving] = React.useState(false);

    const ref = React.useRef<HTMLDivElement>(null);

    const handleTabChange = (_event: React.SyntheticEvent | null, newValue: string | number | null) => {
        if (typeof newValue === "number") {
            setTabValue(newValue);
        }
    };

    const handleOnSubheaderButtonClick = async (flag: string) => {
        if (flag === "SAVE") {
            await handleOnSave();
        }
    };

    const handleOnSave = async () => {
        setIsSaving(true);
        try {
            const profileResult = await profileSegRef.current?.getData();
            if (!profileResult?.isValidated) {
                setIsSaving(false);
                return;
            }

            if (tabValue === 0) {
                const accountResult = await accountTabSegRef.current?.getData();
                if (!accountResult?.isValidated) {
                    setIsSaving(false);
                    return;
                }
            } else if (tabValue === 1) {
                const preferenceResult = await preferenceTabSegRef.current?.getData();
                if (!preferenceResult?.isValidated) {
                    setIsSaving(false);
                    return;
                }

                const user_id = (SessionUser as any)?.user_id ?? 0;
                const session_id = (SessionUser as any)?.session_id ?? "";
                const org_id = (SessionUser as any)?.org_id ?? 0;
                const installation_id = (SessionUser as any)?.installation_id ?? 0;

                const json_common_data = JSON.stringify([{
                    user_id: user_id,
                    preference_type_id: 1,
                    value: preferenceResult.params.swt_show_master_in_menu
                }]);

                // const res = await InsertUpdateCommonEntitiesEP({
                //     json_common_data: json_common_data,
                //     json_additional_common_data: "",
                //     flag: "MASTER_PAGES_IN_MENUS",
                //     search_key: "",
                //     status: true,
                //     user_id: user_id,
                //     session_id: session_id,
                //     language_id: 0,
                //     location_id: 0,
                //     org_id: org_id,
                //     installation_id: installation_id,
                //     json_filter: "",
                //     web_page_url: ""
                // });

                // if (res?.data?.status === "success") {
                //     toastAT.success({ title: "Profile updated successfully" });
                // } else {
                //     toastAT.error({ title: "Failed to update profile", description: res?.message ?? "" });
                // }
            }
        } catch (error: any) {
            toastAT.error({ title: "Failed to update profile", description: error?.message ?? "" });
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <ErrorBoundary fallback={<div>Something went wrong...!</div>}>
            <Stack sx={{ flexDirection: "column", gap: "12px" }}>
                <Grid container sx={{ ...containerSpacing1CSS }}>
                    <Grid xs={12}>
                        <ActionContainer renderFilters={undefined} renderMain={undefined}>
                            <Stack about="actionstack" sx={headerStackFluid1CSS}>
                                <ButtonContainer
                                    P_ButtonSet={{ isSaveVisible: true, isSaveLoading: isSaving }}
                                    handleOnSubheaderButtonClick={handleOnSubheaderButtonClick}
                                ></ButtonContainer>
                            </Stack>
                        </ActionContainer>
                    </Grid>
                    <Grid xs={12}>
                        <LayoutSet1 title="My Profile" sx={{ borderRadius: "16px", margin: 0, boxShadow: "none", borderColor: "divider" }}>
                            <Sym_my_profile_seg ref={profileSegRef} user_name={user_name} full_name={full_name} />

                            <Sheet variant="soft" color="primary" sx={{ display: "flex", alignItems: "center", borderRadius: "lg", width: "100%", mt: 2 }}>

                                <Tabs value={tabValue} variant="soft" onChange={handleTabChange} sx={{ ...tabSx, display: "flex", justifyContent: "space-between", flexGrow: 1 }} slotProps={{ root: { ref: ref } }}>

                                    <TabList color="primary" disableUnderline tabFlex={1} sx={{
                                        [`& .${tabClasses.root}`]: {
                                            fontSize: "sm",
                                            fontWeight: "lg",
                                            [`&[aria-selected="true"]`]: {
                                                color: "white",
                                                bgcolor: 'var(--Main-Header-Background)',
                                                borderRadius: "7px"
                                            },
                                            [`&.${tabClasses.focusVisible}`]: {
                                                outlineOffset: "-4px",
                                            },
                                        },
                                    }}>
                                        <Tab value={0} sx={{ flex: "none", scrollSnapAlign: "start", flexGrow: 1 }}  >Accounts/Login</Tab>
                                        <Tab value={1} sx={{ flex: "none", scrollSnapAlign: "start", flexGrow: 1 }} >Preference</Tab>
                                    </TabList>


                                    <TabPanel value={0} >
                                        <Sym_my_profile_account_tab_seg ref={accountTabSegRef} user_name={user_name} full_name={full_name} isSubmitting={isSaving} />
                                    </TabPanel>
                                    <TabPanel value={1} >
                                        <Sym_my_profile_preference_tab_seg ref={preferenceTabSegRef} />
                                    </TabPanel>
                                </Tabs>
                            </Sheet>
                        </LayoutSet1>
                    </Grid>
                </Grid>
            </Stack>
        </ErrorBoundary>
    );
};

export default React.memo(Sym_my_profile_section);
Sym_my_profile_section.displayName = "Sym_my_profile_section";