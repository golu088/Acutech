import React from "react";
import {
    Modal,
    ModalDialog, DialogContent
} from "@mui/joy";
import dynamic from "next/dynamic";
import Loader2 from "@acutech_LAYOUTS/Loader2";
import { IGetSystemProfileValuesEP } from "@acutech_WEP_GLOBAL/SYM/sym_profilesWEB/Isym_profilesWEB";
import { IGetPriceItemAgainstPriceListEP } from "@acutech_WEP_GLOBAL/BMS/bms_price_listsWEB/Ibms_price_listsWEB";
import { IGetAdmissionDetailsAgainstBillDateEP } from "@acutech_WEP_FORMS/HCS/hcs_patient_bedsWEB/Ihcs_patient_bedsWEB";
// import { IPackageRes } from "./Ibms_billing_package";
import { BackdropContextType } from "@acutech_LAYOUTS/BackdropProvider";
import { IPatientTemplateRes1 } from "@acutech_modules/FDS/fds_templates/fds_patient_admitted_details_segment1";


const Bms_ipd_opd_package_sgm = dynamic(() => import("./Bms_ipd_opd_package_sgm"),
    {
        ssr: false,
        loading: () => <Loader2 size="small" msg="Loading..." sx={{ position: 'relative' }} />,
    }
);

interface IProps {
    open: boolean;
    row: any | null;
    onClose: () => void;
    billDetails?: any | undefined;
    billType?: any;
    patientId?: number;
    patientEncounterId?: number;
    billingHeaderId?: number;
    isItemLoading?: boolean;
    isBillingItemsLoading?: boolean;
    systemProfileValues?: IGetSystemProfileValuesEP | undefined;
    priceItemList?: IGetPriceItemAgainstPriceListEP[] | undefined;
    admissionDetails?: IGetAdmissionDetailsAgainstBillDateEP | undefined;
    profileMap?: Record<string, string>;
    ssn?: string | undefined;
    ref?: React.RefObject<any | null>;
    onHanldeClickPackageSave?: (data: any, row: any | null) => void;
    backdrop?: BackdropContextType;
    getPermission?: any;
    patientDetail?: (IPatientTemplateRes1) | null | undefined
}

const Bms_ipd_opd_package_modal_sgm = ({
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
                    maxHeight: "70vh",
                    overflow: "auto",
                }}
            >
                <DialogContent>

                    <Bms_ipd_opd_package_sgm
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
                        // onHanldeClickPackageSave={onHanldeClickPackageSave}
                        backdrop={backdrop}
                        // getPermission={getPermission}
                        patientDetail={patientDetail}
                    />

                </DialogContent>
            </ModalDialog>
        </Modal>
    );
};

export default React.memo(Bms_ipd_opd_package_modal_sgm);