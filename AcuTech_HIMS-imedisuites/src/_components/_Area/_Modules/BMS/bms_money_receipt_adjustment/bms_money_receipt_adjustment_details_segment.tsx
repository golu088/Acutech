import React from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import LayoutSet1 from '../../../../_Layouts/LayoutSet1';
import { Button, Grid, IconButton, Stack, Option, Table, Sheet } from '@mui/joy';
import { containerSpacing2CSS, CSSTableHeader1 } from '@acutech_appearance/customStyle';
import InputRF from '@acutech_lib/InputRF';
import SelectRF from '@acutech_lib/SelectRF';
import SearchIcon from '@mui/icons-material/Search';
import ClearAllIcon from '@mui/icons-material/ClearAll';
import DatePickerRF from '@acutech_lib/DatePickerRF';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import { iconSize_15px } from '@acutech_appearance/iconSize';
import { IMoneyReceiptAdjustmentFormTabDetails } from './Ibms_money_receipt_adjustment';
import EqualizerIcon from '@mui/icons-material/Equalizer';

type AdjustmentItem = {
    bill_no: string;
    adjust_bill_detail: string;
    admition_no: string;
    paid: number;
};

// Define the type for sorting configuration
type SortConfig = {
    key: keyof AdjustmentItem;
    direction: 'asc' | 'desc';
};
interface IProps {
    tab_money_receipt_adjustment_details: IMoneyReceiptAdjustmentFormTabDetails | undefined
}
const Bms_money_receipt_adjustment_details_segment = (props: IProps) => {
    const [stripe, setStripe] = React.useState("odd");
    const tab_money_receipt_adjustment_details = props?.tab_money_receipt_adjustment_details
    const columns = tab_money_receipt_adjustment_details?.columns
    const [sortConfig, setSortConfig] = React.useState<SortConfig>({ key: 'bill_no', direction: 'asc' });
    const adjustmentList: AdjustmentItem[] = [
        { bill_no: "IB/00090/24-25", adjust_bill_detail: "29/08/2024", admition_no: "009905/1", paid: 5000.00 },
        { bill_no: "IB/00090/24-25", adjust_bill_detail: "29/08/2024", admition_no: "009905/1", paid: 5000.00 },
        { bill_no: "IB/00090/24-25", adjust_bill_detail: "29/08/2024", admition_no: "009905/1", paid: 5000.00 },
        { bill_no: "IB/00090/24-25", adjust_bill_detail: "29/08/2024", admition_no: "009905/1", paid: 5000.00 },
        { bill_no: "IB/00090/24-25", adjust_bill_detail: "29/08/2024", admition_no: "009905/1", paid: 5000.00 },
        { bill_no: "IB/00090/24-25", adjust_bill_detail: "29/08/2024", admition_no: "009905/1", paid: 5000.00 },
        { bill_no: "IB/00090/24-25", adjust_bill_detail: "29/08/2024", admition_no: "009905/1", paid: 5000.00 },
        { bill_no: "IB/00090/24-25", adjust_bill_detail: "29/08/2024", admition_no: "009905/1", paid: 5000.00 },
        { bill_no: "IB/00090/24-25", adjust_bill_detail: "29/08/2024", admition_no: "009905/1", paid: 5000.00 },
        { bill_no: "IB/00090/24-25", adjust_bill_detail: "29/08/2024", admition_no: "009905/1", paid: 5000.00 },
        { bill_no: "IB/00090/24-25", adjust_bill_detail: "29/08/2024", admition_no: "009905/1", paid: 5000.00 }
    ]
    const formMethods = useForm({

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


    const sortedList = React.useMemo(() => {
        const sorted = [...adjustmentList];
        sorted.sort((a, b) => {
            if (a[sortConfig.key] < b[sortConfig.key]) return sortConfig.direction === 'asc' ? -1 : 1;
            if (a[sortConfig.key] > b[sortConfig.key]) return sortConfig.direction === 'asc' ? 1 : -1;
            return 0;
        });
        return sorted;
    }, [sortConfig, adjustmentList]);

    const handleSort = React.useCallback((key: keyof AdjustmentItem) => {
        setSortConfig(prevSortConfig => {
            if (prevSortConfig.key === key) {
                return {
                    key,
                    direction: prevSortConfig.direction === 'asc' ? 'desc' : 'asc'
                };
            }
            return { key, direction: 'asc' };
        });
    }, []);
    return (
        <FormProvider {...formMethods}>
            <LayoutSet1 title={tab_money_receipt_adjustment_details?.tab_display_name_1}
                subtitle=""
                widgetIcon={<EqualizerIcon sx={{ color: '#007475' }}></EqualizerIcon>}
            >
                <Grid container sx={containerSpacing2CSS}>
                    {columns?.txt_adjustment_details_search?.column_visibility && (
                        <Grid sm={12} md={12} xs={12}>
                            <InputRF name="txt_adjustment_details_search" label={columns?.txt_adjustment_details_search?.column_display_name_1}
                                endDecorator={
                                    <SelectRF name="ddl_status">
                                        <Option value={true}>Active</Option>
                                        <Option value={false}>Inactive</Option>
                                    </SelectRF>
                                }
                            >
                            </InputRF>
                        </Grid>
                    )}
                    {columns?.btn_adjustment_details_search?.column_visibility && (
                        <Grid sm={12} xs={12} md={12}>
                            <Stack sx={{ flexDirection: "row", justifyContent: "space-between", columnGap: 1 }}>
                                <Button variant="soft" color='warning' sx={{ flexGrow: 1 }} startDecorator={<SearchIcon></SearchIcon>}>
                                    {columns?.btn_adjustment_details_search?.column_display_name_1}</Button>
                                <IconButton variant='soft' color="danger" >
                                    <ClearAllIcon></ClearAllIcon>
                                </IconButton>
                            </Stack>
                        </Grid>
                    )}
                    <Grid xs={12}>
                        <Sheet sx={{
                            height: 280, overflow: 'auto',
                            maxWidth: 'calc(100dvw - 32px)',
                        }}
                        >
                            <Table stickyHeader
                                size="sm"
                                className="list_table"
                                stripe={stripe}
                                sx={CSSTableHeader1}
                                borderAxis="both">
                                <thead>
                                    <tr>
                                        {columns?.lbl_adjustment_bill_no?.column_visibility && (
                                            <th onClick={() => handleSort('bill_no')} style={{ cursor: 'pointer', width: 120 }}>
                                                {columns?.lbl_adjustment_bill_no?.column_display_name_1}{sortConfig.key === 'bill_no' ? (sortConfig.direction === 'asc' ? <ArrowUpwardIcon sx={iconSize_15px} /> : <ArrowDownwardIcon sx={iconSize_15px} />) : ''}
                                            </th>
                                        )}
                                        {columns?.lbl_adjust_bill_detail?.column_visibility && (
                                            <th onClick={() => handleSort('adjust_bill_detail')} style={{ cursor: 'pointer', width: 140 }}>
                                                {columns?.lbl_adjust_bill_detail?.column_display_name_1}{sortConfig.key === 'adjust_bill_detail' ? (sortConfig.direction === 'asc' ? <ArrowUpwardIcon sx={iconSize_15px} /> : <ArrowDownwardIcon sx={iconSize_15px} />) : ''}
                                            </th>
                                        )}
                                        {columns?.lbl_adjustment_bill_no?.column_visibility && (
                                            <th onClick={() => handleSort('admition_no')} style={{ cursor: 'pointer', width: 120 }}>
                                                {columns?.lbl_adjustment_bill_no?.column_display_name_1}{sortConfig.key === 'admition_no' ? (sortConfig.direction === 'asc' ? <ArrowUpwardIcon sx={iconSize_15px} /> : <ArrowDownwardIcon sx={iconSize_15px} />) : ''}
                                            </th>
                                        )}
                                        {columns?.lbl_adjustment_paid?.column_visibility && (
                                            <th onClick={() => handleSort('paid')} style={{ cursor: 'pointer', width: 80 }}>
                                                {columns?.lbl_adjustment_paid?.column_display_name_1}{sortConfig.key === 'paid' ? (sortConfig.direction === 'asc' ? <ArrowUpwardIcon sx={iconSize_15px} /> : <ArrowDownwardIcon sx={iconSize_15px} />) : ''}
                                            </th>
                                        )}
                                    </tr>
                                </thead>
                                <tbody>
                                    {sortedList.map((item, index) => (
                                        <tr key={index}>
                                            <td>{item.bill_no}</td>
                                            <td>{item.adjust_bill_detail}</td>
                                            <td>{item.admition_no}</td>
                                            <td>{item.paid}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </Table>
                        </Sheet>
                    </Grid>
                </Grid>

            </LayoutSet1>
        </FormProvider>
    )
}
export default React.memo(Bms_money_receipt_adjustment_details_segment);

Bms_money_receipt_adjustment_details_segment.displayName = 'Bms_money_receipt_adjustment_details_segment';
