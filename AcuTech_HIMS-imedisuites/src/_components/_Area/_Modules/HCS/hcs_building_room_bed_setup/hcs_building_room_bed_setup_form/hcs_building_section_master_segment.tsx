import * as React from "react";
import { Button, Grid, Option } from '@mui/joy'
import InputRF from '@acutech_lib/InputRF'
import SelectRF from '@acutech_lib/SelectRF'
import { FieldErrors, FormProvider, useForm } from 'react-hook-form'
import LayoutSet1 from '../../../../../_Layouts/LayoutSet1'
import { useBuildingSection } from './hcs_building_room_bed_setup_section_store'
import CloseIcon from '@mui/icons-material/Close';
import { IBuildingFormTabDetails } from './Ihcs_building_room_bed_setup_section'
import { GetFacilitiesEP } from "@acutech_WEP_GLOBAL/HCS/hcs_facilityWEB/hcs_facilitiesWEB";
import { useQuery } from "@tanstack/react-query";
import { v4 as uuidv4 } from "uuid";
import { toast } from "react-toastify";
import * as allVs from '@acutech_utils/validationSchema'
import { iconSize_15px } from "@acutech_appearance/iconSize";
import SaveAltIcon from '@mui/icons-material/SaveAlt';
import { Close } from "@mui/icons-material";
import SaveIcon from '@mui/icons-material/Save';
type AdditionalFieldType = 'SECTION_NAME' | 'SECTION_CODE' | 'SECTION_NUMBER' | 'FACILITY'
interface IProps {
    vFloor: string | undefined;
    vBuilding: string | undefined;
    setEditIndex?: React.Dispatch<React.SetStateAction<number | null>>
    floorIndex?: number;
    editIndex?: number | null;
    buildingIndex?: number;
    tab_section_master: IBuildingFormTabDetails | undefined
    setOpen: React.Dispatch<React.SetStateAction<boolean>>;
    addRow: (newRow: IBuildingSectionDefault) => void;
}
export interface IBuildingSectionDefault {
    building_reference_id: string,
    floor_reference_id: string,
    floor_section_reference_id: string,
    floor_section_id: number,
    building_id?: number,
    floor_id?: number,
    txt_building_name?: string | undefined
    txt_floor_name?: string | undefined
    txt_section_name?: string | undefined
    txt_section_number?: number | null | undefined
    ddl_section_facility_type?: string | undefined
}
const initValues: IBuildingSectionDefault = {
    building_reference_id: "",
    floor_reference_id: "",
    floor_section_reference_id: uuidv4(),
    floor_section_id: 0,
    building_id: 0,
    floor_id: 0,
    txt_building_name: "",
    txt_floor_name: "",
    txt_section_name: '',
    txt_section_number: null,
    ddl_section_facility_type: ''
}

