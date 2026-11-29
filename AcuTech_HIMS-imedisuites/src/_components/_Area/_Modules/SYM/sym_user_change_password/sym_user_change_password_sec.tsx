"use client";

import * as React from "react";
import { Box } from "@mui/joy";

import { ChangePasswordEP } from "@acutech_WEP/Auth/SYM/sym_loginWEB/sym_loginWEB";
import { toastAT } from "@acutech_lib/ToastAT";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { useSearchParams } from "next/navigation";

import LayoutSet1 from "@acutech_LAYOUTS/LayoutSet1";
import Button from "@mui/joy/Button";
import Sym_user_change_password_seg, {
    Sym_user_change_password_segRef,
} from "./sym_user_change_password_seg";


export type IChangePasswordPayload = {
    userId: number;
    old_password: string;
    new_password: string;
    flag: string;
    status: boolean;
    user_id: number;
    session_id: string;
    language_id: number;
    location_id: number;
    org_id: number;
    installation_id: number;
    json_filter: string;
    password_salt: string;
};

const DEFAULT_PAYLOAD_META = {
    flag: "",
    status: true,
    user_id: 0,
    session_id: "",
    language_id: 0,
    location_id: 0,
    org_id: 0,
    installation_id: 0,
    json_filter: "",
    password_salt: "",
};

type Sym_user_change_password_secProps = {
    changePasswordModalOpen?: boolean;
    isInModal?: boolean;
    onCloseModal?: () => void;
};

const Sym_user_change_password_sec = ({ changePasswordModalOpen, isInModal, onCloseModal }: Sym_user_change_password_secProps) => {
    const { SessionUser } = useCheckAuthentication();
    const searchParams = useSearchParams();
    const segRef = React.useRef<Sym_user_change_password_segRef>(null);

    const userIdFromQuery = Number(searchParams.get("user_id") ?? 0);
    const userId = Number((SessionUser as any)?.user_id ?? 0) || userIdFromQuery;

    const user_name = (SessionUser as any)?.user_name ?? (SessionUser as any)?.user_name_txt ?? (SessionUser as any)?.username ?? "";
    const full_name = (SessionUser as any)?.full_name ?? (SessionUser as any)?.user_full_name ?? (SessionUser as any)?.name ?? "";
    const session_id = (SessionUser as any)?.session_id ?? "";
    const org_id = (SessionUser as any)?.org_id ?? 0;
    const location_id = (SessionUser as any)?.location_id ?? 0;
    const language_id = (SessionUser as any)?.language_id ?? 0;
    const installation_id = (SessionUser as any)?.installation_id ?? 0;

    const [submitting, setSubmitting] = React.useState(false);

    const submitPasswordChange = async () => {
        const result = await segRef.current?.getData();

        if (!result || !result.isValidated) {
            setSubmitting(false);
            return;
        }

        const payload: IChangePasswordPayload = {
            userId,
            old_password: result.params.old_password,
            new_password: result.params.new_password,
            ...DEFAULT_PAYLOAD_META,
            user_id: userId,
            session_id: session_id ?? DEFAULT_PAYLOAD_META.session_id,
            org_id: org_id ?? DEFAULT_PAYLOAD_META.org_id,
            location_id: location_id ?? DEFAULT_PAYLOAD_META.location_id,
            language_id: language_id ?? DEFAULT_PAYLOAD_META.language_id,
            installation_id: installation_id ?? DEFAULT_PAYLOAD_META.installation_id,
        };

        try {
            const data = await ChangePasswordEP(payload);

            const res = data;
            toastAT[res.action as "success"](res?.title || res?.error);

            if (res?.action === "success" && (changePasswordModalOpen || isInModal) && onCloseModal) {
                onCloseModal();
            }
        } catch (e: any) {
            const msg = e?.response?.data?.message || e?.message || "Unable to change password.";
            toastAT.error({ title: "Password change failed", description: msg });
        } finally {
            setSubmitting(false);
        }
    }
    return (
        <LayoutSet1
            title="Change Password"

            sx={{
                borderRadius: "16px",
                margin: 0,
                boxShadow: "none",
                borderColor: "divider",
            }}
        >
            <Sym_user_change_password_seg
                ref={segRef}
                user_name={user_name}
                full_name={full_name}
                isSubmitting={submitting}
            />

            <Box sx={{ px: 2, pb: 2 }}>
                <Box sx={{ display: "flex", gap: 1, justifyContent: "space-between" }}>
                    {isInModal === true && (
                        <Button
                            variant="soft"
                            color="danger"
                            disabled={submitting}
                            onClick={() => onCloseModal?.()}
                        >
                            Dismiss
                        </Button>
                    )}

                    <Button
                        variant="solid"
                        color="primary"
                        loading={submitting}
                        disabled={!userId || submitting}
                        onClick={async () => {
                            if (!userId || submitting) return;
                            setSubmitting(true);
                            await submitPasswordChange();
                        }}
                    >
                        Save
                    </Button>
                </Box>
            </Box>
        </LayoutSet1>
    );
};

export default React.memo(Sym_user_change_password_sec);
Sym_user_change_password_sec.displayName = "sym_user_change_password_sec";


