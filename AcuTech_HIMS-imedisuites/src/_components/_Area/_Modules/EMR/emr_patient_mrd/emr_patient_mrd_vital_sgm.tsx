
//@ts-nocheck
//@ts-ignore
/*
 * @Author: Pradum Kumar 
 * @Date: 2024-08-12 15:27:00 
 * @Last Modified by: Pradum Kumar
 * @Last Modified time: 2024-08-12 18:35:50
 */
import * as React from 'react';
import { IGraphProps, IMrdFilterDefaultValue } from './iemr_patient_mrd';
import LayoutSet2 from '../../../../_Layouts/LayoutSet2';

import { CellClickedEvent, ColDef, GetRowIdParams, ValueGetterParams } from 'ag-grid-community';
import { AgGridReact } from 'ag-grid-react';
import { accordion1CSS } from '@acutech_appearance/customStyle';
import { Box, ColorPaletteProp, Stack, Typography } from '@mui/joy';
import { GlobalDateTimeFormat, isParseDateFormatter } from '@acutech_utils/appConstants';
import { toast } from 'react-toastify';
import Emr_patient_mrd_vital_graph_popup_sgm from './graph/emr_patient_mrd_vital_graph_popup_sgm';
import { agGridThemeAT } from '@acutech_appearance/agGridThemes';

interface IProps {
    filterData?: IMrdFilterDefaultValue;
    vitalResultList?: any
}

const formatDate = (dateStr: string) => {
    return isParseDateFormatter(dateStr, GlobalDateTimeFormat() as string);
}

