"use client"
import * as React from "react";
import { FormProvider, useForm } from "react-hook-form";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import { Button, Grid, IconButton, Stack, Table, Tooltip, Typography } from "@mui/joy";
import { Add } from "@mui/icons-material";
import EditIcon from '@mui/icons-material/Edit';
import { iconSize_15px } from '@acutech_appearance/iconSize';
import { containerSpacing2CSS, CSSJoyTable1, CSSJoyTable2, CSSTableHeader1, CSSTiltle1 } from "@acutech_appearance/customStyle";
import { IEncounterDetail, IPatientDetailsTabDetails } from "./Ihcs_patient_sponsor_details_section";
import Hcs_sponsor_authorization_popup_segment from "./hcs_sponsor_authorization_popup_segment";
import { IAuthorized, useStoreSection } from "./hcs_patient_sponsor_details_section_store";
import "@acutech_appearance/responsive_tabel.css";
import { GlobalDateTimeFormat, isParseDateFormatter } from "@acutech_utils/appConstants";
import { SVG_Authorized_Icon } from "../../../_Svgs/CustomSvg";
import { IPlan } from "./hcs_patient_details_tab_segment";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import ColumnAT1 from "@acutech_lib/ColumnAT1";
import ColumnTH1 from "@acutech_lib/ColumnTH1";


