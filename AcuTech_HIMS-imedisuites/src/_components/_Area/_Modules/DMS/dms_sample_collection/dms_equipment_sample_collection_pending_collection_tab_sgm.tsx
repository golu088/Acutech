import * as React from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import Typography from '@mui/joy/Typography';
import { Avatar, Box, Button, Grid, IconButton, Link, Option, Sheet, Stack, Table } from '@mui/joy';
import { containerSpacing2CSS } from '@acutech_appearance/customStyle';
import ToggleButtonGroupRF from '@acutech_lib/ToggleButtonGroupRF';
import SelectRF from '@acutech_lib/SelectRF';
import InputRF from '@acutech_lib/InputRF';
import SearchIcon from '@mui/icons-material/Search';
import ClearAllIcon from '@mui/icons-material/ClearAll';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import { iconSize_15px } from '@acutech_appearance/iconSize';
import SaveIcon from '@mui/icons-material/Save';
interface IProps {
    handleOnOpen: (vOpen: boolean) => void
}
export interface ISampleCollectionTabDefault {
    tgl_ipd_opd?: string[]
    tgl_pending_all?: string | undefined
    img_supplier_image?: string | null
    supplier_id?: number | string | null
    txt_supplier_name?: string;
    txt_supplier_code?: string | undefined;
    txt_supplier_display_name?: string | undefined;
    txt_supplier_number?: string | undefined;
    ddl_supplier_type_id?: number | null | undefined;
    swt_status?: boolean | undefined;
    isNew?: boolean
}
const initValues: ISampleCollectionTabDefault = {
    tgl_ipd_opd: ["IPD", "OPD", "Casulaty"],
    tgl_pending_all: "pending",
    img_supplier_image: null,
    supplier_id: 0,
    txt_supplier_name: '',
    txt_supplier_code: '',
    txt_supplier_display_name: '',
    txt_supplier_number: '',
    ddl_supplier_type_id: 0,
    swt_status: true,
    isNew: false
}
type SortConfig = {
    key: keyof AdjustmentItem;
    direction: 'asc' | 'desc';
};
type AdjustmentItem = {
    sl_no: number;
    bill_no: string;
    bill_date: string;
    bill_type: string;
    bill_status: string;
    doctor_name: string
    doctor_code: string
    department_name: string
    equipment_name: string
    reg_no: string
    age_gender: string
};
const Dms_equipment_sample_collection_pending_collection_tab_sgm = (props: IProps) => {
    const [sortConfig, setSortConfig] = React.useState<SortConfig>({ key: 'bill_no', direction: 'asc' });
    const adjustmentList: AdjustmentItem[] = [
        { sl_no: 1, bill_no: "IB/00090/24-25", bill_date: "29/08/2024", bill_type: "IPD", bill_status: "pending", doctor_name: "Dr Anuj Tripathi", doctor_code: "00876342", department_name: "pathology", equipment_name: "MRI Scanner", reg_no: "	010630", age_gender: "24/M" },
        { sl_no: 2, bill_no: "IB/00090/24-25", bill_date: "29/08/2024", bill_type: "OPD", bill_status: "partial pending", doctor_name: "Dr Anuj Tripathi", doctor_code: "00876342", department_name: "pathology", equipment_name: "X-Ray Machine", reg_no: "	010630", age_gender: "24/M" },
        { sl_no: 3, bill_no: "IB/00090/24-25", bill_date: "29/08/2024", bill_type: "IPD", bill_status: "completed", doctor_name: "Dr Anuj Tripathi", doctor_code: "00876342", department_name: "pathology", equipment_name: "Ultrasound Machine", reg_no: "	010630", age_gender: "24/M" },
        { sl_no: 4, bill_no: "IB/00090/24-25", bill_date: "29/08/2024", bill_type: "OPD", bill_status: "partial pending", doctor_name: "Dr Anuj Tripathi", doctor_code: "00876342", department_name: "pathology", equipment_name: "Ventilator", reg_no: "	010630", age_gender: "24/M" },
        { sl_no: 5, bill_no: "IB/00090/24-25", bill_date: "29/08/2024", bill_type: "IPD", bill_status: "partial pending", doctor_name: "Dr Anuj Tripathi", doctor_code: "00876342", department_name: "pathology", equipment_name: "Infusion Pump", reg_no: "	010630", age_gender: "24/M" },
        { sl_no: 6, bill_no: "IB/00090/24-25", bill_date: "29/08/2024", bill_type: "IPD", bill_status: "completed", doctor_name: "Dr Anuj Tripathi", doctor_code: "00876342", department_name: "pathology", equipment_name: "CT Scanner", reg_no: "	010630", age_gender: "24/M" },
        { sl_no: 7, bill_no: "IB/00090/24-25", bill_date: "29/08/2024", bill_type: "OPD", bill_status: "partial pending", doctor_name: "Dr Anuj Tripathi", doctor_code: "00876342", department_name: "pathology", equipment_name: "Surgical Lights", reg_no: "	010630", age_gender: "24/M" },
        { sl_no: 8, bill_no: "IB/00090/24-25", bill_date: "29/08/2024", bill_type: "IPD", bill_status: "partial pending", doctor_name: "Dr Anuj Tripathi", doctor_code: "00876342", department_name: "pathology", equipment_name: "X-Ray Machine", reg_no: "	010630", age_gender: "24/M" },
        { sl_no: 9, bill_no: "IB/00090/24-25", bill_date: "29/08/2024", bill_type: "IPD", bill_status: "completed", doctor_name: "Dr Anuj Tripathi", doctor_code: "00876342", department_name: "pathology", equipment_name: "CT Scanner", reg_no: "	010630", age_gender: "24/M" },
        { sl_no: 10, bill_no: "IB/00090/24-25", bill_date: "29/08/2024", bill_type: "IPD", bill_status: "partial pending", doctor_name: "Dr Anuj Tripathi", doctor_code: "00876342", department_name: "pathology", equipment_name: "Surgical Lights", reg_no: "010630", age_gender: "24/M" },
        { sl_no: 11, bill_no: "IB/00090/24-25", bill_date: "29/08/2024", bill_type: "IPD", bill_status: "completed", doctor_name: "Dr Anuj Tripathi", doctor_code: "00876342", department_name: "pathology", equipment_name: "X-Ray Machine", reg_no: "010630", age_gender: "24/M" }
    ]
    const formMethods = useForm<ISampleCollectionTabDefault>({
        defaultValues: initValues,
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
    let tglIpdOpdWatch = watch("tgl_ipd_opd")
    console.log("tglIpdOpdWatch", tglIpdOpdWatch,);

    return (
        <FormProvider {...formMethods}>
            <Grid container sx={containerSpacing2CSS}>
                <Grid sm={2}>
                    <ToggleButtonGroupRF name={"tgl_ipd_opd"} variant={"soft"} color="primary"
                        label="Requistion List Type">
                        <Button size="sm" value="IPD">
                            IPD
                        </Button>
                        <Button size="sm" value="OPD" >
                            OPD
                        </Button>
                        <Button size="sm" value="Casulaty" >
                            Casualty
                        </Button>
                    </ToggleButtonGroupRF>
                </Grid>
                <Grid sm={1.3}>
                    <ToggleButtonGroupRF name={"tgl_pending_all"} variant={"soft"} color="primary"
                        label="">
                        <Button size="sm" value="pending">
                            Pending
                        </Button>
                        <Button size="sm" value="all" >
                            All
                        </Button>
                    </ToggleButtonGroupRF>
                </Grid>
                <Grid sm={2}>
                    <SelectRF name="ddl_department" multiple label="Department"></SelectRF>
                </Grid>
                <Grid sm={3} xs={3}>
                    <InputRF name="txt_search_key" label="Search Key"
                        endDecorator={
                            <SelectRF name="ddl_status">
                                <Option value={true}>Active</Option>
                                <Option value={false}>Inactive</Option>
                            </SelectRF>
                        }
                    >
                    </InputRF>
                </Grid>
                <Grid sm={2} xs={2} md={2}>
                    <Stack sx={{ flexDirection: "row", alignSelf: "flex-end", justifyContent: "space-between", columnGap: 1, marginTop: "15px" }}>
                        <Button size="sm" title="Search" variant="soft" color="warning"
                            sx={{ flexGrow: 1 }}
                            startDecorator={<SearchIcon />}>Search</Button>
                        <IconButton variant="soft" color="danger" title="Clear" size="sm">
                            <ClearAllIcon></ClearAllIcon>
                        </IconButton>
                        <Button startDecorator={<SaveIcon />}>Save</Button>
                    </Stack>
                </Grid>
                <Grid xs={12}>
                    <Sheet sx={{
                        height: 280, overflow: 'auto',
                        maxWidth: 'calc(100dvw - 32px)',
                    }}
                    >
                        <Table aria-label="basic table" borderAxis='both'
                            stickyHeader
                            hoverRow>
                            <thead>
                                <tr>
                                    <th onClick={() => handleSort('sl_no')} style={{ cursor: 'pointer', width: 30 }}>
                                        SL No{sortConfig.key === 'sl_no' ? (sortConfig.direction === 'asc' ? <ArrowUpwardIcon sx={iconSize_15px} /> : <ArrowDownwardIcon sx={iconSize_15px} />) : ''}
                                    </th>
                                    <th onClick={() => handleSort('bill_no')} style={{ cursor: 'pointer', width: 50 }}>
                                        Bill No{sortConfig.key === 'bill_no' ? (sortConfig.direction === 'asc' ? <ArrowUpwardIcon sx={iconSize_15px} /> : <ArrowDownwardIcon sx={iconSize_15px} />) : ''}
                                    </th>
                                    <th onClick={() => handleSort('bill_date')} style={{ cursor: 'pointer', width: 40 }}>
                                        Bill Date{sortConfig.key === 'bill_date' ? (sortConfig.direction === 'asc' ? <ArrowUpwardIcon sx={iconSize_15px} /> : <ArrowDownwardIcon sx={iconSize_15px} />) : ''}
                                    </th>
                                    <th onClick={() => handleSort('bill_type')} style={{ cursor: 'pointer', width: 40 }}>
                                        Bill Type{sortConfig.key === 'bill_type' ? (sortConfig.direction === 'asc' ? <ArrowUpwardIcon sx={iconSize_15px} /> : <ArrowDownwardIcon sx={iconSize_15px} />) : ''}
                                    </th>
                                    <th onClick={() => handleSort('bill_status')} style={{ cursor: 'pointer', width: 50 }}>
                                        Bill Status{sortConfig.key === 'bill_status' ? (sortConfig.direction === 'asc' ? <ArrowUpwardIcon sx={iconSize_15px} /> : <ArrowDownwardIcon sx={iconSize_15px} />) : ''}
                                    </th>
                                    <th onClick={() => handleSort('doctor_name')} style={{ cursor: 'pointer', width: 80 }}>
                                        Consultant Detail{sortConfig.key === 'doctor_name' ? (sortConfig.direction === 'asc' ? <ArrowUpwardIcon sx={iconSize_15px} /> : <ArrowDownwardIcon sx={iconSize_15px} />) : ''}
                                    </th>
                                    <th onClick={() => handleSort('doctor_name')} style={{ cursor: 'pointer', width: 80 }}>
                                        Equipment Detail{sortConfig.key === 'doctor_name' ? (sortConfig.direction === 'asc' ? <ArrowUpwardIcon sx={iconSize_15px} /> : <ArrowDownwardIcon sx={iconSize_15px} />) : ''}
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {sortedList.map((item, index) => (
                                    <tr key={index}>
                                        <td>{item.sl_no}</td>
                                        <td><Link onClick={() => props?.handleOnOpen(true)}>{item.bill_no}</Link></td>
                                        <td>{item.bill_date}</td>
                                        <td>{item.bill_type}</td>
                                        <td>{item.bill_status}</td>
                                        <td> <Box
                                            sx={{
                                                display: "inline-flex",
                                                justifyContent: "start",
                                                marginTop: "-4px",
                                                marginBottom: "2px",
                                            }}
                                            px={1}
                                        >
                                            <Avatar
                                                aria-label="Username"
                                                sx={{
                                                    background: "#556cd6 ",
                                                    width: 25,
                                                    height: 25,
                                                    // mt: "2px",
                                                    fontSize: "0.9rem",
                                                    color: "white",
                                                }}
                                            >
                                                {item.doctor_name
                                                    ? item.doctor_name?.charAt(0)
                                                    : ""}
                                            </Avatar>
                                            <Stack
                                                display="flex"
                                                pl={0.5}
                                                alignItems="flex-start"
                                                spacing={0.2}
                                            >
                                                <Typography
                                                    color="danger"
                                                    sx={{
                                                        fontSize: {
                                                            xs: "0.715rem",
                                                            sm: "0.715rem",
                                                        },
                                                        fontWeight: "bold",
                                                    }}
                                                    lineHeight={1.3}
                                                >
                                                    {item.doctor_name}
                                                </Typography>

                                                <Box lineHeight={0.5} sx={{ display: "flex", flexDirection: "row" }}>
                                                    <Typography
                                                        color="neutral"
                                                        lineHeight={0.5}
                                                        level="title-md"
                                                        sx={{
                                                            fontSize: {
                                                                xs: "0.685rem",
                                                                sm: "0.685rem",
                                                            },
                                                        }}
                                                    >
                                                        {item.doctor_code}
                                                    </Typography>
                                                    <Typography
                                                        color="neutral"
                                                        lineHeight={0.5}
                                                        level="title-md"
                                                        sx={{
                                                            marginLeft: "10px",
                                                            fontSize: {
                                                                xs: "0.685rem",
                                                                sm: "0.685rem",
                                                            },
                                                        }}
                                                    >
                                                        {item.department_name}
                                                    </Typography>
                                                </Box>
                                            </Stack>
                                        </Box></td>

                                        <td> <Box
                                            sx={{
                                                display: "inline-flex",
                                                justifyContent: "start",
                                                marginTop: "-4px",
                                                marginBottom: "2px",
                                            }}
                                            px={1}
                                        >
                                            <Avatar
                                                aria-label="Username"
                                                sx={{
                                                    background: "#556cd6 ",
                                                    width: 25,
                                                    height: 25,
                                                    // mt: "2px",
                                                    fontSize: "0.9rem",
                                                    color: "white",
                                                }}
                                            >
                                                {item.equipment_name
                                                    ? item.equipment_name?.charAt(0)
                                                    : ""}
                                            </Avatar>
                                            <Stack
                                                display="flex"
                                                pl={0.5}
                                                alignItems="flex-start"
                                                spacing={0.2}
                                            >
                                                <Typography
                                                    color="danger"
                                                    sx={{
                                                        fontSize: {
                                                            xs: "0.715rem",
                                                            sm: "0.715rem",
                                                        },
                                                        fontWeight: "bold",
                                                    }}
                                                    lineHeight={1.3}
                                                >
                                                    {item.equipment_name}
                                                </Typography>

                                                <Box lineHeight={0.5} sx={{ display: "flex", flexDirection: "row" }}>
                                                    <Typography
                                                        color="neutral"
                                                        lineHeight={0.5}
                                                        level="title-md"
                                                        sx={{
                                                            fontSize: {
                                                                xs: "0.685rem",
                                                                sm: "0.685rem",
                                                            },
                                                        }}
                                                    >
                                                        {item.reg_no}
                                                    </Typography>
                                                </Box>
                                            </Stack>
                                        </Box></td>
                                    </tr>
                                ))}
                            </tbody>
                        </Table>
                    </Sheet>
                </Grid>
            </Grid>

        </FormProvider >
    )
}
export default React.memo(Dms_equipment_sample_collection_pending_collection_tab_sgm);

Dms_equipment_sample_collection_pending_collection_tab_sgm.displayName = 'Dms_equipment_sample_collection_pending_collection_tab_sgm';
