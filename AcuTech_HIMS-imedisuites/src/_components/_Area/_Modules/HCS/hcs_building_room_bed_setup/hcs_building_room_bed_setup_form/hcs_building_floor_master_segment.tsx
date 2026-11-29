
import * as React from "react";
import { Button, Grid, Option } from '@mui/joy';
import InputRF from '@acutech_lib/InputRF';
import SelectRF from '@acutech_lib/SelectRF';
import { FieldErrors, FormProvider, useForm } from 'react-hook-form';
import LayoutSet1 from '../../../../../_Layouts/LayoutSet1';
import { useBuildingSection } from './hcs_building_room_bed_setup_section_store';
import CloseIcon from '@mui/icons-material/Close';
import { IBuildingFormTabDetails } from './Ihcs_building_room_bed_setup_section';
import { v4 as uuidv4 } from "uuid";
import { GetFacilitiesEP } from "@acutech_WEP_GLOBAL/HCS/hcs_facilityWEB/hcs_facilitiesWEB";
import { useQuery } from "@tanstack/react-query";
import { toast } from "react-toastify";
import * as allVs from '@acutech_utils/validationSchema';
import StairsOutlinedIcon from '@mui/icons-material/StairsOutlined';
import { Close } from "@mui/icons-material";
import { iconSize_15px } from "@acutech_appearance/iconSize";
import SaveIcon from '@mui/icons-material/Save';
type AdditionalFieldType = 'FLOORCODE' | 'FLOORNAME' | 'FLOORNUMBER' | 'SEQNO' | 'FACILITY'
interface IProps {
    setEditIndex: React.Dispatch<React.SetStateAction<number | null>>
    buildingIndex?: number;
    editIndex: number | null;
    vBuildingNameCode: string | undefined
    tab_floor_master: IBuildingFormTabDetails | undefined
    setOpen: React.Dispatch<React.SetStateAction<boolean>>;
    addRow: (newRow: IBuildingFloorDefault) => void;
    rows?: IBuildingFloorDefault;
}
export interface IBuildingFloorDefault {
    building_reference_id: string;
    floor_reference_id: string,
    building_id?: number | null,
    floor_id?: number | null,
    txt_building_name?: string | undefined
    txt_floor_code?: string | undefined
    txt_floor_name?: string | undefined
    txt_floor_number?: string | number | null | undefined
    txt_sequence_no?: string | number | null | undefined
    ddl_facility_type?: string | number | null | undefined
}
const initValues: IBuildingFloorDefault = {
    building_reference_id: "",
    floor_reference_id: "",
    building_id: 0,
    floor_id: 0,
    txt_building_name: "",
    txt_floor_code: '',
    txt_floor_name: '',
    txt_floor_number: "",
    txt_sequence_no: "",
    ddl_facility_type: null
}

