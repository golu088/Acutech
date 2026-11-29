import * as React from "react";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import {
    Button, Grid, ModalClose,
    Stack
} from "@mui/joy";
import "@acutech_appearance/responsive_tabel_2.css";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import { toast } from "react-toastify";
import { v4 as uuidv4 } from "uuid";
import { IGetSystemProfileValuesEP } from "@acutech_WEP_GLOBAL/SYM/sym_profilesWEB/Isym_profilesWEB";
import { IGetPriceItemAgainstPriceListEP } from "@acutech_WEP_GLOBAL/BMS/bms_price_listsWEB/Ibms_price_listsWEB";
import { IGetAdmissionDetailsAgainstBillDateEP } from "@acutech_WEP_FORMS/HCS/hcs_patient_bedsWEB/Ihcs_patient_bedsWEB";

import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import {
    IGetBilledPackageItemsEP,
    IUpdatePackageBilledItemsEP,
} from "@acutech_WEP_GLOBAL/BMS/bms_billingWEB/Ibms_billingWEB";
import { useQuery } from "@tanstack/react-query";
import {
    GetBilledPackageItemsEP,
    UpdatePackageBilledItemsEP
} from "@acutech_WEP_GLOBAL/BMS/bms_billingWEB/bms_billingWEB";
import { BackdropContextType } from "@acutech_LAYOUTS/BackdropProvider";
import { IEmployees1 } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/Iems_employeesWEB";
import UpdateButtonContainer, { buttonCodes } from "@acutech_CONTAINTER/UpdateButtonContainer";
import LayoutSet1 from "@acutech_LAYOUTS/LayoutSet1";
import Bms_ipd_opd_package_billed_items_sgm, {
    IBilledPackageItemsRef,
} from "./Bms_ipd_opd_package_billed_items_sgm";
import { IPatientTemplateRes1 } from "@acutech_modules/FDS/fds_templates/fds_patient_admitted_details_segment1";



interface IBmsBillingPackagePrintFloatingProps {
    children: React.ReactNode;
}



interface IServiceDateValue {
    dt_service_date_time: Date | null;
}

const defaultServiceDateValue: IServiceDateValue = {
    dt_service_date_time: new Date(),
};

interface IProps {
    onClose: () => void;
    row?: any | null;
    billDetails?: any | undefined;
    billType?: string;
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
    backdrop?: BackdropContextType;
    patientDetail?: (IPatientTemplateRes1) | null | undefined
}

