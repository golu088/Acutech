import * as React from 'react'
import { IMedicineTemplateLines } from '@acutech_WEP_MASTER/EMR/emr_medicine_WEB/iemr_medicine_WEB';
import { Box, CircularProgress, Sheet, Stack, Table } from '@mui/joy';
import { IDrugUnit, IMedicationList, IMedicine } from '../../ihcs_medication_segment';
import { IQuickCode } from '@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/Isym_quick_codesWEB';
import { IUom } from '@acutech_WEP_GLOBAL/SYM/SYM_UomWEB/ISYM_UomWEB';
import { v4 as uuidv4 } from "uuid";
import { IDrugRoute } from '@acutech_WEP_GLOBAL/EMR/EMR_MedicineWEB/IEMR_MedicineWEB';
import { FormLabelAT } from '@acutech_lib/FormLabelAT';

interface IProps {
    template_line_details: IMedicineTemplateLines[];
    medicineList?: IMedicine[];
    doseList?: IQuickCode[],
    drugUnit?: IDrugUnit[];
    frequencyList?: IQuickCode[];
    medicineTakenList?: IQuickCode[];
    durationList?: IUom[];
    drugRouteList?: IDrugRoute[];
    routineList?: IQuickCode[];
    medicineType?: IQuickCode[];
}
const Hcs_medication_template_view_sgm = ({
    template_line_details,
    medicineList,
    doseList,
    drugUnit,
    frequencyList,
    medicineTakenList,
    durationList,
    drugRouteList,
    routineList,
    medicineType

}: IProps) => {


    const [itemList, setItemList] = React.useState<IMedicationList[]>();
    const [segmentProperty, setSegmentProperties] = React.useState({
        isLoading: false
    })

    React.useEffect(() => {
        if (template_line_details) {
            setSegmentProperties((prev) => ({ ...prev, isLoading: true }));
            getMedicineList();
        }
    }, [template_line_details])


    const getMedicineList = () => {

        const tempItemList: IMedicationList[] = [];

        template_line_details && template_line_details?.map((temMedLine: IMedicineTemplateLines) => {
            if (temMedLine?.medicine_template_line_id &&
                temMedLine?.medicine_template_line_id > 0) {

                let vDose = {};

                const fDose = doseList && doseList?.find((x: IQuickCode) => {
                    return x?.value?.toString() === temMedLine?.dose_qty?.toString()
                })

                if (fDose && fDose?.description) {
                    vDose = {
                        dose_code: fDose?.value,
                        dose_description: fDose?.description
                    }
                } else {
                    vDose = {
                        dose_code: temMedLine?.dose_qty?.toString(),
                        dose_description: temMedLine?.dose_qty?.toString()
                    }
                }

                const vDrugUnit: IDrugUnit | undefined = drugUnit && drugUnit?.find((x: IDrugUnit) => x.id === temMedLine?.dose_qty_unit) as IDrugUnit;

                const vDrFrequency: IQuickCode | undefined = frequencyList && frequencyList?.find((x: IQuickCode) => x.value === temMedLine?.dose_frequency_code);
                const vWhenTake: IQuickCode | undefined = medicineTakenList && medicineTakenList?.find((x: IQuickCode) => x.value === temMedLine?.meal);
                const vDuration: IUom | undefined = durationList && durationList?.find((x: IUom) => x.uom_id === temMedLine?.dose_duration_unit);
                const vDrugRoute: IDrugRoute | undefined = drugRouteList && drugRouteList?.find((x: IDrugRoute) => x.drug_route_id === temMedLine?.drug_route_id);

                const routine_codes = temMedLine?.routine_codes?.split(",");

                const routines: IQuickCode[] | undefined = routine_codes && routine_codes?.map((data: string) => {
                    const tempRoutine: IQuickCode | undefined = routineList && routineList?.find((x: IQuickCode) => x?.value?.toString() === data?.toString());
                    return tempRoutine as IQuickCode;
                })

                const vMedType: IQuickCode | undefined = medicineType && medicineType?.find((x: IQuickCode) => x.value === temMedLine?.medicine_type_code);

                const vItem: IMedicationList = {
                    medicine_template_line_id: temMedLine?.medicine_template_line_id ?? 0,
                    medicine_template_header_id: temMedLine?.medicine_template_header_id,
                    status: true,
                    medicine: temMedLine?.medicine as unknown as IMedicine,
                    generic_name: '',
                    row_code: temMedLine?.medicine_template_line_id?.toString() ?? uuidv4(),
                    row_code_type: 'AUTOMETIC',
                    dose: vDose,
                    drug_unit: {
                        drug_unit_id: vDrugUnit?.id,
                        drug_unit_description: vDrugUnit?.value ?? vMedType?.description ?? ''
                    },
                    frequency: {
                        frequency_code: vDrFrequency?.value,
                        frequency_description: vDrFrequency?.description ?? ''
                    },
                    routine: {
                        routine_list: routines,
                        routine_label: (routines && routines?.length > 0) ? routines?.map(item => item?.description).join(', ') : '',
                        routine_values: (routines && routines?.length > 0) ? routines?.map(item => item?.value).join(',') : '',
                    },
                    when_to_take: {
                        take_code: vWhenTake?.value,
                        take_description: vWhenTake?.description ?? ''
                    },
                    duration: {
                        duration_value: temMedLine?.dose_duration,
                        duration_unit_id: vDuration?.uom_id,
                        duration_display_name: vDuration?.uom_display_name
                    },
                    drug_route: {
                        drug_route_id: vDrugRoute?.drug_route_id,
                        drug_route_description: vDrugRoute?.drug_route_desc,
                    },
                    remarks: temMedLine?.remarks,
                }

                tempItemList?.push(vItem);

            }
        })
        setItemList(tempItemList);
        setSegmentProperties((prev) => ({ ...prev, isLoading: false }));

    }

    return (
        <Sheet
            sx={{
                overflowY: 'hidden',
                overflowX: 'scroll',
                height: '60vh'
            }}>
            {(segmentProperty?.isLoading === true) ? (
                <Stack sx={{
                    justifyContent: 'center'
                }}>
                    <CircularProgress
                        size='md'
                        sx={{
                            alignSelf: 'center'
                        }}
                    ></CircularProgress>
                </Stack>
            ) : (itemList && itemList?.length < 0) ? (
                <Stack sx={{
                    justifyContent: 'center'
                }}>
                    <FormLabelAT
                        sx={{
                            alignSelf: 'center'
                        }}
                    >Item Not Found.</FormLabelAT>
                </Stack>
            ) : (
                <Table
                    className="list_table"
                    stickyHeader
                    stripe={'odd'}
                    sx={{
                        borderCollapse: 'collapse',
                        '& th': {
                            backgroundColor: 'var(--Main-Header-Background)',
                            color: 'white',
                            minHeight: 0,
                            height: "0.4rem",
                            fontSize: '11px',
                            padding: '3px'
                        },
                    }}

                    borderAxis='both'>
                    <thead>
                        <tr >
                            <th scope="col" style={{ width: 50 }}>SL No.</th>
                            <th scope="col" style={{ width: 190 }}>Medicine Name</th>
                            <th scope="col" style={{ width: 100 }}>Dose</th>
                            <th scope="col" style={{ width: 150 }}>Frequency/Routine</th>
                            <th scope="col" style={{ width: 110 }}>When To Take</th>
                            <th scope="col" style={{ width: 80 }}>Duration</th>
                            <th scope="col" style={{ width: 80 }}>Drug Route</th>
                            <th scope="col" style={{ width: 140 }}>Remarks</th>
                        </tr>
                    </thead>

                    <tbody>
                        {itemList && itemList?.map((item: IMedicationList, index: number) => {

                            const drugUnit = item?.drug_unit;
                            const drugUnitName = drugUnit?.drug_unit_description && drugUnit?.drug_unit_description !== '' ? ' - ' + drugUnit?.drug_unit_description : '';

                            console.log('drugUnitName-', drugUnitName);


                            const duration = item?.duration;

                            const itemDose = item?.dose?.dose_description;

                            const vDurationValue = duration?.duration_value;
                            const vDurationDisplayName = duration?.duration_display_name;
                            const dutationUnit = vDurationDisplayName && vDurationDisplayName !== '' ? ` - ${vDurationDisplayName}` : '';


                            return (
                                <tr
                                    className='table-row'
                                    key={index}>
                                    <td scope="row" data-label="SL No.">{index + 1}</td>
                                    <td scope="row" data-label="Medicine Name">{item?.medicine?.medicine_name}</td>
                                    <td scope="row" data-label="Dose">{`${(itemDose && itemDose !== '') ? item?.dose?.dose_description + drugUnitName : ''}`}</td>
                                    <td scope="row" data-label="Frequency/Routine"
                                        style={{ padding: '0px' }}
                                    >

                                        <Box>
                                            <Stack><td style={{ height: "auto", padding: '0px 6px 0px 6px' }}>{item?.frequency?.frequency_description}</td></Stack>
                                            <Stack><td style={{ height: "auto", padding: '0px 6px 0px 6px' }}>{item?.routine?.routine_label}</td></Stack>
                                        </Box>

                                    </td>

                                    <td scope="row" data-label="When To Take">{item?.when_to_take?.take_description}</td>
                                    <td scope="row" data-label="Duration">{vDurationValue && vDurationValue !== '' ? (vDurationValue ?? '') + dutationUnit : ''}</td>
                                    <td scope="row" data-label="Drug Route">{item?.drug_route?.drug_route_description}</td>
                                    <td scope="row" data-label="Remarks">{item?.remarks}</td>
                                </tr>
                            );
                        })}
                    </tbody>

                </Table>
            )
            }

        </Sheet >
    )
}

export default React.memo(Hcs_medication_template_view_sgm);