const Hcs_building_floor_master_segment = (
    {
        ref,
        ...props
    }: IProps & {
        ref?: React.RefObject<unknown>;
    }
) => {
    const formMethods = useForm({
        defaultValues: initValues
    });
    const {
        getValues, reset, handleSubmit, watch, setValue, control, register, setFocus, formState: { isValid: fromIsValid },
    } = formMethods;

    const floorStore = useBuildingSection();
    const floorStoreList = React.useMemo(() => floorStore.getFloorDetailsByIndex(Number(props.buildingIndex)),
        [floorStore.getFloorDetailsByIndex, props.buildingIndex]);
    const tab_floor_master = props?.tab_floor_master;
    const columns = props?.tab_floor_master?.columns;
    const edit: IBuildingFloorDefault | undefined = floorStoreList ? floorStoreList[Number(props.editIndex)] : undefined

    const { data: facilityType } = useQuery({
        queryKey: ['facilityTypeKey'],
        queryFn: async () => {
            return await GetFacilitiesEP(true)
        },
    })
    React.useEffect(() => {
        setFocus("txt_floor_code");
        console.log("props.editIndex", props.editIndex)
        if (props.editIndex !== null || props.editIndex !== undefined) {
            const resetData = {
                building_reference_id: edit?.building_reference_id,
                floor_reference_id: edit?.floor_reference_id,
                building_id: edit?.building_id,
                floor_id: edit?.floor_id,
                txt_floor_code: edit?.txt_floor_code ?? "",
                txt_floor_name: edit?.txt_floor_name ?? "",
                txt_floor_number: edit?.txt_floor_number ?? "",
                txt_sequence_no: edit?.txt_sequence_no ?? "",
                ddl_facility_type: edit?.ddl_facility_type
            };
            reset(resetData);
        }
        if (props.editIndex === null) {
            reset({ ...initValues })
        }
    }, [props.editIndex])

    const handleOnSubmit = async () => {
        console.log('props.editIndex', props.editIndex);
        await handleSubmit(
            (param1: IBuildingFloorDefault) => {
                if (props.editIndex === null || props.editIndex === undefined) {
                    let vFloor = param1;
                    const newFloor: {
                        building_reference_id: string;
                        floor_reference_id: string;
                        building_id: number | null;
                        floor_id: number | null;
                        txt_floor_code: string | undefined;
                        txt_floor_name: string | undefined;
                        txt_floor_number: number | null | undefined;
                        txt_sequence_no: number | null | undefined;
                        ddl_facility_type: number | null | undefined;
                    } = {
                        building_reference_id: vFloor?.building_reference_id,
                        floor_reference_id: uuidv4(),
                        building_id: Number(vFloor?.building_id),
                        floor_id: Number(vFloor?.floor_id),
                        txt_floor_code: vFloor?.txt_floor_code,
                        txt_floor_name: vFloor?.txt_floor_name,
                        txt_floor_number: Number(vFloor?.txt_floor_number),
                        txt_sequence_no: Number(vFloor?.txt_sequence_no),
                        ddl_facility_type: Number(vFloor?.ddl_facility_type)
                    };
                    props?.addRow(newFloor)
                    props?.setOpen(false)
                    newFloor.building_reference_id = floorStore.getBuildingDetails()[Number(props.buildingIndex)].building_reference_id as string;
                    newFloor.building_id = floorStore.getBuildingDetails()[Number(props.buildingIndex)].building_id ?? null
                    console.log("FLOORPARAMSDATA", newFloor);
                    floorStore.setFloorDetails(newFloor)
                    reset()
                } else {
                    const vFloor = getValues();
                    floorStore.updateFloorDetails(vFloor.floor_reference_id, vFloor);
                    props?.setOpen(false)
                    props?.setEditIndex(null)
                }
            },
            (param: FieldErrors<IBuildingFloorDefault>) => {
                const fieldError = Object.keys(param)[0] as unknown as IBuildingFloorDefault;
                const eProperty = fieldError as unknown as keyof FieldErrors<IBuildingFloorDefault>;
                toast.error(param[eProperty]?.message);
            }
        )();
    }

    const fieldValidations = React.useCallback((Flag: AdditionalFieldType) => {
        const defaultReturn = undefined;
        switch (Flag) {
            case "FLOORCODE": {
                return columns?.txt_floor_code?.column_visibility ? {
                    ...allVs[columns?.txt_floor_code?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_floor_code?.column_display_name_1,
                            columns?.txt_floor_code?.column_not_null)

                } : defaultReturn;
            }
            case 'FLOORNAME': {
                return columns?.txt_floor_name?.column_visibility ? {
                    ...allVs[columns?.txt_floor_name?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_floor_name?.column_display_name_1,
                            columns?.txt_floor_name?.column_not_null)


                } : defaultReturn;
            }
            case 'FLOORNUMBER': {
                return columns?.txt_floor_number?.column_visibility ? {
                    ...allVs[columns?.txt_floor_number?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_floor_number?.column_display_name_1,
                            columns?.txt_floor_number?.column_not_null)


                } : defaultReturn;
            }
            case 'SEQNO': {
                return columns?.txt_sequence_no?.column_visibility ? {
                    ...allVs[columns?.txt_sequence_no?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_sequence_no?.column_display_name_1,
                            columns?.txt_sequence_no?.column_not_null)

                } : defaultReturn;
            }
            case 'FACILITY': {
                return columns?.ddl_facility_type?.column_visibility ? {
                    ...allVs[columns?.ddl_facility_type?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.ddl_facility_type?.column_display_name_1,
                            columns?.ddl_facility_type?.column_not_null)


                } : defaultReturn
            }

        }
    }, [columns])

    return (
        <FormProvider {...formMethods}>
            <LayoutSet1
                widgetIcon={<StairsOutlinedIcon sx={{ color: '#007475' }}></StairsOutlinedIcon>}
                sx={{ margin: 0 }}
                title={tab_floor_master?.tab_display_name_1}
                subtitle={props?.vBuildingNameCode ? props?.vBuildingNameCode : ""}
                toolbar={
                    <CloseIcon onClick={() => props?.setOpen(false)}></CloseIcon>
                }
            >
                <Grid container spacing={1}>
                    {columns?.txt_floor_code?.column_visibility && (
                        <Grid sm={6} md={6} xs={12}>
                            <InputRF label={columns?.txt_floor_code?.column_display_name_1}
                                autoFocus
                                name="txt_floor_code"
                                rules={fieldValidations('FLOORCODE')}
                                isRequired={columns?.txt_floor_code?.column_not_null}
                                title=''
                            ></InputRF>
                        </Grid>
                    )}
                    {columns?.txt_floor_name?.column_visibility && (
                        <Grid md={6} sm={6} xs={12}>
                            <InputRF label={columns?.txt_floor_name?.column_display_name_1}
                                name="txt_floor_name"
                                rules={fieldValidations('FLOORNAME')}
                                isRequired={columns?.txt_floor_name?.column_not_null}
                                title='' ></InputRF>
                        </Grid>
                    )}
                    {columns?.txt_floor_number?.column_visibility && (
                        <Grid md={6} sm={6} xs={12}>
                            <InputRF label={columns?.txt_floor_number?.column_display_name_1}
                                name="txt_floor_number"
                                title='' ></InputRF>
                        </Grid>
                    )}
                    {columns?.txt_sequence_no?.column_visibility && (
                        <Grid md={6} sm={6} xs={12}>
                            <InputRF label={columns?.txt_sequence_no?.column_display_name_1}
                                name="txt_sequence_no"
                                title='' ></InputRF>
                        </Grid>
                    )}
                    {columns?.ddl_facility_type?.column_visibility && (
                        <Grid md={6} sm={6} xs={12}>
                            <SelectRF label={columns?.ddl_facility_type?.column_display_name_1}
                                name="ddl_facility_type"
                                title='' >
                                {facilityType?.data.map((item: { facility_id: number, facility_name: string }) => (
                                    <Option key={item.facility_name} value={item.facility_name}>{item.facility_name}</Option>
                                ))}
                            </SelectRF>
                        </Grid>
                    )}

                    <Grid sm={12} xs={12} sx={{ display: 'flex', justifyContent: 'center', alignItems: "center" }} gap={1}>
                        <Button
                            onClick={() => props?.setOpen(false)}
                            size="sm" startDecorator={<Close sx={iconSize_15px} />} variant="soft" color="danger">Close</Button>
                        {columns?.btn_floor_submit?.column_visibility && (
                            <Grid md={12} xs={12} sm={12} sx={{ display: 'flex', justifyContent: 'center' }}>
                                <Button onClick={handleOnSubmit}
                                    startDecorator={<SaveIcon sx={iconSize_15px} />}>submit</Button>
                            </Grid>
                        )} </Grid>
                </Grid>
            </LayoutSet1>
        </FormProvider>
    )
}
export default React.memo(Hcs_building_floor_master_segment);
Hcs_building_floor_master_segment.displayName = "Hcs_building_floor_master_segment"
