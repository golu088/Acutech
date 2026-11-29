"use Client";
import * as React from "react";
import { mobileModelCSS } from "@acutech_appearance/customStyle";
import {
  Box,
  Button,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  Modal,
  ModalClose,
  ModalDialog,
  ModalOverflow,
  Stack,
} from "@mui/joy";

import Hcs_ot_req_multi_item_entry_sgm from "./hcs_ot_req_multi_item_entry_sgm";
import {
  IBillingItemWithUom,
  IPatientReqDetailsTabDetails,
} from "../dexie_ot_req_hooks/Iuse_ot_Reqitems";

export interface Imultilist {
  select_data: IBillingItemWithUom[];
}
interface IProps {
  onHandleModalClose: () => void;
  MultipleList: (data?: Imultilist) => Promise<void>;
  tab_multiple_details_popup_tab?: IPatientReqDetailsTabDetails | undefined;
}

interface IItemsRef {
  getData(): Promise<Imultilist>;
  crearAll(): boolean;
}

const Hcs_ot_req_multi_item_entry_popup_sgm = React.forwardRef(
  (
    {
      onHandleModalClose,
      MultipleList,
      tab_multiple_details_popup_tab,
    }: IProps,
    ref
  ) => {
    const regDetailsRef = React.useRef<IItemsRef>(null);
    const column = tab_multiple_details_popup_tab?.columns;
    const onHandleSaveBnClick = React.useCallback(async () => {
      onHandleModalClose();
      const data = (await regDetailsRef?.current?.getData()) as Imultilist;
      console.log("vdata124", data);
      MultipleList(data);
      console.log("onHandleSaveBnClick-");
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
              <Hcs_ot_req_multi_item_entry_sgm
                ref={regDetailsRef}
                columns={column}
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
                  {"Close"}
                </Button>
                {/* )} */}
                {/* {column?.btn_multi_submit?.column_visibility && ( */}
                <Button
                  color="primary"
                  onClick={onHandleSaveBnClick}
                  sx={{
                    flexGrow: 1,
                  }}
                  variant="soft"
                >
                  {"Submit"}
                  {/* {column?.btn_multi_submit?.column_display_name_1} */}
                </Button>
                {/* )} */}
              </Stack>
            </DialogActions>
          </ModalDialog>
        </ModalOverflow>
      </Modal>
    );
  }
);

export default React.memo(Hcs_ot_req_multi_item_entry_popup_sgm);
Hcs_ot_req_multi_item_entry_popup_sgm.displayName =
  "Hcs_ot_req_multi_item_entry_popup_sgm";
