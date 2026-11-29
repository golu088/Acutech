"use client";
import React from "react";
import {
  Button,
  DialogTitle,
  Divider,
  Grid,
  Modal,
  ModalClose,
  ModalDialog,
  Stack,
} from "@mui/joy";
import Fms_account_combinations_section from "./fms_account_combinations_section";
import { IAccountCombinationDetailsDefault } from "./Ifms_account_combinations_section";
import CloseIcon from "@mui/icons-material/Close";
import SaveAltIcon from "@mui/icons-material/SaveAlt";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import LayoutSet1 from "@acutech_LAYOUTS/LayoutSet1";
export interface IData {
  param: IAccountCombinationDetailsDefault[];
}
interface IpopRef {
  handleSubmtClick: () => void;
}
interface IProps {
  onHandlePopupClose: () => void;
  flag?: string;
  search?: string;
  accountComSelectedData?: (flag?: string, data?: IData) => void;
}

const FMS_account_combination_popup_segment = ({
  onHandlePopupClose,
  flag,
  search,
  accountComSelectedData,
}: IProps) => {
  const [isModelOpen, setModelOpen] = React.useState<boolean>(false);
  const popRef = React.useRef<IpopRef>(null);
  const submitClick = async () => {
    await popRef?.current?.handleSubmtClick();
    onHandlePopupClose();
  };
  return (
    <Modal
      aria-labelledby="modal-title"
      aria-describedby="modal-desc"
      open
      // open={isModelOpen}
      onClose={onHandlePopupClose}
      sx={{ display: "flex", justifyContent: "center", alignItems: "center" }}
    >
      <ModalDialog size="sm" sx={{
        maxWidth: 600, width: '100%', ":root": {
          "--Card-padding": "0px",
        }
      }}>

        <LayoutSet1
          title={flag === "Revenue"
            ? "Revenue Account"
            : flag === "Liabilities"
              ? "Receivable Account"
              : ""}

          sx={{
            borderRadius: "16px",
            margin: 0,
            boxShadow: "none",
            borderColor: "divider",
          }}
        >
          <Grid
            container
            sx={containerSpacing2CSS}
            direction="row"
            justifyContent="flex-end"
            alignItems="flex-end"
          >
            <Grid xs={12}>
              <Fms_account_combinations_section
                ref={popRef}
                flag={flag}
                search={search}
                accountComSelectedData={accountComSelectedData}
              ></Fms_account_combinations_section>
            </Grid>
            <Grid xs={6}>
              <Stack>
                <Button
                  variant="soft"
                  color="danger"
                  startDecorator={<CloseIcon />}
                  onClick={onHandlePopupClose}
                >
                  Close
                </Button>
              </Stack>
            </Grid>
            <Grid xs={6}>
              <Stack>
                <Button startDecorator={<SaveAltIcon />} onClick={submitClick}>
                  Submit
                </Button>
              </Stack>
            </Grid>
          </Grid>
        </LayoutSet1>
      </ModalDialog>
    </Modal>
  );
};
export default React.memo(FMS_account_combination_popup_segment);
FMS_account_combination_popup_segment.displayName =
  "FMS_account_combination_popup_segment";
