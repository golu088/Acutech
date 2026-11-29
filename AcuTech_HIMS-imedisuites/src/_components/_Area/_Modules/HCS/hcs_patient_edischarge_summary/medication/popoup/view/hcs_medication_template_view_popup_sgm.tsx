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
import {
  IDrugUnit,
  IMedicationList,
  IMedicine,
} from "../../ihcs_medication_segment";
import {
  IGetMedicineTemplateList,
  IMedicineTemplateHeader,
  IMedicineTemplateLines,
} from "@acutech_WEP_MASTER/EMR/emr_medicine_WEB/iemr_medicine_WEB";
import Emr_medication_template_view_sgm from "./hcs_medication_template_view_sgm";
import { useQuery } from "@tanstack/react-query";
import { GetMedicineTemplateHeaderDetailsEP } from "@acutech_WEP_MASTER/EMR/emr_medicine_WEB/emr_medicine_WEB";
import Emr_medication_template_view_template_sgm from "./hcs_medication_template_view_template_sgm";
import { IQuickCode } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/Isym_quick_codesWEB";
import { IUom } from "@acutech_WEP_GLOBAL/SYM/SYM_UomWEB/ISYM_UomWEB";
import { IDrugRoute } from "@acutech_WEP_GLOBAL/EMR/EMR_MedicineWEB/IEMR_MedicineWEB";
import Hcs_medication_template_view_sgm from "./hcs_medication_template_view_sgm";
import Hcs_medication_template_view_template_sgm from "./hcs_medication_template_view_template_sgm";

interface IProps {
  onHandleModalClose: () => void;
  templateHeaderId: number;
  medicineList: IMedicine[];
  doseList: IQuickCode[];
  drugUnit: IDrugUnit[];
  frequencyList: IQuickCode[];
  medicineTakenList: IQuickCode[];
  durationList: IUom[];
  drugRouteList: IDrugRoute[];
  routineList: IQuickCode[];
  medicineType: IQuickCode[];
}

interface ITemplateRef {
  save: () => void;
  reset: () => void;
}

const Hcs_medication_template_view_popup_sgm = ({
  onHandleModalClose,
  templateHeaderId,
  medicineList,
  doseList,
  drugUnit,
  frequencyList,
  medicineTakenList,
  durationList,
  drugRouteList,
  routineList,
  medicineType,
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

  const { data: tempMediciceList, refetch: tempMediciceListRefetch } = useQuery(
    {
      queryKey: ["tempMediciceList", templateHeaderId],
      enabled: templateHeaderId > 0,
      queryFn: async () => {
        return await GetMedicineTemplateHeaderDetailsEP(
          "",
          templateHeaderId,
          true,
          3,
          0,
          "",
          1,
          5,
          1
        );
      },
    }
  );
  const headerData: IMedicineTemplateHeader = tempMediciceList?.data as IMedicineTemplateHeader;

  return (
    <Modal onClose={onHandleModalClose} open>
      <ModalDialog size="sm" layout={fullScreen ? "fullscreen" : "center"}>
        <DialogTitle>Template</DialogTitle>
        <ModalClose size="md" />
        <Divider></Divider>
        <Hcs_medication_template_view_template_sgm
          template_header_details={headerData}
        ></Hcs_medication_template_view_template_sgm>
        <Divider></Divider>
        <DialogContent
          sx={{
            width: { xs: "100vw", md: "80vw" },
            overflowX: "hidden",
            overflowY: "auto",
          }}
        >
          <Hcs_medication_template_view_sgm
            template_line_details={
              headerData?.medicine_template_lines as IMedicineTemplateLines[]
            }
            medicineList={medicineList ?? []}
            doseList={doseList ?? []}
            drugUnit={drugUnit ?? []}
            frequencyList={frequencyList ?? []}
            medicineTakenList={medicineTakenList ?? []}
            durationList={durationList ?? []}
            drugRouteList={drugRouteList ?? []}
            routineList={routineList ?? []}
            medicineType={medicineType ?? []}
          ></Hcs_medication_template_view_sgm>
        </DialogContent>
        <Divider></Divider>
        {/* <DialogActions>
                    <Stack direction={'row'} sx={{
                        flex: '1 1 auto',
                        columnGap: 1
                    }}>
                        <Button
                            color='danger'
                            variant='soft'
                            sx={{
                                flexGrow: 1
                            }}
                            onClick={onHandleResetBnClick}
                        >{(popup_template_data && popup_template_data?.medicine_template_header_id > 0) ? 'CLOSE' : 'RESET'}</Button>

                        <Button
                            loading={segmentProperty?.isSaving === true}
                            color='primary'
                            onClick={onHandleSaveBnClick}
                            sx={{
                                flexGrow: 1
                            }}
                            variant='soft'>{(popup_template_data && popup_template_data?.medicine_template_header_id > 0) ? 'UPDATE' : 'SAVE'}</Button>
                    </Stack>

                </DialogActions> */}
      </ModalDialog>
    </Modal>
  );
};

export default React.memo(Hcs_medication_template_view_popup_sgm);
