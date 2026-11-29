"use client"
import * as React from 'react'
import { Box, Button, Grid, IconButton, Option } from '@mui/joy'
import SelectRF from '@acutech_lib/SelectRF'
import InputRF from '@acutech_lib/InputRF'
import { AgGridReact } from 'ag-grid-react'
import { ColDef } from 'ag-grid-community'
import SearchIcon from '@mui/icons-material/Search'
import { FormProvider, useForm } from 'react-hook-form'
import { useQuery } from '@tanstack/react-query'
import { GetDepartmentGroupsEP } from '@acutech_WEP_GLOBAL/SYM/sym_department_groupsWEB/sym_department_groupsWEB'
import { GetDepartmentsEP } from '@acutech_WEP_GLOBAL/SYM/sym_departmentsWEB/sym_departmentsWEB'
import { containerSpacing2CSS } from '@acutech_appearance/customStyle'
import { iconSize_16px } from '@acutech_appearance/iconSize'
import ClearAllIcon from '@mui/icons-material/ClearAll'
import LayoutSet2 from '../../../../_Layouts/LayoutSet2'
import { v4 as uuidv4 } from "uuid"
type IData = {
    id: number;
    name: string;
};
export interface IListData {
    reference_id?: string;
    item_id?: number;
    referral_to_location_id?: number | null;
    sl_no?: number;
    department_name?: string | undefined;
    item_name?: string | undefined;
    item_code?: string | undefined;
}
interface Idata {
    reference_id: string;
    sponsor_item_id: number;
    sponsor_item_code: string;
    sponsor_item_name: string;
    sponsor_id: number | null;
    sponsor_location_id: number;
    item_id: null;
    price_list_id: number;
    status: boolean;
    effective_date_from: Date | string | null;
    effective_date_to: Date | string | null;

}
interface IPrice {
    sl_no: number | null;
    department_name: number;
    item_code: string;
    item_name: string;

}
interface IReferralToItemsDefault {
    ddl_department_group: number | null,
    ddl_department: number | null,
    txt_search_key: string | undefined
}
const defaultValue: IReferralToItemsDefault = {
    ddl_department_group: null,
    ddl_department: null,
    txt_search_key: ''
}
interface IProps {
    referral_to_location_id: number | null
}

