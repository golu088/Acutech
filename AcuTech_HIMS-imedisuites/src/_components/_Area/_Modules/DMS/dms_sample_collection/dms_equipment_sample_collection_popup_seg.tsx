import * as React from "react";
import {
  Button,
  DialogActions,
  DialogTitle,
  Grid,
  Modal,
  ModalClose,
  ModalDialog,
  ModalOverflow,
  Stack,
} from "@mui/joy";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import Dms_pathology_sample_collection_item_details_popup_segmnet from "./dms_patient_sample_collection_item_details_popup_sgm";
import Dms_equipment_sample_collection_requisition_details_popup_seg from "./dms_equipment_sample_collection_requisition_details_popup_seg";
import { ISampleCollectionTabDetails } from "./IDms_sample_collection_sec";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { useMediaQuery, useTheme } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import SaveRoundedIcon from "@mui/icons-material/SaveRounded";
import Dms_req_equipment_detail_template from "../dms_templates/dms_req_equipment_detail_template";

interface IProps {
  tab_popup?: ISampleCollectionTabDetails | undefined;
  requisitionType?: any;
  handleOnOpen: (vOpen: boolean, vData: string) => void;
  open: boolean;
  selectedListTab: number;
}
const Dms_equipment_sample_collection_popup_seg = (props: IProps) => {
  const columns = props?.tab_popup?.columns;
  const reqDetails = props?.requisitionType;
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down("md"));
  return (
    <Modal
      aria-labelledby="modal-title"
      aria-describedby="modal-desc"
      open={props?.open}
      onClose={() => props?.handleOnOpen(false, "")}
      sx={{ display: "flex", justifyContent: "center", alignItems: "center" }}
    >
      <ModalOverflow>
        <ModalDialog
          size="sm"
          layout={fullScreen ? "fullscreen" : "center"}
          sx={{
            maxWidth: 1200,
            width: "100%",
            ":root": {
              "--Card-padding": "0px",
            },
          }}
        >
          <LayoutSet1
            title=""
            sx={{
              borderRadius: "16px",
              margin: 0,
              boxShadow: "none",
              borderColor: "divider",
            }}
          >
            <Grid container sx={containerSpacing2CSS}>
              <Grid sm={12} xs={12}>
                <LayoutSet1 title="Equipment Details">
                  <Dms_req_equipment_detail_template
                    reqisition_line_id={0}
                    equipment_id={0}
                  ></Dms_req_equipment_detail_template>
                </LayoutSet1>
              </Grid>
              <Grid sm={12} xs={12}>
                <Dms_equipment_sample_collection_requisition_details_popup_seg
                  reqDetails={reqDetails}
                ></Dms_equipment_sample_collection_requisition_details_popup_seg>
              </Grid>
              {/* <Grid sm={12} xs={12}>
                            <Dms_pathology_sample_collection_item_details_popup_segmnet
                                columns={columns}>
                            </Dms_pathology_sample_collection_item_details_popup_segmnet>
                        </Grid> */}

              {/* <DialogActions> */}

              <Grid sm={12} xs={12}>
                <Stack
                  direction={"row"}
                  sx={{ flex: "1 1 auto", columnGap: 1 }}
                >
                  {/* {segmentColValues?.tab_patient_details?.columns?.btn_close?.column_visibility && ( */}
                  <Button
                    color="danger"
                    variant="soft"
                    sx={{
                      flexGrow: 1,
                    }}
                    startDecorator={<CloseIcon />}
                    onClick={() => props?.handleOnOpen(false, "")}
                  >
                    {"Close"}
                  </Button>
                  {/* {segmentColValues?.tab_patient_details?.columns?.btn_submit?.column_visibility && ( */}
                  <Button
                    color="primary"
                    // onClick={() => onHandleSaveBnClick}
                    sx={{
                      flexGrow: 1,
                    }}
                    startDecorator={<SaveRoundedIcon />}
                    variant="soft"
                  >
                    {"Save"}
                  </Button>
                </Stack>
              </Grid>
            </Grid>
            {/* </DialogActions> */}
          </LayoutSet1>
        </ModalDialog>
      </ModalOverflow>
    </Modal>
  );
};
export default React.memo(Dms_equipment_sample_collection_popup_seg);

Dms_equipment_sample_collection_popup_seg.displayName =
  "Dms_equipment_sample_collection_popup_seg";
