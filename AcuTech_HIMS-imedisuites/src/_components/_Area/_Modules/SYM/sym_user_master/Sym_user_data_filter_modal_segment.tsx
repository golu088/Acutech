"use client";
import * as React from "react";
import { Box, DialogTitle, Divider, Modal, ModalClose, ModalDialog, Stack } from "@mui/joy";
import Sym_user_data_filter_list_pop_seg from "./Sym_user_data_filter_list_pop_seg";
import { IUser } from "@acutech_WEP_GLOBAL/SYM/sym_user_login_web_page_activityWEB/Isym_user_login_web_page_activityWEB";
import Sym_user_modal_title from "./sym_user_modal_title";
import { IModalUserDetails } from "./Isym_user_master";

interface IProps {
  open: boolean;
  type: "CREATE" | "UPDATE";
  web_page_id: number;
  user_id: number;
  onClose: () => void;
  onSuccess: (type: "CREATE" | "UPDATE", users: any[]) => void;
  webPageName?: string;
  defaultUsers: IUser[] | undefined;
  userModalDetails?: IModalUserDetails;
}

const Sym_user_data_filter_modal_segment = ({
  open,
  type,
  web_page_id,
  user_id,
  onClose,
  onSuccess,
  webPageName,
  defaultUsers,
  userModalDetails
}: IProps) => {

  if (!open) return null;

  return (
    <Modal open={open} onClose={onClose}>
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
            sx={{ width: "100%" }}
          >
            <Sym_user_modal_title
              title={
                type === "CREATE"
                  ? "Created By Data Filter"
                  : "Updated By Data Filter"
              }
              profile_name={userModalDetails?.profile_name ?? ""}
              webPageName={webPageName ?? ""}
              username={userModalDetails?.username ?? ""}
              fullName={userModalDetails?.user_full_name ?? ""}
            />

            <ModalClose
              sx={{
                position: "static",
                ml: 2,
              }}
            />
          </Stack>
          <Divider sx={{ mt: "5px" }} />

        </Box>

        
        <Sym_user_data_filter_list_pop_seg
          type={type}
          web_page_id={web_page_id}
          user_id={user_id}
          onClose={onClose}
          onSuccess={(flag, users) => {
            onSuccess(flag, users);
          }}
          defaultUsers={defaultUsers}
        />
      </ModalDialog>
    </Modal>
  );
};

export default React.memo(Sym_user_data_filter_modal_segment);
Sym_user_data_filter_modal_segment.displayName =
  "Sym_user_data_filter_modal_segment";