const Emr_patient_mrd_vital_sgm = (
    {
        ref,
        filterData,
        vitalResultList
    }: IProps & {
        ref?: React.RefObject<unknown>;
    }
) => {

    const gridRef = React.useRef(null);
    const [graphProps, setGraphProps] = React.useState<IGraphProps | undefined>();

    const [segmentProperties, setSegmentProperties] = React.useState({
        isVitalGraphPopupVisible: false
    });

    const [rowData, setRowData] = React.useState<[]>();
    const [columnDefs, setColumnDefs] = React.useState<ColDef[]>();

    const defaultColumn: ColDef[] = [
        {
            headerName: "Vital Name",
            field: "vital_name",
            pinned: true,
            minWidth: 130,
            maxWidth: 130,
            sortable: false,
            suppressMovable: true,
            cellStyle: () => ({
                display: 'flex',
            }),
            onCellClicked: (event: CellClickedEvent) => {
                const columnType = event?.data?.column_type?.column_type;
                const vitalSetupField_id = event?.data?.column_type?.vital_setup_field_id;

                if (columnType === "INT") {
                    setSegmentProperties({ ...segmentProperties, isVitalGraphPopupVisible: true });
                }
            },
            cellRenderer: (params: ValueGetterParams) => {
                const data = params?.data;
                const fieldName = params?.colDef?.field;
                const vitalName = data[fieldName];

                const columnType = data?.column_type?.column_type;

                const additionalDetails = data?.additional_details;

                const uom = additionalDetails?.uom_code;

                console.log('vRes-rowDt', vitalName, '-', data);

                const isInt = columnType === "INT";

                return (
                    <Typography
                        color={isInt === true ? 'primary' : undefined}
                        level="title-sm"
                        sx={{
                            fontWeight: '500',
                            alignSelf: 'center',
                            cursor: isInt === true ? 'pointer' : undefined,
                            '&:hover': {
                                cursor: 'pointer',
                                fontWeight: isInt === true ? 'bold' : undefined
                            }
                        }}
                    > {vitalName ?? ""}</Typography >

                )
            },
        },
    ]

    React.useEffect(() => {
        setColumnDefs([]);
    }, [vitalResultList])


    const getPostFixIds = React.useCallback(() => {

        const filterPostfixRefId = vitalResultList?.filter((x) => x?.post_fix_reference_id && x?.post_fix_reference_id > 0);

        return filterPostfixRefId?.map((item) => (item?.post_fix_reference_id));

    }, [vitalResultList])


    const getVitalColumnDetails = React.useCallback(() => {

        if (vitalResultList && vitalResultList?.length && vitalResultList?.length > 0) {

            const allDateList = Array.from(new Set(vitalResultList?.map(item => ({
                vital_date: formatDate(item?.vital_date),
                doctor_name: item.doctor_name,
            }))));

            return allDateList.filter((item, index, self) =>
                index === self.findIndex((t) => (t.vital_date === item.vital_date)) && (!getPostFixIds()?.includes(item?.vital_setup_field_id))
            );
        }

        return [];
    }, [vitalResultList, getPostFixIds])

    const fRowData = React.useCallback(() => {

        if (vitalResultList) {
            let result = {};

            const vVitalList = vitalResultList;

            if (vVitalList && vVitalList?.length && vVitalList?.length > 0) {

                try {
                    vVitalList?.forEach(item => {
                        const { display_name, vital_date, numeric_normal_low_value,
                            numeric_normal_high_value, result: itemResult } = item;

                        const isContain = getPostFixIds()?.includes(item?.vital_setup_field_id);

                        if (!isContain && item?.vital_field_code !== 'VDATE') {
                            if (!result[display_name]) {
                                result[display_name] = {};
                            }

                            const uomData = vVitalList?.find((x) => x?.vital_setup_field_id === item?.post_fix_reference_id);



                            const date = new Date(vital_date).toISOString();

                            result[display_name][formatDate(date)] = {
                                numeric_normal_low_value,
                                numeric_normal_high_value,
                                result: itemResult,
                                result_uom_code: uomData?.uom_code,
                                ref_uom: item?.ref_uom,
                                vital_setup_field_id: item?.vital_setup_field_id,
                                column_type: item?.column_type,
                                display_name_2: item?.display_name_2
                            };
                            result[display_name]['column_type'] = {
                                vital_setup_field_id: item?.vital_setup_field_id,
                                column_type: item?.column_type,
                            };
                            result[display_name]['additional_details'] = {
                                uom_code: uomData?.uom_code,
                            };

                        }
                    });

                    const rowDt = Object.entries(result)?.map((x) => {

                        const dtList = x[1];
                        return ({
                            vital_name: x[0],
                            field_type: '',
                            ...dtList as any
                        })
                    })
                    return rowDt ?? []

                } catch (e) {
                    toast.error(`Somthing went wrong.`);
                }

            }
        }

        return [];
    }, [vitalResultList, getPostFixIds])

    React.useEffect(() => {
        if (fRowData()) {
            setRowData(fRowData());
        } else {
            setRowData([]);
        }
    }, [fRowData, vitalResultList])

    React.useEffect(() => {

        if (getVitalColumnDetails) {

            const headerData: ColDef[] = [];

            getVitalColumnDetails().map(

                (item) => {

                    if (item?.vital_date && item?.vital_date !== '') {

                        headerData?.push({
                            headerName: `${item?.vital_date ?? ''}`,
                            field: `${item?.vital_date}`,
                            maxWidth: 140,
                            resizable: false,
                            editable: false,
                            sortable: false,

                            headerComponent: () => (
                                <Stack spacing={0} sx={{ alignItems: "center", py: 0.5 }}>
                                    <Typography level="title-sm" fontSize={12} sx={{ color: "white", }} noWrap>
                                        {item.vital_date}
                                    </Typography>

                                    <Typography
                                        level="body-xs"
                                        sx={{
                                            fontSize: 10,
                                            color: "white",
                                            textAlign: "center",
                                            lineHeight: 1.2,
                                        }}
                                    >
                                        {item.doctor_name ?? ""}
                                    </Typography>
                                </Stack>
                            ),

                            cellStyle: () => ({
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                            }),
                            cellRenderer: (params: ValueGetterParams) => {
                                const data = params?.data;
                                const fieldName = params?.colDef?.field;

                                const vRes = data[fieldName]

                                console.log('valueGetter-', vRes);
                                const displayName2 = vRes?.display_name_2;

                                const val = vRes?.result && vRes?.result !== '' ? vRes?.result : '';
                                const resultUom = vRes?.result_uom_code && vRes?.result_uom_code !== '' ? ` ${vRes?.result_uom_code}` : (displayName2 && displayName2 !== '' ? ` ${displayName2}` : '');

                                const minRef = vRes?.numeric_normal_low_value && vRes?.numeric_normal_low_value !== '' ? ` ${vRes?.numeric_normal_low_value}` : '';
                                const maxRef = vRes?.numeric_normal_high_value && vRes?.numeric_normal_high_value !== '' ? ` ${vRes?.numeric_normal_high_value}` : '';
                                const refUom = vRes?.ref_uom && vRes?.ref_uom !== '' ? ` ${vRes?.ref_uom}` : '';

                                let vColor: ColorPaletteProp | undefined = undefined;

                                try {
                                    const minRefVal = minRef && minRef !== '' ? Number(minRef) : 0;
                                    const maxRefVal = maxRef && maxRef !== '' ? Number(maxRef) : 0;
                                    const vResult = val && val !== '' && !isNaN(val) ? Number(val) : val;

                                    if (val && val !== '' && ((minRefVal > 0 && vResult < minRefVal) ||
                                        (maxRefVal && vResult > maxRefVal))) {
                                        vColor = "danger"
                                    }

                                } catch (error) {

                                }

                                return (

                                    <React.Fragment>
                                        <Stack>
                                            <Typography
                                                level="title-sm"
                                                color={vColor}
                                                sx={{
                                                    alignSelf: 'center',
                                                    fontWeight: '800',
                                                    fontSize: '12px'
                                                }}
                                            >{`${val} ${val && val !== '' ? (resultUom ?? '') : ''}`}</Typography>

                                            {((val && val !== '') && ((minRef && minRef !== '') || (maxRef && maxRef !== ''))) && (
                                                <Typography
                                                    sx={{
                                                        alignSelf: 'center',
                                                        fontWeight: '400'
                                                    }}
                                                    level="body-xs">{`${minRef} - ${maxRef} ${refUom}`}</Typography>
                                            )}

                                        </Stack>
                                    </React.Fragment>

                                )

                                // return `${val}${uom}`;
                            },
                        });

                    }
                }
            );

            const data = [...defaultColumn, ...headerData];

            setColumnDefs((prev) => data);
        }

    }, [getVitalColumnDetails]);

    const setAutoHeight = React.useCallback(() => {
        gridRef.current?.api.setGridOption('domLayout', 'autoHeight');
        (document.querySelector<HTMLElement>("#vitalGrid")! as any).style.height = "";
    }, [gridRef]);

    const getRowHeight = () => 40;

    const getRowId = React.useCallback((params: GetRowIdParams) => {
        return `${params.data.vital_name}`;
    }, []);

    const onHandleModalClose = () => {
        setGraphProps(undefined);
        setSegmentProperties({ ...segmentProperties, isVitalGraphPopupVisible: false });
    }

    console.log('vitalResultList-', vitalResultList);


    return (
        <React.Fragment>

            <LayoutSet2
                title={"Vital"}
                sx={accordion1CSS}
                expanded={true}>
                {(vitalResultList && vitalResultList?.length > 0) && (
                    <Box
                        className="ag-theme-balham ag-theme-balham-border-1"
                        id="vitalGrid"
                        sx={{
                            width: '100%',
                            '& .ag-root-wrapper': {
                                border: 'none'
                            },
                            '& .ag-header-cell-text': {
                                textAlign: 'center'
                            }
                        }}>
                        <AgGridReact
                            onGridReady={setAutoHeight}
                            getRowHeight={getRowHeight}
                            rowData={rowData ?? []}
                            columnDefs={columnDefs}
                            ref={gridRef}
                            suppressRowClickSelection={true}
                            getRowId={getRowId}
                            singleClickEdit
                            defaultColDef={
                                {
                                    wrapHeaderText: true,
                                    autoHeaderHeight: true,
                                }
                            }
                            gridOptions={{
                                theme: agGridThemeAT,
                                rowSelection: "single",
                            }}
                        ></AgGridReact>
                    </Box>
                )}

            </LayoutSet2>

            {
                segmentProperties.isVitalGraphPopupVisible && (
                    <Emr_patient_mrd_vital_graph_popup_sgm
                        onHandleModalClose={onHandleModalClose}
                        data={graphProps}
                    ></Emr_patient_mrd_vital_graph_popup_sgm>
                )
            }

        </React.Fragment >
    )
}

export default React.memo(Emr_patient_mrd_vital_sgm);
Emr_patient_mrd_vital_sgm.displayName = "Emr_patient_mrd_vital_sgm";

