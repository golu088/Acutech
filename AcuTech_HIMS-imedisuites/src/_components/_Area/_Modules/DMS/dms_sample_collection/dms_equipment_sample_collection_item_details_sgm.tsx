import * as React from "react";
import { FormProvider, useForm } from "react-hook-form";
import "@acutech_appearance/responsive_tabel.css";
import { Grid, Tooltip, Typography } from "@mui/joy";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import Dms_pathology_sample_collection_bill_details_sgm from "./dms_patient_sample_collection_bill_details_sgm";
import Dms_pathology_sample_collection_requisition_details_popup_seg from "./dms_patient_sample_collection_requisition_details_popup_seg";
import Dms_pathology_sample_collection_item_details_popup_segmnet from "./dms_patient_sample_collection_item_details_popup_sgm";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import {
  GlobalDateTimeFormat,
  isParseDateFormatter,
} from "@acutech_utils/appConstants";
import {
  ISampleCollectionColumnDetails,
  ISampleCollectionTabDetails,
} from "./IDms_sample_collection_sec";
import { IRequisitionDataEqipment } from "@acutech_WEP_FORMS/HCS/hcs_requisition_headersWEB/Ihcs_requisition_headersWEB";
import Dms_req_equipment_detail_template from "../dms_templates/dms_req_equipment_detail_template";
interface IProp {
  selectedData?: IRequisitionDataEqipment;
  columns?: ISampleCollectionColumnDetails | undefined;
  tab_popup?: ISampleCollectionTabDetails | undefined;
  tab_requisition_bill?: ISampleCollectionColumnDetails | undefined;
  handleOnSearch?: () => Promise<void>;
  tabitemAddAllow?: boolean;
}
const Dms_equipment_sample_collection_item_details_sgm = ({
  selectedData,
  columns,
  tab_popup,
  tab_requisition_bill,
  tabitemAddAllow,
  handleOnSearch,
}: IProp) => {
  const collectionitemData = React.useRef<null>(null);
  const [patientDetail, setPatientsDetail] = React.useState<any>();
  const handleGetpatientDetail = React.useCallback(
    async (vPatientData: any) => {
      await setPatientsDetail(vPatientData);
    },
    [],
  );
  // console.log("patientDetail", patientDetail);
  const countOfItems = React.useCallback(async (count: number) => {
    // if (count) {
    //     setCount(count)
    // }
  }, []);
  const formMethods = useForm({
    //    defaultValues: initValues,
  });
  const {
    getValues,
    reset,
    handleSubmit,
    watch,
    setValue,
    control,
    register,
    setFocus,
    formState: { isValid: fromIsValid },
  } = formMethods;

  return (
    <FormProvider {...formMethods}>
      <Grid container sx={containerSpacing2CSS}>
        <Grid sm={12} xs={12} md={12} sx={{ flex: 1 }}>
          <LayoutSet2
            title="Equipment Details"
            subtitle={
              <>
                <Typography>
                  {patientDetail?.machine_name && (
                    <Tooltip arrow title={"Equipment Name"}>
                      <span>{patientDetail?.machine_name}</span>
                    </Tooltip>
                  )}
                  {patientDetail?.requisition_no && (
                    <>
                      {" | "}
                      <Tooltip arrow title={"Requisition Number"}>
                        <span>
                          {patientDetail?.requisition_no}
                          {/* {patientDetail?.admission_date} */}
                        </span>
                      </Tooltip>
                    </>
                  )}
                  {patientDetail?.requisition_date && (
                    <>
                      {" | "}
                      <Tooltip arrow title={"Requisition Date"}>
                        <span>
                          {isParseDateFormatter(
                            patientDetail?.requisition_date as unknown as Date,
                            GlobalDateTimeFormat(),
                          )}
                          {/* {patientDetail?.admission_date} */}
                        </span>
                      </Tooltip>
                    </>
                  )}
                  {patientDetail?.machine_modal_number && (
                    <>
                      {" | "}
                      <Tooltip arrow title={"Modal Number"}>
                        <span>{patientDetail?.machine_modal_number}</span>
                      </Tooltip>
                    </>
                  )}
                </Typography>
              </>
            }
          >
            <Dms_req_equipment_detail_template
              reqisition_line_id={0}
              equipment_id={selectedData?.requisition_header_id ?? 0}
              handleGetpatientDetail={handleGetpatientDetail}
            ></Dms_req_equipment_detail_template>
          </LayoutSet2>
        </Grid>
        {selectedData?.reference_source === "Requisition" && (
          <Grid sm={12} xs={12}>
            <Dms_pathology_sample_collection_requisition_details_popup_seg
              columns={columns}
              requisitionDetails={selectedData}
            ></Dms_pathology_sample_collection_requisition_details_popup_seg>
          </Grid>
        )}
        {selectedData?.reference_source === "BILLING" && (
          <Grid sm={12} xs={12}>
            <Dms_pathology_sample_collection_bill_details_sgm
              requisitionType={selectedData}
              columns={tab_requisition_bill}
            ></Dms_pathology_sample_collection_bill_details_sgm>
          </Grid>
        )}

        <Grid sm={12} xs={12}>
          <Dms_pathology_sample_collection_item_details_popup_segmnet
            requisition_header_id={selectedData?.requisition_header_id}
            billing_header_id={selectedData?.billing_header_id}
            columns={tab_popup?.columns}
            selectedData={selectedData}
            handleOnSearch={handleOnSearch}
            ref={collectionitemData}
            countOfItems={countOfItems}
            tabitemAddAllow={tabitemAddAllow}
          ></Dms_pathology_sample_collection_item_details_popup_segmnet>
        </Grid>
      </Grid>
    </FormProvider>
  );
};
export default React.memo(Dms_equipment_sample_collection_item_details_sgm);

Dms_equipment_sample_collection_item_details_sgm.displayName =
  "Dms_equipment_sample_collection_item_details_sgm";