const Hcs_building_section_master_segment = (props: IProps) => {
    const sectionStore = useBuildingSection();
    const sectionStoreList = React.useMemo(() => sectionStore.getSectionDetailsByIndex(Number(props?.buildingIndex), Number(props.floorIndex)),
        [sectionStore.getSectionDetailsByIndex]);

    const tab_section_master = props?.tab_section_master;
    const columns = props?.tab_section_master?.columns;
    console.log('sectionStoreList', columns);
    const formMethods = useForm({
        defaultValues: initValues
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


    const { data: facilityType } = useQuery({
        queryKey: ['facilityTypeKey'],
        queryFn: async () => {
            return await GetFacilitiesEP(true)
        },
    })
    console.log('facilityType', facilityType);

    const edit: IBuildingSectionDefault | undefined = sectionStoreList ? sectionStoreList[Number(props.editIndex)] : undefined
    React.useEffect(() => {
        console.log("props.editIndex", props.editIndex)
        if (props.editIndex !== null || props.editIndex !== undefined) {
            const resetData = {
                building_reference_id: edit?.building_reference_id,
                floor_reference_id: edit?.floor_reference_id,
                floor_section_reference_id: edit?.floor_section_reference_id,
                floor_section_id: edit?.floor_section_id,
                building_id: edit?.building_id,
                floor_id: edit?.floor_id,
                txt_section_name: edit?.txt_section_name,
                // txt_floor_section_code: edit?.txt_floor_section_code,
                txt_section_number: edit?.txt_section_number,
                ddl_section_facility_type: edit?.ddl_section_facility_type
            };
            reset(resetData);
        }
        if (props.editIndex === null) {
            reset({ ...initValues })
        }
    }, [props.editIndex])

    const handleOnSubmit = async () => {
        await handleSubmit(

            (param1: IBuildingSectionDefault) => {
                if (props.editIndex === null || props.editIndex === undefined) {
                    let vSection = param1;
                    console.log("PARAMDATA", vSection);

                    const newSection: IBuildingSectionDefault = {
                        building_reference_id: vSection?.building_reference_id,
                        floor_reference_id: vSection?.floor_reference_id,
                        floor_section_reference_id: uuidv4(),
                        floor_section_id: vSection?.floor_section_id,
                        building_id: vSection?.building_id,
                        floor_id: vSection?.floor_id,
                        txt_section_name: vSection?.txt_section_name,
                        // txt_floor_section_code: vSection?.txt_floor_section_code,
                        txt_section_number: vSection?.txt_section_number,
                        ddl_section_facility_type: vSection?.ddl_section_facility_type
                    };
                    props?.setOpen(false)
                    const vBuilding = sectionStore.getBuildingDetails()[Number(props?.buildingIndex)]
                    const fIndex = sectionStore.getFloorDetails().filter(x => x.building_reference_id === vBuilding?.building_reference_id)

                    const selectedFloorIndex = fIndex[Number(props?.floorIndex)]
                    newSection.building_reference_id = selectedFloorIndex.building_reference_id
                    newSection.building_id = Number(selectedFloorIndex.building_id)
                    newSection.floor_reference_id = selectedFloorIndex.floor_reference_id as string;
                    newSection.floor_id = Number(selectedFloorIndex.floor_id)
                    sectionStore.setSectionDetails(newSection)
                    reset()
                } else {
                    const vSection = getValues();
                    sectionStore.updateSectionDetails(vSection.floor_section_reference_id, vSection);
                    props?.setOpen(false)
                }
            },
            (param: FieldErrors<IBuildingSectionDefault>) => {
                const fieldError = Object.keys(param)[0] as unknown as IBuildingSectionDefault;
                const eProperty = fieldError as unknown as keyof FieldErrors<IBuildingSectionDefault>;
                toast.error(param[eProperty]?.message);
            }
        )();
    }



    const fieldValidations = React.useCallback((Flag: AdditionalFieldType) => {
        const defaultReturn = undefined;
        switch (Flag) {
            case "SECTION_NAME": {
                return columns?.txt_section_name?.column_visibility ? {
                    ...allVs[columns?.txt_section_name?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_section_name?.column_display_name_1,
                            columns?.txt_section_name?.column_not_null)

                } : defaultReturn;
            }
            // case 'SECTION_CODE': {
            //     return columns?.txt_section_code?.column_visibility ? {
            //         ...allVs[columns?.txt_section_code?.column_validation_schema_name as 'vsCheckLength']
            //             (columns?.txt_section_code?.column_display_name_1,
            //                 columns?.txt_section_code?.column_not_null)


            //     } : defaultReturn;
            // }
            case 'SECTION_NUMBER': {
                return columns?.txt_section_number?.column_visibility ? {
                    ...allVs[columns?.txt_section_number?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_section_number?.column_display_name_1,
                            columns?.txt_section_number?.column_not_null)


                } : defaultReturn;
            }
            case 'FACILITY': {
                return columns?.ddl_section_facility_type?.column_visibility ? {
                    ...allVs[columns?.ddl_section_facility_type?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.ddl_section_facility_type?.column_display_name_1,
                            columns?.ddl_section_facility_type?.column_not_null)

                } : defaultReturn;
            }

        }
    }, [columns])
    return (
        <FormProvider {...formMethods}>
            <LayoutSet1
                sx={{ margin: 0 }}
                title={tab_section_master?.tab_display_name_1}
                subtitle={`${props?.vBuilding} | ${props?.vFloor}`}
                toolbar={
                    <CloseIcon onClick={() => props?.setOpen(false)}></CloseIcon>

                }
            >

                <Grid container spacing={1}>
                    {columns?.txt_section_name?.column_visibility && (
                        <Grid md={6} sm={6} xs={12}>
                            <InputRF label='Section Name' autoFocus
                                name="txt_section_name"
                                rules={fieldValidations('SECTION_NAME')}
                                isRequired={columns?.txt_section_name?.column_not_null}
                                title='' ></InputRF>
                        </Grid>
                    )}
                    {/* <Grid md={6} sm={6} xs={12}>
                        <InputRF label='Section Code'
                            name="txt_floor_section_code"
                            rules={fieldValidations('SECTION_CODE')}
                            isRequired={columns?.txt_section_code?.column_not_null}
                            title='' ></InputRF>
                    </Grid> */}
                    {columns?.txt_section_number?.column_visibility && (
                        <Grid md={6} sm={6} xs={12}>
                            <InputRF label='Section Number'
                                name="txt_section_number"
                                title='' ></InputRF>
                        </Grid>
                    )}
                    {columns?.ddl_section_facility_type?.column_visibility && (
                        <Grid md={6} sm={6} xs={12}>
                            <SelectRF label='Facility Type'
                                name="ddl_section_facility_type"
                                rules={fieldValidations('FACILITY')}
                                isRequired={columns?.ddl_section_facility_type?.column_not_null}
                                title='' >
                                {facilityType?.data.map((item: { facility_id: number, facility_name: string }) => (
                                    <Option key={item.facility_name} value={item.facility_name}>{item.facility_name}</Option>
                                ))}
                            </SelectRF>
                        </Grid>
                    )}
                    <Grid sm={12} xs={12} sx={{ display: 'flex', justifyContent: 'center', alignItems: "center", mt: "10px" }} gap={1}>
                        <Button
                            onClick={() => props?.setOpen(false)}
                            size="sm" startDecorator={<Close sx={iconSize_15px} />} variant="soft" color="danger">Close</Button>
                        {columns?.btn_section_submit?.column_visibility && (
                            <Button onClick={handleOnSubmit}
                                startDecorator={<SaveIcon sx={iconSize_15px} />}>Submit</Button>
                        )}   </Grid>
                </Grid>
            </LayoutSet1>
        </FormProvider>
    )
}

export default React.memo(Hcs_building_section_master_segment);
Hcs_building_section_master_segment.displayName = "Hcs_building_section_master_segment"