export interface IProps {
    pIndex?: Number,
    tab_patient_authorization_details?: IPatientDetailsTabDetails | undefined;
    tab_sponsor_authorization_popup?: IPatientDetailsTabDetails | undefined;
    segmentProperties1: {
        patient_id: number;
        patient_encounter_id: number;
    };
    data?: string;
    planDetail?: IEncounterDetail[] | undefined;
    cindex: number;
    mPlan?: IPlan;
    type?: string;
    patient_encounter_id?: number
}
const HCS_patient_details_authorization_details_segment = (
    {
        ref,
        ...props
    }: IProps & {
        ref: React.RefObject<unknown>;
    }
) => {
    const segmentProperties1 = props?.segmentProperties1
    const data = props?.data
    const tab_patient_authorization_details = props?.tab_patient_authorization_details;
    const columns = props?.tab_patient_authorization_details?.columns;
    const tab_sponsor_authorization_popup = props?.tab_sponsor_authorization_popup;
    const pIndex = props?.pIndex;
    const cindex = props?.cindex;
    const PlanDetail = props?.planDetail;
    const StoreSectionStore = useStoreSection();
    const storeAuthorizedList = React.useMemo(() => StoreSectionStore.getAuthorized(props?.mPlan?.plan_reference_id as string),
        [StoreSectionStore.getAuthorized(props?.mPlan?.plan_reference_id as string), props?.mPlan?.plan_reference_id, pIndex]);

    const [stripe, setStripe] = React.useState("odd");
    const [segmentProperties, setSegmentProperties] = React.useState({
        isauthorizationModelShow: false,
    })
    const [editIndex, setEditIndex] = React.useState<number | null>(null)
    const formMethods = useForm({
    });
    const {
        getValues,
        reset,
        handleSubmit,
        getFieldState,
        watch,
        register,
        setValue,
        formState: { isValid: fromIsValid },
    } = formMethods;

    const handleOnEdit = (index: number | null) => {
        setSegmentProperties({ ...segmentProperties, isauthorizationModelShow: true, });
        setEditIndex(index)
    }
    const handleOnClick = () => {
        setSegmentProperties({ ...segmentProperties, isauthorizationModelShow: true });
        setEditIndex(null)
    }
    const onHandlePopupClose = React.useCallback(() => {
        setSegmentProperties({ ...segmentProperties, isauthorizationModelShow: false });
    }, [segmentProperties.isauthorizationModelShow]);
    React.useEffect(() => {
        const myEffectFun = async () => {
            // ✅ dono null-safe checks
            if (Array.isArray(PlanDetail) && PlanDetail.length > 0) {
                const VAutho = props?.mPlan?.json_authorization_details;
                if (!Array.isArray(storeAuthorizedList) || storeAuthorizedList.length === 0) {
                    await StoreSectionStore.bulkSetAuthorizedList(
                        cindex,
                        props?.mPlan?.plan_reference_id as string,
                        VAutho as IAuthorized[]
                    );
                }
            }
        };
        myEffectFun();
    }, [props?.mPlan?.plan_reference_id]);

    const TotalAmount = storeAuthorizedList
        ?.filter((item) => item?.status !== 'CANCELLED' && item?.status !== 'REJECTED')
        ?.map((item) => Number(item?.txt_authorized_amount) || 0)
        .reduce((acc: number, current: number) => acc + current, 0) ?? 0;

    return (
        <FormProvider {...formMethods}>
            <LayoutSet2
                widgetIcon={<SVG_Authorized_Icon fontColor='#077263'></SVG_Authorized_Icon>}
                title={tab_patient_authorization_details?.tab_display_name_1}
                toolbar={
                    <Stack direction={"row"} about={"accordionToolbarContainer"} spacing={1}>
                        <Stack direction={"row"} spacing={0.2} alignItems={"center"}>

                            <Typography sx={{ ...CSSTiltle1, }}>Total Amount. :</Typography>
                            <Typography sx={{ ...CSSTiltle1, }}>₹ {new Intl.NumberFormat('en-IN').format(TotalAmount)}</Typography>
                        </Stack>
                        {/* <Typography startDecorator={<FormLabelAT sx={{ fontSize: "bold" }} >Total Amount:</FormLabelAT>}
                            endDecorator={<Typography level="title-sm"  >₹{new Intl.NumberFormat('en-IN').format(TotalAmount)}</Typography>} ></Typography> */}
                        <Button
                            variant="solid"
                            color="primary"
                            startDecorator={<Add />}
                            onClick={() => handleOnClick()}
                        >Add </Button>
                    </Stack>
                }>
                <Grid container sx={containerSpacing2CSS}>
                    {/* <Table
                        className="list_table"
                        size="sm"
                        aria-label="striped table"
                        stripe={"odd"}
                        borderAxis="xBetween"
                        sx={CSSTableHeader1}
                    > */}
                    <Table
                        // {...props}
                        sx={
                            CSSJoyTable2

                        }
                        borderAxis="both"
                        stickyHeader
                    >
                        <thead>
                            <tr>
                                {columns?.lbl_authorized_amount?.column_visibility && (
                                    <ColumnTH1 sx={{ width: 50 }}>
                                        {columns?.lbl_authorized_amount?.column_display_name_1}
                                    </ColumnTH1>
                                )}
                                {columns?.lbl_authorized_date?.column_visibility && (
                                    <ColumnTH1 sx={{ width: 50 }}>
                                        {columns?.lbl_authorized_date?.column_display_name_1}
                                    </ColumnTH1>
                                )}
                                {columns?.lbl_reference_no?.column_visibility && (
                                    <ColumnTH1 sx={{ width: 50 }}>
                                        {columns?.lbl_reference_no?.column_display_name_1}
                                    </ColumnTH1>
                                )}
                                {columns?.lbl_reference_date?.column_visibility && (
                                    <ColumnTH1 sx={{ width: 50 }}>
                                        {columns?.lbl_reference_date?.column_display_name_1}
                                    </ColumnTH1>
                                )}
                                <ColumnTH1 sx={{ width: 30 }}>
                                    {"Status"}
                                </ColumnTH1>
                                {columns?.lbl_authorization_remark?.column_visibility && (
                                    <ColumnTH1 sx={{ width: 80 }}>
                                        {columns?.lbl_authorization_remark?.column_display_name_1}
                                    </ColumnTH1>
                                )}
                                {columns?.lbl_edit?.column_visibility && (
                                    <ColumnTH1 sx={{ width: 20 }}>
                                        {columns?.lbl_edit?.column_display_name_1}
                                    </ColumnTH1>
                                )}
                            </tr>
                        </thead>
                        <tbody>
                            {storeAuthorizedList && storeAuthorizedList?.map((cItem, index: Number) => {
                                const isCancelledOrRejected = cItem?.status === 'CANCELLED' || cItem?.status === 'REJECTED';
                                return (
                                    <tr
                                        key={cItem?.authorized_reference_id}
                                        title={isCancelledOrRejected ? cItem?.status : undefined}
                                        style={{
                                            backgroundColor: isCancelledOrRejected ? '#F9E7E9' : undefined
                                        }}
                                    >
                                        {/* <tr key={cItem?.authorized_reference_id}> */}
                                        <ColumnAT1 textAlign={"center"} data-label={columns?.lbl_authorized_amount?.column_display_name_1}>
                                            ₹{new Intl.NumberFormat('en-IN').format(cItem?.txt_authorized_amount ?? 0.00)}
                                        </ColumnAT1>
                                        <ColumnAT1 data-label={columns?.lbl_authorized_date?.column_display_name_1}>
                                            {isParseDateFormatter(cItem?.dt_authorized_date as Date, GlobalDateTimeFormat())}
                                        </ColumnAT1>
                                        <ColumnAT1 textAlign="justify" data-label={columns?.lbl_reference_no?.column_display_name_1}>
                                            {cItem.txt_reference_no}
                                        </ColumnAT1>
                                        <ColumnAT1 data-label={columns?.lbl_reference_date?.column_display_name_1}>
                                            {isParseDateFormatter(cItem?.dt_reference_date as Date, GlobalDateTimeFormat())}
                                        </ColumnAT1>
                                        <ColumnAT1 data-label={'Satus'}>
                                            {cItem.status}
                                        </ColumnAT1>
                                        <ColumnAT1 textAlign="justify" data-label={columns?.lbl_authorization_remark?.column_display_name_1}>
                                            {cItem.txt_authorization_remark}
                                        </ColumnAT1>
                                        <ColumnAT1 data-label={columns?.lbl_edit?.column_display_name_1}>
                                            <Tooltip arrow title="Edit">
                                                <IconButton
                                                    size="sm"
                                                    variant="outlined"
                                                    color="primary"
                                                    onClick={() => {
                                                        handleOnEdit(Number(index))
                                                    }}
                                                    sx={{ minHeight: "unset", height: "21px" }}
                                                >
                                                    <EditIcon sx={{ ...iconSize_15px }} />
                                                </IconButton>
                                            </Tooltip>

                                        </ColumnAT1>
                                    </tr>

                                )
                            })}
                        </tbody>
                    </Table>
                </Grid>
                {tab_sponsor_authorization_popup?.tab_visibility && (
                    <Grid xs={12}>
                        {(segmentProperties?.isauthorizationModelShow) && (
                            <Hcs_sponsor_authorization_popup_segment
                                type={props?.type}
                                mPlan={props?.mPlan?.plan_reference_id}
                                data={data}
                                segmentProperties1={segmentProperties1}
                                pIndex={pIndex ? pIndex : null}
                                editIndex={editIndex}
                                setEditIndex={setEditIndex}
                                onHandlePopupClose={onHandlePopupClose}
                                tab_sponsor_authorization_popup={tab_sponsor_authorization_popup}
                            ></Hcs_sponsor_authorization_popup_segment>
                        )}
                    </Grid>
                )}
            </LayoutSet2>

        </FormProvider >
    )
}
export default React.memo(HCS_patient_details_authorization_details_segment);
HCS_patient_details_authorization_details_segment.displayName = "HCS_patient_details_authorization_details_segment";