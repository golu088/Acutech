"use client";
import * as React from "react";
import {
    Modal,
    ModalDialog,
    ModalClose,
    Stack,
    Divider,
    Box
} from "@mui/joy";
import Sym_user_modal_title from "./sym_user_modal_title";
import Sym_user_advanced_customize_content_segment from "./Sym_user_advanced_customize_content_segment";
import { IModalUserDetails } from "./Isym_user_master";
import { IWebPagePermission } from "@acutech_WEP_FORMS/SYM/sym_job_profiles_master/Isym_job_profiles_masterWEB";

interface IProps {
    open: boolean;
    onClose: () => void;
    rowData?: IWebPagePermission;
    onSuccess: () => void;
     onUpdateBasicPermission: (data: IWebPagePermission) => void;
    userModalDetails?: IModalUserDetails;
}

const Sym_user_advanced_customize_modal_segment = ({
    open,
    onClose,
    rowData,
    onSuccess,
    userModalDetails,
    onUpdateBasicPermission
}: IProps) => {

    if (!open || !rowData) return null;

    return (
        <Modal open={open} >
            <ModalDialog
                sx={{
                    width: 900,
                    maxHeight: "90vh",
                    overflow: "auto",
                    padding: "5px 10px",
                }}
            >

                <Box>
                <Stack
                    direction="row"
                    alignItems="center"
                    justifyContent="space-between"
                >
                    <Sym_user_modal_title
                        title="Advanced Customize"
                        profile_name={userModalDetails?.profile_name ?? ""}
                        webPageName={rowData?.web_page_name ?? ""}
                        username={userModalDetails?.username ?? ""}
                        fullName={userModalDetails?.user_full_name ?? ""}
                    />

                    <ModalClose sx={{ position: "static", ml: 0.5 }} onClick={onClose} />
                </Stack>

                <Divider  />

                </Box>

                <Sym_user_advanced_customize_content_segment
                    rowData={rowData}
                    onSuccess={onSuccess}
                    onUpdateBasicPermission={onUpdateBasicPermission}
                    onClose={onClose}
                    userModalDetails={userModalDetails}
                    web_page_id={rowData?.web_page_id ?? 0}
                />
            </ModalDialog>
        </Modal>
    );
};

export default React.memo(Sym_user_advanced_customize_modal_segment);
