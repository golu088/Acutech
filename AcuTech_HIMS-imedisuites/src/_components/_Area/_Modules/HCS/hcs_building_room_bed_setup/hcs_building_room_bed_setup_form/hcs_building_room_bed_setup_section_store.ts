
import { hookstate, ImmutableArray, ImmutableObject, useHookstate } from '@hookstate/core';
import { devtools } from '@hookstate/devtools';
import { IBuildingBedDefault } from './hcs_building_bed_master_segment';
import { IBuildingFloorDefault } from './hcs_building_floor_master_segment';
import { IBuildingPopupDefault } from './hcs_building_master_segment';
import { v4 as uuidv4 } from "uuid"
import { IBuildingSectionDefault } from './hcs_building_section_master_segment';
import { IBuildingRoomDefault, IImg } from './hcs_building_room_master_segment';

interface IBuildingStore {
    building_reference_id: string;
    floor_list?: [{
        floor_sections_list: IBuildingSectionDefault[];
    }];
};
const storeDefault = {
    buildingDetails: [] as IBuildingPopupDefault[],
    floorDetails: [] as IBuildingFloorDefault[],
    sectionDetails: [] as IBuildingSectionDefault[],
    roomDetails: [] as IBuildingRoomDefault[],
    bedDetails: [] as IBuildingBedDefault[],
}
const intitialstate = hookstate(storeDefault, devtools({ key: 'settings' }));