const Bms_ipd_opd_package_sgm = ({
    onClose,
    row,
    billDetails,
    billType,
    patientId = 0,
    patientEncounterId = 0,
    billingHeaderId = 0,
    isItemLoading = false,
    isBillingItemsLoading = false,
    systemProfileValues,
    priceItemList,
    admissionDetails,
    profileMap,
    ssn,
    ref,
    backdrop,
    patientDetail

}: IProps) => {
    const billedItemsRef = React.useRef<IBilledPackageItemsRef>(null);
    const UpdateButtonRef = React.useRef(null);

    console.log("row--", row)

    const isAmountVisible = React.useMemo(() => Boolean(row?.tot_after_discount), [row?.tot_after_discount]);

    const [sectionProperties, setSectionProperties] = React.useState({
        isUpdating: false,
        sectionKey: uuidv4(),
    });
    const [validProperties, setValidProperties] = React.useState({
        isAction: "",
        isValid: true,
    });
    const [deletedLineIds, setDeletedLineIds] = React.useState<Set<number>>(new Set());
    const [doctorChanges, setDoctorChanges] = React.useState<Record<number, any>>({});
    const [updateProperties, setupdateProperties] = React.useState({
        isDisable: false,
        isCancel: false,
        isEditing: true,
    });

    const segmentDisable = (
        disabled?: boolean,
        isCancel?: boolean,
        isEditing?: boolean,
    ) => {
        setupdateProperties((prev) => ({
            ...prev,
            isDisable: disabled ?? false,
            isCancel: isCancel ?? false,
            isEditing: isEditing ?? false,
        }));
    };

    React.useEffect(() => {
        if (billingHeaderId && billingHeaderId > 0) {
            setupdateProperties((prev) => ({
                ...prev,
                isDisable: true,
                isEditing: false,
            }));
        }
    }, [billingHeaderId]);



    const facility_id = React.useMemo(() => admissionDetails?.facility_id, [admissionDetails?.facility_id])

    const packageLineNumber = React.useMemo(
        () => (row?.billing_line_id ?? 0),
        [row]
    );




    const {
        data: billedItems,
        isLoading: isLoadingBilledItem,
        isFetching: isFetchingBilledItem,
        refetch: onHandleRefreshBilledItem,
    } = useQuery({
        queryKey: [
            "GetBilledPackageItems",
            billingHeaderId,
            packageLineNumber,
            billType,
        ],
        enabled:
            Number(row?.billing_line_id ?? 0) > 0 && Number(packageLineNumber ?? 0) > 0,
        queryFn: async () => {
            const res = await GetBilledPackageItemsEP(
                billingHeaderId ?? 0,
                packageLineNumber ?? 0,
                String((billType as any)?.bill_type_code ?? billType ?? "IPD"),
                true,
                5,
                1,
                "VIEW_BILL"
            );

            return (res?.data ?? []) as IGetBilledPackageItemsEP[];
        },
    });

    const visibleBilledItems = React.useMemo(() => {
        return (billedItems ?? []).filter(
            (item) => !deletedLineIds.has(Number((item as any)?.billing_line_id))
        );
    }, [billedItems, deletedLineIds]);

    const totalPackageCost = React.useMemo(() => {
        return (visibleBilledItems ?? []).reduce(
            (sum, item) => sum + Number(item.package_cost ?? 0),
            0
        );
    }, [visibleBilledItems]);

    const handleDeleteItem = React.useCallback(
        (billing_line_id?: number) => {
            if (!billing_line_id) return;

            setDeletedLineIds((prev) => {
                const next = new Set(prev);
                next.add(billing_line_id);
                return next;
            });
        },
        []
    );

    const handleOnSubheaderButtonClick = async (flag: buttonCodes, value: string) => {

        if (flag === "UPDATE") {
            billedItemsRef.current?.stopEditing();

            const allItems = (billedItems ?? []).map((item) => {
                const lineId = Number((item as any)?.billing_line_id);

                const empObj = item?.employee_option?.find((x: IEmployees1) => x?.employee_id === item?.employee_id)

                return {
                    billing_line_id: item?.billing_line_id,
                    item_id: item?.item_id,
                    employee_id: item?.employee_id,
                    department_id: item?.department_id,
                    doctor_visit_id: item?.doctor_visit_id,
                    appointment_id: item?.appointment_id,
                    appointment_visit_type_id: item?.appointment_visit_type_id,
                    doctor: doctorChanges.hasOwnProperty(lineId)
                        ? doctorChanges[lineId]
                        : empObj,
                    status: !deletedLineIds.has(lineId),
                };
            });

            const payload: IUpdatePackageBilledItemsEP = {
                billing_header_id: Number(billingHeaderId),
                json_item_details: JSON.stringify(allItems),
                status: true,
                flag: "VIEW_BILL"
            };

            try {
                setSectionProperties((prev) => ({ ...prev, isUpdating: true }));

                const res = await UpdatePackageBilledItemsEP(payload);

                if (res?.action === "success") {
                    toast[res?.action as "success"](res?.title);

                    setDeletedLineIds(new Set());
                    setDoctorChanges({});

                    onHandleRefreshBilledItem();
                    setupdateProperties((prev) => ({
                        ...prev,
                        isDisable: true,
                        isEditing: false,
                        isCancel: false
                    }));

                    setValidProperties((x) => ({
                        ...x,
                        isValid: true,
                        isAction: "success",
                    }));

                } else {
                    toast[(res?.action as "error") ?? "error"](
                        res?.title ?? "Something went wrong. Please try again."
                    );
                }
            } catch (error) {
                toast.error("Something went wrong. Please try again.");
            } finally {
                setSectionProperties((prev) => ({ ...prev, isUpdating: false }));
            }
        }
    };



    return (
        <LayoutSet1
            title={"Package Details"}
            toolbarSx={{ flex: 1 }}

            containerSx={{
                height: "calc(90vh - 250px)",
                overflowY: "auto",
                overflowX: "hidden",
            }}

            toolbar={
                <Stack
                    direction={"row"}
                    spacing={1}
                    alignItems={"center"}
                    justifyContent={"flex-end"}
                    marginRight={"40px"}
                    width={"100%"}
                >
                    <Stack direction="row" spacing={1} alignItems="center" sx={{ marginLeft: "4px" }}>

                        <FormLabelAT >
                            Item Name: <b>{row?.items ?? "-"}</b>
                        </FormLabelAT>
                        <FormLabelAT >|</FormLabelAT>
                        <FormLabelAT >
                            Package Cost: <b>{Number(row?.tot_after_discount ?? 0).toFixed(2)}</b>
                        </FormLabelAT>
                        <FormLabelAT >|</FormLabelAT>
                        <FormLabelAT >
                            Total Items: <b>{visibleBilledItems?.length ?? 0}</b>
                        </FormLabelAT>
                    </Stack>

                    <Stack direction="row" spacing={3} alignItems={"center"}>




                        <UpdateButtonContainer
                            handleOnSubheaderButtonClick={
                                handleOnSubheaderButtonClick
                            }
                            id={Number(billingHeaderId)}
                            P_ButtonSet={{
                                isUpdateVisible: true,
                                isEditVisible: true,
                                isCancelVisible: true,
                                isUpdateLoading:
                                    sectionProperties.isUpdating,
                            }}
                            is_Disable={segmentDisable}
                            is_Valid={{
                                valid: validProperties?.isValid,
                                action: validProperties?.isAction,
                            }}
                            ref={UpdateButtonRef}
                        ></UpdateButtonContainer>

                    </Stack>

                    <ModalClose
                        onClick={() => onClose()}
                        sx={{
                            position: "static",
                            transform: "none",
                            ml: 1,
                        }}
                    />
                </Stack>
            }

            footer={<Stack
                direction="row"
                spacing={5}
                justifyContent="center"
                mt={"8px"}
                mb={"8px"}
            >
                <Button
                    variant="outlined"
                    color="danger"
                    onClick={onClose}
                    startDecorator={<CloseRoundedIcon />}
                //   disabled={isBillNowLoading}
                >
                    Close
                </Button>


            </Stack>}
        >
            <Grid
                container
                sx={{
                    ...containerSpacing2CSS,
                    padding: "5px",
                }}
            >
                {(visibleBilledItems?.length ?? 0) > 0 && (
                    <Grid xs={12}>
                        <Bms_ipd_opd_package_billed_items_sgm
                            ref={billedItemsRef}
                            billingHeaderId={billingHeaderId ?? 0}
                            packageLineNumber={packageLineNumber}
                            billType={billType}
                            isAmountVisible={isAmountVisible}
                            isEditing={updateProperties.isEditing}
                            isLoadingBilledItem={isLoadingBilledItem || isFetchingBilledItem}
                            billedItems={visibleBilledItems}
                            onHandleRefreshBilledItem={onHandleRefreshBilledItem}
                            onHandleDeleteItem={handleDeleteItem}
                            doctorChanges={doctorChanges}
                            setDoctorChanges={setDoctorChanges}
                            backdrop={backdrop}
                            facility_id={facility_id ?? 0}
                            patientEncounterId={patientEncounterId}
                            patientId={patientId}
                            //   serviceDateWatch={serviceDateWatch as Date}
                            billDetails={billDetails}
                        />
                    </Grid>
                )}




            </Grid>


        </LayoutSet1>
    );
};

export default React.memo(Bms_ipd_opd_package_sgm);
Bms_ipd_opd_package_sgm.displayName = "Bms_ipd_opd_package_sgm";