"use client";
"use Client";
import * as React from "react";
import { mobileModelCSS } from "@acutech_appearance/customStyle";
import {
  Button,
  DialogActions,
  DialogContent,
  DialogTitle,
  Modal,
  ModalClose,
  ModalDialog,
  ModalOverflow,
  Stack,
} from "@mui/joy";
import Emr_patient_requisition_content_popup_seg from "./emr_patient_requisition_content_popup_seg";
import { IBillingItemWithUom } from "@acutech_modules/BMS/bms_billing/Ibms_billing";
// import Hcs_req_multi_item_entry_sgm from "./hcs_req_multi_item_entry_sgm";
// import {
//   IPatientReqDetailsTabDetails,
//   IRequisitionItemWithUom,
// } from "../Ihcs_requisition_internal_section";

export interface Imultilist {
  select_data: any;
}
interface IProps {
  onHandleModalClose: () => void;
  MultipleList: (data: Imultilist) => Promise<void>;
  //   tab_multiple_details_popup_tab?: IPatientReqDetailsTabDetails | undefined;
  multidata?: Imultilist;
}

interface IItemsRef {
  getData(): Promise<Imultilist>;
  crearAll(): boolean;
}
const Emr_patient_requisition_seg = ({
  ref,
  onHandleModalClose,
  MultipleList,
  //   tab_multiple_details_popup_tab,
  multidata,
}: IProps & {
  ref?: React.RefObject<unknown>;
}) => {
  const regDetailsRef = React.useRef<IItemsRef>(null);
  //   const column = tab_multiple_details_popup_tab?.columns;
  //const [selectedData, setSelectedData] = React.useState<IBillingItemWithUom[]>(

  // console.log("selectedData", selectedData);

  const onHandleSaveBnClick = React.useCallback(async () => {
    // onHandleModalClose();
    const data = (await regDetailsRef?.current?.getData()) as Imultilist;
    if (data) {
      //   setSelectedData(data.select_data); // Store selected data
      MultipleList(data);
      // Close the modal after saving
      onHandleModalClose();
    }
    console.log("data--", data);

    MultipleList(data);
  }, []);

  React.useImperativeHandle(ref, () => ({
    getData: async () => {
      const data = await regDetailsRef.current?.getData();
      return { data };
    },
  }));
  return (
    <Modal onClose={onHandleModalClose} open>
      <ModalOverflow>
        <ModalDialog
          size="sm"
          sx={{ ...mobileModelCSS, padding: 1, margin: 0 }}
        >
          <DialogTitle sx={{ color: "#20a6bb", fontSize: "1rem" }}>
            {"Multiple Item Entry"}
          </DialogTitle>

          <ModalClose size="md" />
          {/* <Divider /> */}
          <DialogContent
            sx={{
              width: {
                xs: "90vw",
                md: "90vw",
                lg: "93vw",
                overflow: "hidden",
              },
            }}
          >
            <Emr_patient_requisition_content_popup_seg
              selectedData={multidata}
              ref={regDetailsRef}
            />
          </DialogContent>
          <DialogActions>
            <Stack
              direction={"row"}
              sx={{
                flex: "1 1 auto",
                columnGap: 1,
              }}
            >
              {/* {column?.btn_multi_close?.column_visibility && ( */}
              <Button
                color="danger"
                variant="soft"
                sx={{
                  flexGrow: 1,
                }}
                onClick={onHandleModalClose}
              >
                Close
              </Button>

              <Button
                color="primary"
                onClick={onHandleSaveBnClick}
                sx={{
                  flexGrow: 1,
                }}
                variant="soft"
              >
                Submit
              </Button>
            </Stack>
          </DialogActions>
        </ModalDialog>
      </ModalOverflow>
    </Modal>
  );
};
export default React.memo(Emr_patient_requisition_seg);
Emr_patient_requisition_seg.displayName = "Emr_patient_requisition_seg";
