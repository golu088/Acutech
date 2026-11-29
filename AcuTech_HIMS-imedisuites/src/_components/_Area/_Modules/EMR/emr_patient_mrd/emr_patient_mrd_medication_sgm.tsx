'use client'
import * as React from 'react';
import {
    Accordion, AccordionDetails, AccordionGroup, AccordionSummary,
    Table, Typography, Grid,
    Tooltip,
    Stack
} from '@mui/joy';
import "@acutech_appearance/responsive_tabel_2.css";
import LayoutSet2 from '../../../../_Layouts/LayoutSet2';
import { accordion1CSS, accordion2CSS, containerSpacing1CSS, CSSJoyTable1, iconStyle1CSS, iconStyle2CSS, mrdGridItem1CSS, typography1CSS, typography2CSS } from '@acutech_appearance/customStyle';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import PersonIcon from '@mui/icons-material/Person';
import { IMedicationResults, IMrdOnSearch, IMrdMedication } from './iemr_patient_mrd';
import _ from 'lodash';
import { GetPatientMRDMedicationDetailsEP } from '@acutech_WEP_FORMS/EMR/emr_patient_mrdWEB/emr_patient_mrdWEB';
import { useQuery } from '@tanstack/react-query';
interface IProps {
    filterData?: IMrdOnSearch
}

const Emr_patient_mrd_medication_sgm = (
    {
        ref,
        filterData
    }: IProps & {
        ref?: React.RefObject<unknown>;
    }
) => {

    const {
        data: medicationList,
    } = useQuery({
        queryKey: ['EmdMedicationList', filterData?.uid],
        refetchOnWindowFocus: false,
        enabled: Boolean(filterData?.tgl_btn_bill_type && filterData?.tgl_btn_bill_type !== ""),
        queryFn: async () => {
            return await GetPatientMRDMedicationDetailsEP(
                filterData?.txt_admission_number ?? "", filterData?.txt_registration_number ?? "", '', filterData?.txt_booking_number ?? "", 0, 0, filterData?.dt_from_date?.toLocaleString() ?? '', filterData?.dt_to_date?.toLocaleString() ?? '', 0, true, 5, 1, filterData?.tgl_btn_bill_type, 0, '', 0, 3, '');
        }
    });

    return (

        <React.Fragment>
            <Grid container sx={containerSpacing1CSS}>
                {medicationList?.data?.map((x: IMrdMedication) => {

                    let medicationGroupList = Object.entries(_.groupBy(x?.results, 'Creation_date'));

                    return (
                        <Grid xs={12} key={x?.code}>
                            <LayoutSet2
                                title={x?.label}
                                sx={accordion1CSS}
                                expanded={true}
                                toolbar={
                                    (
                                        <Typography
                                            level='title-md'
                                            minWidth={'70px'}
                                            sx={{
                                                ...typography1CSS,
                                                color: 'var(--Main-Header-Background)'
                                            }}
                                        >Count : {medicationGroupList?.length ?? 0}</Typography>)
                                }>

                                <AccordionGroup
                                    variant="soft"
                                    sx={accordion2CSS}>
                                    {
                                        medicationGroupList?.map(([medicationDate, medications], index) => {

                                            const medObj = medications?.find((x: IMedicationResults) => x.Creation_date == medicationDate);

                                            const createdBy = medObj?.created_by_name;
                                            const employeeName = medObj?.employee_name;

                                            return (
                                                <Accordion key={index} defaultExpanded={(index === 0 || index === 1) ? true : false}>

                                                    <AccordionSummary >

                                                        <Grid container xs={12} >

                                                            <Grid xs={12} sm={8.55}>

                                                                <Stack spacing={2} direction={'row'}>

                                                                    <Tooltip
                                                                        arrow
                                                                        title={`Medication Test Date & Time`}
                                                                        placement='bottom-start'>
                                                                        <Typography
                                                                            level='title-md'
                                                                            noWrap
                                                                            sx={typography1CSS}
                                                                            startDecorator={
                                                                                <CalendarMonthIcon sx={iconStyle1CSS} />} >
                                                                            {medicationDate}
                                                                        </Typography>
                                                                    </Tooltip>

                                                                    <Tooltip
                                                                        arrow
                                                                        title="Advice By"
                                                                        placement="bottom-start"
                                                                    >
                                                                        <Typography
                                                                            level="title-md"
                                                                            noWrap
                                                                            sx={typography2CSS}
                                                                            startDecorator={<PersonIcon sx={iconStyle2CSS} />}
                                                                        >
                                                                            {employeeName}
                                                                        </Typography>
                                                                    </Tooltip>

                                                                </Stack>
                                                            </Grid>


                                                            <Grid xs={12} sm={3.4} sx={mrdGridItem1CSS}>
                                                                {(createdBy && createdBy !== '') && (
                                                                    <Tooltip
                                                                        arrow
                                                                        title={'Created By'}
                                                                        placement="bottom-start">
                                                                        <Typography
                                                                            level='title-md'
                                                                            noWrap
                                                                            sx={typography2CSS}
                                                                            startDecorator={
                                                                                <PersonIcon sx={iconStyle2CSS} />} >
                                                                            {createdBy ?? ""}
                                                                        </Typography>

                                                                    </Tooltip>
                                                                )}

                                                            </Grid>
                                                        </Grid>

                                                    </AccordionSummary>

                                                    <AccordionDetails>
                                                        <Table
                                                            borderAxis={"both"}
                                                            sx={{
                                                                ...CSSJoyTable1,
                                                                "& tr > *:last-child": {
                                                                    position: "static",
                                                                    right: 0,
                                                                    bgcolor: "var(--TableCell-headBackground)",
                                                                },
                                                                "& thead tr > th:last-child": {
                                                                    bgcolor: "var(--Main-Header-Background)",
                                                                },
                                                                // "& td": {
                                                                //     padding: "1px !important",
                                                                // },
                                                            }}
                                                        >

                                                            <thead>
                                                                <tr>
                                                                    <th scope="col" style={{ width: '40%' }} >Medicine Name</th>
                                                                    <th scope="col">Drug Route</th>
                                                                    <th scope="col">Dose Summary</th>
                                                                    <th scope="col">Remarks</th>
                                                                </tr>
                                                            </thead>

                                                            <tbody>
                                                                {medications?.map((x: IMedicationResults, ind) => (
                                                                    <tr key={ind}>
                                                                        <td scope="row" data-label="Medicine Name" style={{padding:"4px"}}
                                                                        >{x?.medication}</td>
                                                                        <td scope="row" data-label="Drug Route"  style={{padding:"4px"}}>{x?.Drug_route_code}</td>
                                                                        <td scope="row" data-label="Dose Summary"  style={{padding:"4px"}}>{x?.dose_summary}</td>
                                                                        <td scope="row" data-label="Remarks" style={{padding:"4px"}}>{x?.remarks}</td>
                                                                    </tr>
                                                                ))}

                                                            </tbody>
                                                        </Table></AccordionDetails>
                                                </Accordion>

                                            )
                                        })
                                    }
                                </AccordionGroup>

                            </LayoutSet2>
                        </Grid>
                    )
                })}
            </Grid>

        </React.Fragment>

    )
}

export default React.memo(Emr_patient_mrd_medication_sgm);
Emr_patient_mrd_medication_sgm.displayName = "Emr_patient_mrd_medication_sgm";
