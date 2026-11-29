import React from "react";
import {
    Modal,
    ModalDialog,
    ModalClose,
    DialogTitle,
    DialogContent,
} from "@mui/joy";
import dynamic from "next/dynamic";
import Loader2 from "@acutech_LAYOUTS/Loader2";
import { IBillingPermission, IBillType, IItemResult, IPackageRef, IPatientBillDtDefVal } from "../Ibms_billing";
import { IGetSystemProfileValuesEP } from "@acutech_WEP_GLOBAL/SYM/sym_profilesWEB/Isym_profilesWEB";
import { IGetPriceItemAgainstPriceListEP } from "@acutech_WEP_GLOBAL/BMS/bms_price_listsWEB/Ibms_price_listsWEB";
import { IGetAdmissionDetailsAgainstBillDateEP } from "@acutech_WEP_FORMS/HCS/hcs_patient_bedsWEB/Ihcs_patient_bedsWEB";
import { IPackageRes } from "./Ibms_billing_package";
import { BackdropContextType } from "@acutech_LAYOUTS/BackdropProvider";
import { IPatientAdmissionBillingDetails } from "@acutech_WEP_GLOBAL/FDS/fds_patient_detailsWEB/Ifds_patient_detailsWEB";
import { IPatientRegDetailsTem1 } from "@acutech_modules/FDS/fds_templates/Ifds_patient_registration_details_segment";


const Bms_billing_package_sgm = dynamic(() => import("./bms_billing_package_sgm"),
    {
        ssr: false,
        loading: () => <Loader2 size="small" msg="Loading..." sx={{ position: 'relative' }} />,
    }
);

interface IProps {
    open: boolean;
    row: IItemResult | null;
    onClose: () => void;
    billDetails: IPatientBillDtDefVal | undefined;
    billType?: IBillType;
    patientId?: number;
    patientEncounterId?: number;
    billingHeaderId?: number;
    isItemLoading: boolean;
    isBillingItemsLoading: boolean;
    systemProfileValues: IGetSystemProfileValuesEP | undefined;
    priceItemList: IGetPriceItemAgainstPriceListEP[] | undefined;
    admissionDetails: IGetAdmissionDetailsAgainstBillDateEP | undefined;
    profileMap: Record<string, string>;
    ssn: string | undefined;
    ref?: React.RefObject<IPackageRef | null>;
    onHanldeClickPackageSave?: (data: IPackageRes, row: IItemResult | null) => void;
    backdrop: BackdropContextType;
    getPermission: IBillingPermission;
    patientDetail: (IPatientAdmissionBillingDetails & IPatientRegDetailsTem1) | null | undefined
}

const Bms_billing_package_modal_sgm = ({
    open,
    onClose,
    row,
    billDetails,
    billType,
    patientId,
    patientEncounterId,
    billingHeaderId,
    isItemLoading,
    isBillingItemsLoading,
    systemProfileValues,
    priceItemList,
    admissionDetails,
    profileMap,
    ssn,
    onHanldeClickPackageSave,
    ref,
    backdrop,
    getPermission,
    patientDetail
    
}: IProps) => {

    return (
        <Modal open={open} onClose={onClose}
            sx={{
                '& .ToolBarContainer': {
                    borderRadius: '10px 10px 0 0'
                }
            }}
        >
            <ModalDialog
                sx={{
                    width: "90vw",
                    maxWidth: 1200,
                    maxHeight: "90vh",
                    overflow: "auto",
                }}
            >
                <DialogContent>
                    <Bms_billing_package_sgm
                        onClose={onClose}
                        row={row}
                        billDetails={billDetails}
                        billType={billType}
                        patientId={patientId}
                        patientEncounterId={patientEncounterId}
                        billingHeaderId={billingHeaderId}
                        isItemLoading={isItemLoading}
                        isBillingItemsLoading={isBillingItemsLoading}
                        systemProfileValues={systemProfileValues}
                        priceItemList={priceItemList}
                        admissionDetails={admissionDetails}
                        profileMap={profileMap}
                        ssn={ssn}
                        onHanldeClickPackageSave={onHanldeClickPackageSave}
                        backdrop={backdrop}
                        getPermission={getPermission}
                        patientDetail={patientDetail}
                    />
                </DialogContent>
            </ModalDialog>
        </Modal>
    );
};

export default React.memo(Bms_billing_package_modal_sgm);