export const useBuildingSection = () => {
    const state = useHookstate(intitialstate)
    return {
        clearStoreAll: async () => {
            state.set({
                buildingDetails: [],
                floorDetails: [],
                sectionDetails: [],
                roomDetails: [],
                bedDetails: [],
            });


        },
        getBuildingDetails: () => state.buildingDetails.value,


        setBulkBuildingFloorSectionDetails: (pBuilding: IBuildingStore[]) => {
            const cBuildingList: IBuildingPopupDefault[] = [];
            const cFloorList: IBuildingFloorDefault[] = [];
            const cFloorSectionList: IBuildingSectionDefault[] = [];

            if (pBuilding) {
                for (const pList of pBuilding) {
                    const building_reference_id = uuidv4();

                    for (const fList of pList?.floor_list ?? []) {
                        const floor_reference_id = uuidv4();
                        const vFloorList: {
                            building_reference_id: string;
                            floor_reference_id: string;
                            floor_sections_list?: IBuildingSectionDefault[];
                        } = { ...fList, building_reference_id, floor_reference_id }
                        console.log("vFloorSectionListstore", vFloorList);
                        for (const fsList of vFloorList?.floor_sections_list ?? []) {

                            const vFloorSectionList = { ...fsList, building_reference_id, floor_reference_id, floor_section_reference_id: uuidv4() }
                            cFloorSectionList.push(vFloorSectionList);
                        }

                        delete vFloorList?.floor_sections_list;
                        cFloorList.push({ ...vFloorList });
                    }

                    delete pList?.floor_list;
                    cBuildingList.push({ ...pList, building_reference_id })
                }
                state.buildingDetails?.set(cBuildingList);
                state.floorDetails?.set(cFloorList);
                state.sectionDetails?.set(cFloorSectionList)
            }

        },

        setBuildingDetails: (pBuildingDetails: IBuildingPopupDefault) => {
            if (pBuildingDetails) {
                state.buildingDetails?.set((p) => {
                    if (p === undefined || p === null) {
                        p = [];
                    }

                    p.push(pBuildingDetails)
                    return p;
                })
            }
        },

        updateBuildingDetails: (building_reference_id: string, pBuilding: IBuildingPopupDefault) => {
            state.buildingDetails?.set((p) => {
                const vIndex = p.findIndex(x => x.building_reference_id === building_reference_id
                    && x.building_id === pBuilding.building_id
                );

                if (vIndex !== -1) {
                    p[vIndex] = {
                        ...p[vIndex],
                        ...pBuilding,
                    };
                }

                return p;
            });
        },
        getFloorDetails: () => state.floorDetails.value,
        getFloorDetailsByIndex: (index: number) => {
            const building_reference_id = state.buildingDetails?.value[index]?.building_reference_id
            const vFloorList = state.floorDetails?.value.filter(x => x.building_reference_id === building_reference_id)
            const vFloorData = vFloorList?.map((vFloor) => ({
                building_reference_id: vFloor?.building_reference_id,
                floor_reference_id: vFloor?.floor_reference_id,
                building_id: vFloor?.building_id,
                floor_id: vFloor?.floor_id,
                txt_building_name: vFloor?.txt_building_name,
                txt_floor_code: vFloor?.txt_floor_code,
                txt_floor_name: vFloor?.txt_floor_name,
                txt_floor_number: vFloor?.txt_floor_number,
                txt_sequence_no: vFloor?.txt_sequence_no,
                ddl_facility_type: vFloor?.ddl_facility_type
            }));
            return vFloorData
        },

        setFloorDetails: (pFloorDetails: IBuildingFloorDefault) => {
            if (pFloorDetails) {
                state.floorDetails?.set((p) => {
                    if (p === undefined || p === null) {
                        p = [];
                    }
                    p.push(pFloorDetails)
                    return p;
                })
            }

        },
        updateFloorDetails: (floor_reference_id: string, pFloor: IBuildingFloorDefault) => {
            state.floorDetails?.set((p) => {
                const vIndex = p.findIndex(x => x.floor_reference_id === floor_reference_id
                    && x.floor_id === pFloor.floor_id
                )

                if (vIndex !== -1) {
                    p[vIndex] = {
                        ...p[vIndex],
                        ...pFloor,
                    };
                }
                return p;
            })
        },
        getSectionDetails: () => state.sectionDetails.value,
        getSectionDetailsByIndex: (buildingIndex: number, floorIndex: number) => {
            debugger
            const vBuilding = state.buildingDetails.value[buildingIndex]
            const fIndex = state.floorDetails.value.filter(x => x.building_reference_id === vBuilding?.building_reference_id)
            const selectedFloorIndex = fIndex[floorIndex]

            const vSectionList = state.sectionDetails?.value.filter(x => x.floor_reference_id === selectedFloorIndex?.floor_reference_id)
            const vSectionData = vSectionList?.map((vSection) => ({
                building_reference_id: vSection?.building_reference_id,
                floor_reference_id: vSection?.floor_reference_id,
                floor_section_reference_id: vSection?.floor_section_reference_id,
                floor_section_id: vSection?.floor_section_id,
                building_id: vSection?.building_id,
                floor_id: vSection?.floor_id,
                txt_building_name: vSection?.txt_building_name,
                txt_floor_name: vSection?.txt_floor_name,
                txt_section_name: vSection?.txt_section_name,
                txt_section_number: vSection?.txt_section_number,
                ddl_section_facility_type: vSection?.ddl_section_facility_type
            }));
            return vSectionData
        },

        setSectionDetails: (pSectionDetails: IBuildingSectionDefault) => {
            if (pSectionDetails) {
                state.sectionDetails?.set((p) => {
                    if (p === undefined || p === null) {
                        p = [];
                    }
                    p.push(pSectionDetails)
                    return p;
                })
            }
        },

        updateSectionDetails: (floor_section_reference_id: string, pSection: IBuildingSectionDefault) => {
            state.sectionDetails?.set((p) => {
                const vIndex = p.findIndex(x => x.floor_section_reference_id === floor_section_reference_id)
                p[vIndex] = pSection;
                return p;
            })
        },

        getRoomDetails: () => state.roomDetails.value,
        getRoomDetailsByIndex: (buildingIndex: number, floorIndex: number, sectionIndex: number) => {
            const vBuilding = state.buildingDetails.value[buildingIndex]
            const fIndex = state.floorDetails.value.filter(x => x.building_reference_id === vBuilding?.building_reference_id)
            const selectedFloorIndex = fIndex[floorIndex]
            const sData = state.sectionDetails.value.filter(x => x.floor_reference_id === selectedFloorIndex?.floor_reference_id)
            const selectedSectionIndex = sData[sectionIndex]
            console.log("selectedSectionIndex", selectedSectionIndex);

            const vRoomList = state.roomDetails?.value?.filter
                (x => x?.floor_section_reference_id === selectedSectionIndex?.floor_section_reference_id)
            if (vRoomList && vRoomList.length < 1) {
                return null
            }
            // const vRoomList = state.floorDetails?.value;
            console.log("PUSHPANJALI", vRoomList);

            const vRoomData = vRoomList?.map((vRoom: ImmutableObject<IBuildingRoomDefault>) => ({
                building_reference_id: vRoom?.building_reference_id,
                floor_reference_id: vRoom?.floor_reference_id,
                floor_section_reference_id: vRoom?.floor_section_reference_id,
                room_reference_id: vRoom?.room_reference_id,
                floor_section_id: vRoom?.floor_section_id,
                building_id: vRoom?.building_id,
                floor_id: vRoom?.floor_id,
                room_id: vRoom?.room_id,
                floor_name: vRoom?.floor_name,
                section_name: vRoom?.section_name,
                ddl_category: vRoom?.ddl_category,
                txt_category: vRoom?.txt_category,
                txt_facility: vRoom?.txt_facility,
                ddl_room_facility: vRoom?.ddl_room_facility,
                ddl_room_facility_id: vRoom?.ddl_room_facility_id,
                txt_room_building_name: vRoom?.txt_room_building_name,
                txt_room_code: vRoom?.txt_room_code,
                txt_room_name: vRoom?.txt_room_name,
                txt_room_display_name: vRoom?.txt_room_display_name,
                txt_room_number: vRoom?.txt_room_number,
                txt_no_of_bed: vRoom?.txt_no_of_bed,
                txt_department_id: vRoom?.txt_department_id,
                txt_department_name: vRoom?.txt_department_name,
                txt_description: vRoom?.txt_description,
                swt_status: Boolean(vRoom?.swt_status),
                emergency_exit_instruction: vRoom?.emergency_exit_instruction,
                upload_documents: vRoom?.upload_documents
            }));
            return vRoomData
        },
        setRoomDetails: (pRoomDetails: IBuildingRoomDefault) => {
            if (pRoomDetails) {
                state.roomDetails?.set((p) => {
                    if (p === undefined || p === null) {
                        p = [];
                    }
                    p.push(pRoomDetails)
                    return p;
                })
            }
        },
        setBulkRoomDetails: (buildingIndex: number, floorIndex: number, sectionIndex: number, pRoom: {
            txt_department_id?: string | number | null;
            floor_section_reference_id: string;
            floor_reference_id: string;
            building_reference_id: string;
            room_reference_id: string,
            room_id: number
            floor_id: number
            floor_section_id: number
            building_id: number,
            ddl_category?: number | null | undefined
            txt_category?: string | undefined
            txt_facility?: string | undefined
            ddl_room_facility: number | null;
            facility_id?: number | null | undefined
            floor_name?: string | undefined
            section_name?: string | undefined
            ddl_room_building_name?: string | undefined
            txt_room_code?: string | undefined
            txt_room_name?: string | undefined
            txt_room_display_name?: string | undefined
            txt_room_number?: number | null | undefined
            txt_no_of_bed?: number | null | undefined
            txt_department_name?: string | number | null
            txt_description?: string | undefined
            swt_status?: boolean
            emergency_exit_instruction?: string
            upload_documents?: ImmutableArray<IImg>
        }[]) => {
            const vBuilding = state.buildingDetails.value[buildingIndex]
            const fIndex = state.floorDetails.value.filter(x => x.building_reference_id === vBuilding?.building_reference_id)
            const selectedFloorIndex = fIndex[floorIndex]
            const sData = state.sectionDetails.value.filter(x => x.floor_reference_id === selectedFloorIndex?.floor_reference_id)
            const selectedSectionIndex = sData[sectionIndex]
            console.log("setBulkRoomDetails", selectedSectionIndex);
            const building_reference_id = selectedSectionIndex?.building_reference_id
            const floor_reference_id = selectedSectionIndex?.floor_reference_id
            const floor_section_reference_id = selectedSectionIndex?.floor_section_reference_id
            const cRoomList = []

            for (const rList of pRoom) {
                const txt_room_building_name = rList?.ddl_room_building_name
                const ddl_room_facility_id = rList?.facility_id
                const vSectionList = {
                    ...rList,
                    txt_room_building_name: txt_room_building_name,
                    ddl_room_facility_id: ddl_room_facility_id,
                    building_reference_id, floor_reference_id,
                    floor_section_reference_id,
                    room_reference_id: uuidv4()

                }
                cRoomList.push({ ...vSectionList });
            }
            state.roomDetails?.set(cRoomList)
        },

        updateRoomDetails: (room_reference_id: string, pRoom: IBuildingRoomDefault) => {
            state.roomDetails?.set((p) => {
                const vIndex = p.findIndex(x => x.room_reference_id === room_reference_id || x.room_id === pRoom.room_id)
                p[vIndex] = pRoom;
                return p;
            })
        },


        getBedDetails: () => state.bedDetails.value,
        getBedDetailsByIndex: (buildingIndex: number, floorIndex: number, sectionIndex: number, roomIndex: number) => {
            const vBuilding = state.buildingDetails.value[buildingIndex]
            const fIndex = state.floorDetails.value.filter(x => x.building_reference_id === vBuilding?.building_reference_id)
            const selectedFloorIndex = fIndex[floorIndex]
            const sData = state.sectionDetails.value.filter(x => x.floor_reference_id === selectedFloorIndex?.floor_reference_id)
            const selectedSectionIndex = sData[sectionIndex]

            const rData = state.roomDetails.value.filter(x => x.floor_section_reference_id === selectedSectionIndex?.floor_section_reference_id)
            const selectedRoomIndex = rData[roomIndex]
            console.log("selectedRoomIndex", selectedRoomIndex);


            const roomdata = state.roomDetails?.value ? state.roomDetails?.value[roomIndex] : null
            const room_reference_id = roomdata?.room_reference_id
            const room_id = roomdata?.room_id
            const vBedList = state.bedDetails?.value?.filter(x => x.room_reference_id === room_reference_id)
            if (vBedList && vBedList.length < 1) {
                return null
            }
            const vBedData = vBedList?.map((vBed) => ({
                building_reference_id: vBed?.building_reference_id,
                floor_reference_id: vBed?.floor_reference_id,
                floor_section_reference_id: vBed?.floor_section_reference_id,
                room_reference_id: vBed?.room_reference_id,
                floor_section_id: vBed?.floor_section_id,
                building_id: vBed?.building_id,
                floor_id: vBed?.floor_id,
                room_id: vBed?.room_id,
                bed_reference_id: vBed?.bed_reference_id,
                bed_id: vBed?.bed_id,
                txt_status: vBed?.txt_status,
                building_name: vBed?.building_name,
                floor_name: vBed?.floor_name,
                section_name: vBed?.section_name,
                room_name: vBed?.room_name,
                txt_bed_code: vBed?.txt_bed_code,
                txt_bed_name: vBed?.txt_bed_name,
                txt_display_name: vBed?.txt_display_name,
                txt_bed_no: vBed?.txt_bed_no,
                ddl_bed_available_for: vBed?.ddl_bed_available_for,
                ddl_status_id: vBed?.ddl_status_id,
                atc_default_admission_charge_id: vBed?.atc_default_admission_charge_id,
                atc_default_bed_charge_id: vBed?.atc_default_bed_charge_id,
                atc_default_consultation_charge_id: vBed?.atc_default_consultation_charge_id,
                atc_default_nursing_charge_id: vBed?.atc_default_nursing_charge_id,
                // txt_default_admission_charge: vBed?.txt_default_admission_charge,
                // txt_default_bed_charge: vBed?.txt_default_bed_charge,
                // txt_default_consultation_charge: vBed?.txt_default_consultation_charge,
                // txt_default_nursing_charge: vBed?.txt_default_nursing_charge,
                txt_location_row: vBed?.txt_location_row,
                txt_location_column: vBed?.txt_location_column,
                swt_has_attach_crib_bed: vBed?.swt_has_attach_crib_bed,
                txt_bed_description: vBed?.txt_bed_description,
                emergency_exit_instruction: vBed?.emergency_exit_instruction,
                upload_documents: vBed?.upload_documents
                // img_bed_photo_image: "",
                // img_bed_emergency_exit_plan_image: ""
            }));
            return vBedData
        },
        setBedDetails: (pBedDetails: IBuildingBedDefault) => {
            if (pBedDetails) {
                state.bedDetails?.set((p) => {
                    if (p === undefined || p === null) {
                        p = [];
                    }
                    p.push(pBedDetails)
                    return p;
                })
            }
        },
        setBulkBedDetails: (buildingIndex: number, floorIndex: number, sectionIndex: number, roomIndex: number, pBed: IBuildingBedDefault[]) => {
            const vBuilding = state.buildingDetails.value[buildingIndex]
            const fIndex = state.floorDetails.value.filter(x => x.building_reference_id === vBuilding?.building_reference_id)
            const selectedFloorIndex = fIndex[floorIndex]
            const sData = state.sectionDetails.value.filter(x => x.floor_reference_id === selectedFloorIndex?.floor_reference_id)
            const selectedSectionIndex = sData[sectionIndex]

            const rData = state.roomDetails.value.filter(x => x.floor_section_reference_id === selectedSectionIndex?.floor_section_reference_id)
            const selectedRoomIndex = rData[roomIndex]
            console.log("selectedRoomIndex", selectedRoomIndex);


            // const cBulkBedList = pBed?.map((mItem: IBuildingBedDefault) => ({
            //     ...mItem,
            //  building_reference_id: building_reference_id,
            //     floor_reference_id: floor_reference_id,
            //     floor_section_reference_id: floor_section_reference_id,
            //     room_reference_id: room_reference_id,
            //     bed_reference_id: uuidv4(),
            //     atc_default_admission_charge_id: mItem.atc_default_admission_charge_id,
            //     atc_default_bed_charge_id: mItem?.atc_default_bed_charge_id,
            //     atc_default_consultation_charge_id: mItem?.atc_default_consultation_charge_id,
            //     atc_default_nursing_charge_id: mItem?.atc_default_nursing_charge_id
            // }));
            const cBulkBedList = pBed?.map((x: IBuildingBedDefault) => {
                const building_reference_id = selectedRoomIndex?.building_reference_id
                const floor_reference_id = selectedRoomIndex?.floor_reference_id
                const floor_section_reference_id = selectedRoomIndex?.floor_section_reference_id
                const room_reference_id = selectedRoomIndex?.room_reference_id
                return {
                    ...x,
                    building_reference_id,
                    floor_reference_id,
                    floor_section_reference_id,
                    room_reference_id,
                    bed_reference_id: uuidv4(),
                };
            });

            state.bedDetails?.set(cBulkBedList)
        },
        updateBedDetails: (bed_reference_id: string, pBed: IBuildingBedDefault) => {
            state.bedDetails?.set((p) => {
                const vIndex = p.findIndex(x => x.bed_reference_id === bed_reference_id)
                p[vIndex] = pBed;
                return p;
            })
        },
    }
}