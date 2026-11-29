import {
  Button,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  Modal,
  ModalClose,
  ModalDialog,
  Stack,
} from "@mui/joy";
import { useMediaQuery, useTheme } from "@mui/material";
import React from "react";
import Emr_medication_template_entry_sgm from "./hcs_medication_template_entry_sgm";
import { IMedicationList } from "../../ihcs_medication_segment";
import { IGetMedicineTemplateList } from "@acutech_WEP_MASTER/EMR/emr_medicine_WEB/iemr_medicine_WEB";
import Hcs_medication_template_entry_sgm from "./hcs_medication_template_entry_sgm";

interface IProps {
  onHandleModalClose: () => void;
  itemList: IMedicationList[];
  popup_template_data?: IGetMedicineTemplateList;
  refetchTemplateList: () => void;
}

interface ITemplateRef {
  save: () => void;
  reset: () => void;
}

const Hcs_medication_template_entry_popup_sgm = ({
  onHandleModalClose,
  itemList,
  popup_template_data,
  refetchTemplateList,
}: IProps) => {
  const templateRef = React.useRef<ITemplateRef>(null);

  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down("md"));

  const [segmentProperty, setSegmentProperties] = React.useState({
    isSaving: false,
  });

  const onHandleSaveBnClick = React.useCallback(async () => {
    if (templateRef.current) {
      await templateRef.current.save();
    }
  }, []);

  const onHandleResetBnClick = React.useCallback(async () => {
    if (
      popup_template_data &&
      popup_template_data?.medicine_template_header_id > 0
    ) {
      onHandleModalClose && onHandleModalClose();
    } else {
      if (templateRef.current) {
        await templateRef.current.reset();
      }
    }
  }, []);

  const onHandleSgmProp = React.useCallback(
    ({ isSaving }: { isSaving: boolean }) => {
      setSegmentProperties((prev) => ({ ...prev, isSaving: isSaving }));
    },
    []
  );

  return (
    <Modal onClose={onHandleModalClose} open>
      <ModalDialog size="sm" layout={fullScreen ? "fullscreen" : "center"}>
        <DialogTitle>Template</DialogTitle>
        <ModalClose size="md" />
        <DialogContent
          sx={{
            width: { xs: "100vw", md: "30vw" },
            overflowX: "hidden",
            overflowY: "auto",
            minHeight: "33vh",
          }}
        >
          <Hcs_medication_template_entry_sgm
            ref={templateRef}
            refetchTemplateList={refetchTemplateList}
            onHandleSgmProp={onHandleSgmProp}
            itemList={itemList}
            onHandleModalClose={onHandleModalClose}
            popup_template_data={popup_template_data}
          ></Hcs_medication_template_entry_sgm>
        </DialogContent>
        <Divider></Divider>
        <DialogActions>
          <Stack
            direction={"row"}
            sx={{
              flex: "1 1 auto",
              columnGap: 1,
            }}
          >
            <Button
              color="danger"
              variant="soft"
              sx={{
                flexGrow: 1,
              }}
              onClick={onHandleResetBnClick}
            >
              {popup_template_data &&
              popup_template_data?.medicine_template_header_id > 0
                ? "CLOSE"
                : "RESET"}
            </Button>

            <Button
              loading={segmentProperty?.isSaving === true}
              color="primary"
              onClick={onHandleSaveBnClick}
              sx={{
                flexGrow: 1,
              }}
              variant="soft"
            >
              {popup_template_data &&
              popup_template_data?.medicine_template_header_id > 0
                ? "UPDATE"
                : "SAVE"}
            </Button>
          </Stack>
        </DialogActions>
      </ModalDialog>
    </Modal>
  );
};

export default React.memo(Hcs_medication_template_entry_popup_sgm);