const Sym_referral_to_location_items_segment = React.forwardRef((props: IProps, ref) => {
    const gridRef = React.useRef<AgGridReact>(null);
    const [SponsorItemId, setSponsorItemId] = React.useState(0);
    const gridStyle = React.useMemo(
        () => ({ height: "50vh", width: "100%" }),
        []
    );

    const formMethods = useForm({
        defaultValues: defaultValue,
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

    const { data: DepartmentGroup } = useQuery({
        queryKey: ['DepartmentGroupKey'],
        queryFn: async () => {
            return await GetDepartmentGroupsEP(0, true, 5, 1)
        },
    });
    const departmentgroupWatch = watch("ddl_department_group");
    const departmentgroupID = departmentgroupWatch ? Number(departmentgroupWatch) : 0;

    const { data: Departments } = useQuery({
        queryKey: ['DepartmentsKey', departmentgroupID],
        queryFn: async () => {
            return await GetDepartmentsEP(departmentgroupID, 1, true, 5, 1);
        },
    });
    const departmentWatch = watch("ddl_department") as number[] | null;

    const departmentIds = React.useMemo(() => {
        return departmentWatch ? departmentWatch.join(",") : '';
    }, [departmentWatch]);
    console.log("departmentIds", departmentIds);

    const searchKeyWatch = watch("txt_search_key");

    const [rowData, setRowData] = React.useState<IListData[]>([]);

    const itemList = [
        { sl_no: 1, department_name: "Pathology", item_name: "24 HOUR URINE K+", item_code: "24 HOUR URINE K+" },
        { sl_no: 2, department_name: "Pathology", item_name: "24 HOUR URINE K+", item_code: "24 HOUR URINE K+" },
        { sl_no: 3, department_name: "Pathology", item_name: "24 HOUR URINE K+", item_code: "24 HOUR URINE K+" },
        { sl_no: 4, department_name: "Pathology", item_name: "24 HOUR URINE K+", item_code: "24 HOUR URINE K+" },
        { sl_no: 5, department_name: "Pathology", item_name: "24 HOUR URINE K+", item_code: "24 HOUR URINE K+" },
        { sl_no: 6, department_name: "Pathology", item_name: "24 HOUR URINE K+", item_code: "24 HOUR URINE K+" },
        { sl_no: 7, department_name: "Pathology", item_name: "24 HOUR URINE K+", item_code: "24 HOUR URINE K+" },
        { sl_no: 8, department_name: "Pathology", item_name: "24 HOUR URINE K+", item_code: "24 HOUR URINE K+" },
        { sl_no: 9, department_name: "Pathology", item_name: "24 HOUR URINE K+", item_code: "24 HOUR URINE K+" },
        { sl_no: 10, department_name: "Pathology", item_name: "24 HOUR URINE K+", item_code: "24 HOUR URINE K+" },
        { sl_no: 11, department_name: "Pathology", item_name: "24 HOUR URINE K+", item_code: "24 HOUR URINE K+" }
    ]
    React.useEffect(() => {
        if (itemList) {
            setRowData(itemList)
        }
    }, [])


    // const [ListData, setListData] = React.useState<Idata[]>([
    //     ]);
    const [colDefs, setColDefs] = React.useState<ColDef[]>([
        {
            headerName: `Sl No`,
            field: "sl_no",
            editable: false,
            width: 100,
            cellStyle: { marginLeft: 0, paddingBlock: "4px" },
            valueGetter: "node.rowIndex + 1",
            checkboxSelection: true,
        },
        {
            headerName: `Department Name`,
            field: "department_name",
            width: 200,
            cellStyle: { paddingLeft: 0, paddingRight: 0 },
            cellEditorParams: {
                children: []
            },
            cellRendererParams: {
                default_value: 'Department',
                labelSelector: "value",
                valueSelector: "Department",
            },
            editable: false,
        },
        {
            headerName: `Items Name`,
            field: "item_name",
            width: 300,
            cellStyle: { paddingLeft: 0, paddingRight: 0 },
            cellRendererParams: {
                default_value: "item_name",
            },
            editable: false,
        },
        {
            headerName: `Item Code `,
            field: "item_code",
            width: 300,
            cellStyle: { paddingLeft: 0, paddingRight: 0 },
            cellRendererParams: {
                default_value: "item_code",
            },
            editable: false,
        },
    ]);

    const handleOnSearch = () => {
    };
    const handleOnClearClick = () => {
        reset({ ...defaultValue })
    }


    const submit = async () => {
        // let isValidated = true;
        // let vData: IData[] = [];
        // let usedSequenceNumbers: number[] = [];

        // gridRef.current?.api.forEachNode((rowNode, index) => {
        //     if (rowNode?.data) {
        //         vData.push(rowNode?.data)
        //     }
        // })
        // return vData;
        let ListData: IListData[] = []
        ListData.splice(0, ListData.length);
        const selectedNodes = await gridRef?.current?.api?.getSelectedNodes();
        gridRef.current?.api.stopEditing();
        const selectedData = selectedNodes?.map(
            (node) =>
                ListData.push({
                    reference_id: uuidv4(),
                    item_id: 0,
                    referral_to_location_id: props?.referral_to_location_id,
                    sl_no: node.data.sl_no,
                    department_name: node.data.department_name,
                    item_name: node.data.item_name,
                    item_code: node.data.item_code,
                }),
            // setListData(ListData)
        );
        return ListData;

    }

    React.useImperativeHandle(
        ref,
        () => ({
            async getData() {
                return await submit()
            },
        }),
        [rowData, gridRef]
    )
    return (
        <FormProvider {...formMethods}>
            <LayoutSet2 title="Referral To Location Items" expanded={false}>
                <Grid container sx={containerSpacing2CSS}>
                    <Grid sm={3} md={3} xs={12}>
                        <SelectRF
                            label={"Department  Group"}
                            name="ddl_department_group"
                            variant="outlined">
                            {
                                DepartmentGroup?.data?.map((data: { department_group_id: number, department_group_name: string }) =>
                                    <Option key={data.department_group_id} value={data.department_group_id}>{data.department_group_name}</Option>
                                )
                            }
                        </SelectRF>
                    </Grid >
                    <Grid sm={3} md={3} xs={12}>
                        <SelectRF
                            label={"Department"}
                            name="ddl_department"
                            variant="outlined"
                            multiple>
                            {
                                Departments?.data?.map((data: { department_id: number, department_name: string }) =>
                                    <Option key={data.department_id} value={data.department_id}>{data.department_name}</Option>
                                )
                            }
                        </SelectRF>

                    </Grid>
                    <Grid sm={3} md={3} xs={12}>
                        <InputRF
                            label={"Search"}
                            name="txt_search_key"
                            variant="outlined"
                            autoComplete='off'
                        />
                    </Grid>

                    <Grid sm={3} md={2} xs={12}
                        sx={{
                            display: "flex",
                            alignSelf: "flex-end",
                            flexDirection: "row"
                        }} >
                        <Button
                            sx={{ padding: '5px 10px', height: "28px", marginRight: "5px" }}
                            size='sm'
                            variant='soft'
                            color='danger'
                            startDecorator={<SearchIcon sx={{ ...iconSize_16px }} />}
                            onClick={handleOnSearch}>
                            Search</Button>
                        <IconButton
                            sx={{ padding: "5px 10px", height: "28px" }}
                            variant="soft"
                            color="danger"
                            title="Clear"
                            onClick={handleOnClearClick}
                            size="sm"
                        >
                            <ClearAllIcon></ClearAllIcon>
                        </IconButton>
                    </Grid>
                    <Grid xs={12}>
                        <Box className="ag-theme-balham" sx={gridStyle}>
                            <AgGridReact
                                ref={gridRef}
                                rowData={rowData}
                                columnDefs={colDefs}
                                reactiveCustomComponents
                                rowSelection={"multiple"}
                                singleClickEdit
                            />
                        </Box>
                    </Grid>
                </Grid>
            </LayoutSet2>
        </FormProvider>
    )
})
export default React.memo(Sym_referral_to_location_items_segment)
Sym_referral_to_location_items_segment.displayName = "Sym_referral_to_location_items_segment"
