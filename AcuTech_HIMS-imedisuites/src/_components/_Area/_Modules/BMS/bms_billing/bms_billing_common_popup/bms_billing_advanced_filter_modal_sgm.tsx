import React from "react";
import {
  Modal,
  ModalDialog,
  DialogContent,
} from "@mui/joy";
import dynamic from "next/dynamic";
import Loader2 from "@acutech_LAYOUTS/Loader2";
import { IAdvancedFilterValues } from "../Ibms_billing";

const Bms_billing_advanced_filter_sgm = dynamic(
  () => import("./bms_billing_advanced_filter_sgm"),
  {
    ssr: false,
    loading: () => <Loader2 size="small" msg="Loading..." sx={{ position: 'relative' }} />,
  }
);

interface IProps {
  open: boolean;
  onClose: () => void;
  defaultValues: IAdvancedFilterValues;
  onApply: (values: IAdvancedFilterValues) => void;
}

const Bms_billing_advanced_filter_modal_sgm = ({
  open,
  onClose,
  defaultValues,
  onApply,
}: IProps) => {
  return (
    <Modal
      open={open}
      onClose={onClose}
      sx={{
        '& .ToolBarContainer': {
          borderRadius: '10px 10px 0 0'
        }
      }}
    >
      <ModalDialog
        sx={{
          width: "90vw",
          maxWidth: 420,
          maxHeight: "90vh",
          overflow: "auto",
        }}
      >
        <DialogContent>
          <Bms_billing_advanced_filter_sgm
            onClose={onClose}
            defaultValues={defaultValues}
            onApply={onApply}
          />
        </DialogContent>
      </ModalDialog>
    </Modal>
  );
};

export default React.memo(Bms_billing_advanced_filter_modal_sgm);