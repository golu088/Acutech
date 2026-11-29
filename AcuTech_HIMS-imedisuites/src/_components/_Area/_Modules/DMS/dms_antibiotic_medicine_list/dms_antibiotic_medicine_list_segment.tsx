"use client";
import * as React from 'react';
import { CircularProgress, IconButton, Table, Tooltip, Typography } from '@mui/joy';
import EditIcon from '@mui/icons-material/Edit';
import { useRouter } from "next/navigation";
import { iconSize_15px } from '@acutech_appearance/iconSize';
import "@acutech_appearance/responsive_tabel.css";
import { IProps, Ilist } from './Idms_antibiotic_medicine_list_section';
import { useForm } from 'react-hook-form';
import LayoutSet1 from '../../../../_Layouts/LayoutSet1';
import { CSSEditIconBtn1, CSSTableHeader1 } from '@acutech_appearance/customStyle';
import ListIcon from '@mui/icons-material/List';
import ColumnAT1 from '@acutech_lib/ColumnAT1';
import ColumnTH1 from '@acutech_lib/ColumnTH1';


const DMS_antibiotic_medicine_list_segment = (
    {
        ref,
        ...props
    }: IProps & {
        ref?: React.RefObject<unknown>;
    }
) => {
    const tab_antibiotic_list = props?.tab_antibiotic_list;
    const columns = props?.tab_antibiotic_list?.columns;
    const router = useRouter();
    const isLoading = props.isLoading;
    const medicineList = props.medicineList;
    const formMethods = useForm({
        mode: "onBlur",
        defaultValues: { txt_search_key: '', status: null },
    });

    const {
        getValues,
        reset,
        handleSubmit,
        watch,
        setValue,
        control,
        register,

        formState: { isValid: fromIsValid },
    } = formMethods;
    // const {
    //     isLoading: isLoading,
    //     error: medicineListError,
    //     data: medicineList,
    //     isFetching: isFetching,
    // } = useQuery({
    //     queryKey: ["medicine_List"],
    //     queryFn: async () => {
    //         const vValues = getValues();
    //         return await GetAntibioticMedicineListEP(true, vValues.txt_search_key);
    //     },
    // });
    //console.log("medicineList", medicineList);

    const editClick = (data: Ilist) => {
        router.push(
            `/DMS/dms_antibiotics_form?anti_medicine_list_id=${data.anti_medicine_list_id}`
        );

    }
    return (
        <LayoutSet1
            title={tab_antibiotic_list?.tab_display_name_1}
            widgetIcon={<ListIcon sx={{ color: '#007475' }}></ListIcon>}
        >
            {isLoading ? (
                <center>
                    <CircularProgress
                        sx={{
                            "--CircularProgress-size": "20px",
                        }}
                        size="sm"
                        variant="plain"
                    />
                </center>
            ) : medicineList?.data && medicineList?.data.length > 0 ? (
                <Table
                    className="list_table"
                    size="sm"
                    aria-label="striped table"
                    stripe={"odd"}
                    borderAxis="xBetween"
                    sx={CSSTableHeader1}
                >
                    <thead>
                        <tr>
                            {columns?.lbl_sequenceno?.column_visibility && (
                                <ColumnTH1 sx={{ width: 70 }}>
                                    {columns?.lbl_sequenceno?.column_display_name_1}
                                </ColumnTH1>
                            )}

                            {columns?.lbl_anti_medicine_list_code?.column_visibility && (
                                <ColumnTH1 sx={{ width: 170 }}>
                                    {columns?.lbl_anti_medicine_list_code?.column_display_name_1}
                                </ColumnTH1>
                            )}

                            {columns?.lbl_anti_medicine_list_name?.column_visibility && (
                                <ColumnTH1 sx={{ width: 170 }}>
                                    {columns?.lbl_anti_medicine_list_name?.column_display_name_1}
                                </ColumnTH1>
                            )}

                            {columns?.lbl_status?.column_visibility && (
                                <ColumnTH1 sx={{ width: 100 }}>
                                    {columns?.lbl_status?.column_display_name_1}
                                </ColumnTH1>
                            )}
                            {columns?.lbl_edit?.column_visibility && (
                                <ColumnTH1 sx={{ width: 50 }}>
                                    {columns?.lbl_edit?.column_display_name_1}
                                </ColumnTH1>
                            )}
                        </tr>
                    </thead>

                    <tbody>
                        {medicineList?.data?.map((data: Ilist, index: number) => (
                            <tr key={data.anti_medicine_list_id}>
                                {columns?.lbl_sequenceno?.column_visibility && (
                                    <ColumnAT1 data-label="SL#">{index + 1}</ColumnAT1>)}

                                {columns?.lbl_anti_medicine_list_code?.column_visibility && (
                                    <ColumnAT1 data-label={columns?.lbl_anti_medicine_list_code?.column_display_name_1}>
                                        {data == undefined ? "" : data.anti_medicine_list_code}
                                    </ColumnAT1>
                                )}

                                {columns?.lbl_anti_medicine_list_name?.column_visibility && (
                                    <ColumnAT1 data-label={columns?.lbl_anti_medicine_list_name?.column_display_name_1}>
                                        {data == undefined ? "" : data.anti_medicine_list_name}
                                    </ColumnAT1>
                                )}

                                {columns?.lbl_status?.column_visibility && (
                                    <ColumnAT1 data-label={columns?.lbl_status?.column_display_name_1}>
                                        {data == undefined ? "" : data.status ? 'Active' : 'Inactive'}
                                    </ColumnAT1>
                                )}

                                {columns?.lbl_edit?.column_visibility && (
                                    <ColumnAT1 data-label={columns?.lbl_edit?.column_display_name_1}>
                                        <Tooltip title={"Edit"}>
                                            <IconButton
                                                sx={CSSEditIconBtn1}
                                                onClick={() => {
                                                    editClick(data);
                                                }}
                                                size="sm"
                                                variant="solid"
                                            >
                                                <EditIcon sx={{ ...iconSize_15px }} />
                                            </IconButton>
                                        </Tooltip>
                                    </ColumnAT1>
                                )}

                            </tr>
                        ))}

                    </tbody>

                </Table>
            ) : (
                <center>
                    <Typography sx={{
                        fontSize: '16px',
                        fontWeight: 'bold'
                    }}>{medicineList?.title}</Typography>
                </center>
            )}
        </LayoutSet1>
    )
}
export default React.memo(DMS_antibiotic_medicine_list_segment);
DMS_antibiotic_medicine_list_segment.displayName = "DMS_antibiotic_medicine_list_segment";


