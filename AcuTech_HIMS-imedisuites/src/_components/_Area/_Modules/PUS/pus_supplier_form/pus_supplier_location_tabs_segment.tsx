
'use client'
import * as React from 'react';
import { Tab, TabList, Tabs, tabClasses, TabPanel, Button, Stack, Chip, ChipDelete, Box, Card, CardContent, Typography, CardActions, Grid, IconButton } from '@mui/joy';
import { FormProvider, useFieldArray, useForm } from 'react-hook-form';
import AddIcon from '@mui/icons-material/Add';
import LayoutSet1 from '../../../../_Layouts/LayoutSet1';
import Pus_supplier_location_address_segment from './pus_supplier_location_address_segment';
import Pus_supplier_location_contact_info_segment, { ISupplierLocationContactDefault } from './pus_supplier_location_contact_info_segment';
import Pus_supplier_location_bank_details_segment from './pus_supplier_location_bank_details_segment';
import Pus_supplier_location_term_and_conditions_segment, { ISupplierLocationTermDefault } from './pus_supplier_location_term_and_conditions_segment';
import { ISupplierFormColumnDetails, ISupplierFormTabDetails } from './ISupplier_from_section';
import { useSupplierSection } from './pus_supplier_form_section_store';
import { useQuery } from '@tanstack/react-query';
import { GetSupplierLocationDetailsEP } from '@acutech_WEP_MASTER/HCS/pus_suppliersWEB/pus_suppliersWEB';
import { useMediaQuery } from '@mui/material';
import { v4 as uuidv4 } from "uuid";
import HighlightOffIcon from '@mui/icons-material/HighlightOff';
import Pus_supplier_location_popup_segment from './pus_supplier_location_popup_segment';
import AddLocationIcon from '@mui/icons-material/AddLocation';
import { arrow, autoUpdate, flip, FloatingArrow, FloatingFocusManager, FloatingPortal, offset, OpenChangeReason, shift, useClick, useClientPoint, useDismiss, useFloating, useInteractions, useRole } from "@floating-ui/react";
import { iconSize_15px } from '@acutech_appearance/iconSize';
import CloseIcon from '@mui/icons-material/Close';
import DoneIcon from '@mui/icons-material/Done';
import { ISupplierLocationTermNotesDefault } from './pus_supplier_location_term_segment';
interface IProps {
    columns?: ISupplierFormColumnDetails;
    tab_supplier_location_info?: ISupplierFormTabDetails | undefined;
    supplier_id: number | null | undefined;
    locationTabList: IlocationListTab[];
}

interface ISupplierLocationDefault {
}
const initValues: ISupplierLocationDefault = {
}

export interface IlocationListTab {
    last_fetched_on: string;
    source: string;
    supplier_location_id: number;
    swt_is_primary?: boolean;
    txt_location_name?: string;
    reference_id?: string | undefined;
}
interface ISelectedLocationProps {
    tab_index: number,
    supplier_location_id: number
}

interface ISelectedLocationChildProps {
    tab_index: number
}

export type IAddressRef = {
    getData(): {
        isValidated: boolean;
    }
    clearAll(): boolean;
}
export type ITermsRef = {
    getData(): {
        valid: boolean;
        param: {
            data: ISupplierLocationTermDefault,
            isValidated: boolean;
        };

    }
    clearAll(): boolean;
}
export type ITermNotes = {
    getData(): {
        valid: boolean;
        param: {
            data: ISupplierLocationTermNotesDefault,
            isValidated: boolean;
        };

    }
    clearAll(): boolean;
}
export type IContactRef = {
    getData(): {
        isValidated: boolean;
    }
    clearAll(): boolean;
}
export type IBankRef = {
    getData(): {
        isValidated: boolean;
    }
    clearAll(): boolean;
}

const Pus_supplier_location_tabs_segment = (
    {
        ref,
        ...props
    }: IProps & {
        ref: React.RefObject<unknown>;
    }
) => {
    const [removeLocation, setRemoveLocation] = React.useState({
        isPopper: false,
        removeIndex: 0
    })
    const supplierSectionStore = useSupplierSection();
    const storeLocationTabList = React.useMemo(() => supplierSectionStore.getlocationList(), [supplierSectionStore.getlocationList]);
    console.log('storeLocationTabList**', storeLocationTabList);
    const [tabs, setTabs] = React.useState(props.locationTabList);
    const { supplier_id, locationTabList } = props;
    const addressRef = React.useRef<IAddressRef>(null);
    const termRef = React.useRef<ITermsRef>(null)
    const termNotesRef = React.useRef<ITermNotes>(null)
    const contactRef = React.useRef<IContactRef>(null)
    const bankRef = React.useRef<IBankRef>(null)
    const columns = props?.tab_supplier_location_info?.columns;
    const isXs = useMediaQuery("(max-width:600px)");
    const isSmallDevice = React.useMemo(() => {
        return isXs

    }, [isXs])


    const [open, setOpen] = React.useState<boolean>(false);
    const formMethods = useForm({
        defaultValues: initValues
    });
    const {
        getValues,
        reset,
        handleSubmit,
        getFieldState,
        watch,
        register,
        setValue,
        control,
        formState: { isValid: fromIsValid },
    } = formMethods;
    const addLocation = () => {
        setOpen(true)
    };
    const prevSelectedChildTab = React.useRef({ selectedInd: 0, selectedTabName: 'tab_adddress' });
    const prevSelectedTermConditionTab = React.useRef({ selectedInd: 0, selectedTabName: 'tab_adddress' });
    const [selectedLocationTabProperty, setSelectedLocationTabProperty] = React.useState<ISelectedLocationProps>({
        tab_index: 0,
        supplier_location_id: 0
    });
    const [selectedLocationChildTabProperty, setSelectedLocationChildTabProperty] = React.useState<ISelectedLocationChildProps>({
        tab_index: 0,

    });
    const mLocation = React.useMemo(() => {
        if (storeLocationTabList && storeLocationTabList.length > 0) {
            return storeLocationTabList[selectedLocationTabProperty.tab_index]
        } else {
            return null
        }
    }, [selectedLocationTabProperty.tab_index, storeLocationTabList]) as unknown as IlocationListTab
    console.log('mLocation**', mLocation);
    const [lastActiveTabIndex, setLastActiveTabIndex] = React.useState<number>(0);
    const handleOnLocationTabChange = React.useCallback(async (event: React.SyntheticEvent | null, newValue: number | string | null) => {
        debugger;
        React.startTransition(async () => {
            const isChildTabValidated = await handleOnChildTabChange(null, null)
            if (!(isChildTabValidated && isChildTabValidated.isValidated)) {
                return;
            }

            if (newValue !== null && typeof newValue === 'number') {
                setSelectedLocationTabProperty({
                    tab_index: newValue,
                    supplier_location_id: event === null ? 0 : Number(((event) as unknown as React.ChangeEvent<HTMLSelectElement>).target.id)
                });
            }

            // setLastActiveTabIndex(newValue); // Track the last active tab index
            //? in the new case [ New location set focus to address]
            if (event === null) {
                setSelectedLocationChildTabProperty({
                    tab_index: 0,

                });
            } else {

                const prevSelectedTab = prevSelectedChildTab.current ?? { selectedInd: 0, selectedTabName: 'tab_adddress' }
                setSelectedLocationChildTabProperty({
                    tab_index: prevSelectedTab.selectedInd

                });
                // prevSelectedChildTab.current = ";
            }
        })


    }, [])

    const handleOnChildTabChange = React.useCallback(async (event: React.SyntheticEvent | null, newValue: number | string | null) => {
        console.log('newValue**', newValue);

        // setSelectedLocationChildTabProperty({
        //     tab_index: newValue,

        // }, []);

        let prevSelectedTab = prevSelectedChildTab.current ?? { selectedInd: 0, selectedTabName: 'tab_adddress' }

        const param = { isValidated: false }



        if (prevSelectedTab.selectedTabName === 'tab_adddress') {
            if (addressRef.current) {
                const addressData = await addressRef.current.getData();
                if (addressData && addressData.isValidated) {
                    setSelectedLocationChildTabProperty({
                        tab_index: Number(newValue),

                    });
                    param.isValidated = true;

                }
            }
            else {
                setSelectedLocationChildTabProperty({
                    tab_index: Number(newValue),

                });
                param.isValidated = true;
            }

        }

        else if (prevSelectedTab.selectedTabName === 'tab_tc') {

            if (termNotesRef.current) {
                const termNotesData = await termNotesRef.current.getData();
                console.log('termData', termNotesData);
                if (termNotesData?.param) {
                    if (termNotesData?.param.isValidated) {
                        setSelectedLocationChildTabProperty({
                            tab_index: Number(newValue),

                        });
                        param.isValidated = true;
                    }
                }

            }
            else {
                setSelectedLocationChildTabProperty({
                    tab_index: Number(newValue),

                });
                param.isValidated = true;
            }
            if (termRef.current) {
                const termData = await termRef.current.getData();
                console.log('termData', termData);
                if (termData.param) {
                    if (termData?.param.isValidated) {
                        setSelectedLocationChildTabProperty({
                            tab_index: Number(newValue),

                        });
                        param.isValidated = true;

                    }
                }


            }
            else {
                setSelectedLocationChildTabProperty({
                    tab_index: Number(newValue),

                });
                param.isValidated = true;
            }



        }

        // else if (prevSelectedTab.selectedTabName === 'tab_contact') {

        //     setSelectedLocationChildTabProperty({
        //         tab_index: Number(newValue),

        //     });
        // }

        else if (prevSelectedTab.selectedTabName === 'tab_contact') {
            if (contactRef.current) {
                const contactData = await contactRef.current.getData();
                if (contactData && contactData.isValidated) {
                    setSelectedLocationChildTabProperty({
                        tab_index: Number(newValue),

                    });
                    param.isValidated = true;

                }
            } else {
                setSelectedLocationChildTabProperty({
                    tab_index: Number(newValue),

                });
                param.isValidated = true;
            }

        }

        else if (prevSelectedTab.selectedTabName === 'tab_bank') {
            if (bankRef.current) {
                const bankData = await bankRef.current.getData();
                if (bankData && bankData.isValidated) {
                    setSelectedLocationChildTabProperty({
                        tab_index: Number(newValue),

                    });
                    param.isValidated = true;

                }
            } else {
                setSelectedLocationChildTabProperty({
                    tab_index: Number(newValue),

                });
                param.isValidated = true;

            }

        }


        if (param.isValidated) {

            if (event && 'name' in (event.target as HTMLInputElement | HTMLSelectElement)) {
                prevSelectedChildTab.current = { selectedInd: Number(newValue), selectedTabName: (event.target as HTMLInputElement | HTMLSelectElement).name }


            } else {
                prevSelectedChildTab.current = prevSelectedTab;
            }
        }
        return param

    }, [addressRef, termRef, contactRef, bankRef])




    // ===============================================

    const [tabIndex, setTabIndex] = React.useState<number>(0);


    const handleOnTermConditionTabChange = React.useCallback(async (event: React.SyntheticEvent | null, newValue: number | string | null) => {
        debugger;
        let formData = await termRef?.current?.getData()
        let termNotesData = await termNotesRef?.current?.getData()
        console.log("tennn", termNotesData)

        if (termNotesData) {
            if (termNotesData?.valid) {
                return false
            }

            if (typeof newValue === "number") {
                setTabIndex(newValue);
            }


        }
        if (formData) {
            if (formData?.valid) {
                return false
            }

            if (typeof newValue === "number") {
                setTabIndex(newValue);
            }
        }

    }, [termNotesRef, termRef])











    const { data: supplierLocationDetail, refetch: refetchSupplierLocationDetails, isFetching: isSupplierLocationFetching, isLoading: isSupplierLocationLoading } = useQuery({
        queryKey: ['supplierLocationDetails', selectedLocationTabProperty.supplier_location_id, supplier_id, mLocation?.source],
        enabled: selectedLocationTabProperty.supplier_location_id > 0 && mLocation?.source !== "STORE",
        queryFn: async () => {

            return await GetSupplierLocationDetailsEP('ALL', Number(selectedLocationTabProperty.supplier_location_id), Number(supplier_id), true)
        },
    });

    React.useEffect(() => {
        const myEffectFun = async () => {

            if (supplierSectionStore?.setLocationList) {
                if (supplierLocationDetail?.data) {
                    await supplierSectionStore.setLocationList(selectedLocationTabProperty.tab_index, selectedLocationTabProperty.supplier_location_id, { ...supplierLocationDetail?.data, "source": "STORE" })
                }

            }
        }
        myEffectFun();
    }, [supplierLocationDetail?.data])
    console.log('supplierLocationDetail**', supplierLocationDetail?.data);

    React.useEffect(() => {
        if (locationTabList && locationTabList.length > 0) {
            const vDefaultIndex = locationTabList.findIndex(x => Boolean(x.swt_is_primary) === true);
            const vDefaultLocTab = locationTabList.find(x => Boolean(x.swt_is_primary) === true);
            if (vDefaultIndex >= 0) {
                setSelectedLocationTabProperty({
                    tab_index: Number(vDefaultIndex),
                    supplier_location_id: Number(vDefaultLocTab?.supplier_location_id)
                });
            }
            else {
                setSelectedLocationTabProperty({
                    tab_index: 0,
                    supplier_location_id: locationTabList[0].supplier_location_id
                });
            }
            // const supplier_location_id = storeLocationTabList[lastActiveTabIndex]?.supplier_location_id
            // if (lastActiveTabIndex >= 0) {
            //     setSelectedLocationTabProperty({
            //         tab_index: lastActiveTabIndex,
            //         supplier_location_id: Number(supplier_location_id)
            //     });
            // }

        }


    }, [locationTabList]);

    React.useImperativeHandle(
        ref,
        () => ({
            getData: async () => {
                return {
                    valideAddress: await addressRef?.current?.getData(),
                    termConditionValide: await termRef?.current?.getData(),
                    termNotesValide: await termNotesRef?.current?.getData(),
                    valideContact: await contactRef?.current?.getData(),
                    valideBank: await bankRef?.current?.getData()
                }
            },
        }),
        [refetchSupplierLocationDetails]
    )
    console.log('setSelectedLocationTabProperty', selectedLocationTabProperty?.tab_index, selectedLocationTabProperty?.supplier_location_id);


    const arrowRef = React.useRef(null);
    const { refs, floatingStyles, context, middlewareData } = useFloating({
        open: removeLocation.isPopper,
        //onOpenChange: handleOnOpenChage,
        middleware: [
            offset(5),
            flip({ fallbackAxisSideDirection: "end", "crossAxis": true }),
            //"crossAxis": true
            shift(),
            arrow({
                element: arrowRef,
            }),


        ],
        whileElementsMounted: autoUpdate
    });
    //const sPoint = useClientPoint(context)
    const ARROW_WIDTH = 15;
    const ARROW_HEIGHT = 10;
    const arrowX = middlewareData.arrow?.x ?? 0;
    const arrowY = middlewareData.arrow?.y ?? 0;
    const transformX = arrowX + ARROW_WIDTH / 2;
    const transformY = arrowY + ARROW_HEIGHT;
    const org_popover_click = useClick(context);
    const org_popover_dismiss = useDismiss(context);
    const org_popover_role = useRole(context);
    const arrowEls = document.querySelectorAll("#floating-offset .arrow");
    const PLACEMENTS = ["top", "bottom", "left", "right"] as const;
    const { getReferenceProps, getFloatingProps } = useInteractions([
        org_popover_click,
        org_popover_dismiss,
        org_popover_role,

    ]);

    const handleonRemove = async () => {
        console.log('Removing location:', await termNotesRef?.current?.getData())
        await supplierSectionStore.deleteLocationFromLocationList(removeLocation.removeIndex)
        setRemoveLocation({ ...removeLocation, isPopper: false, removeIndex: 0 })
    };




    // console.log('Removing location:', selectedLocationTabProperty.tab_index);


    return (
        <FormProvider {...formMethods}>
            <LayoutSet1 title='Location Details'
                subtitle='Please Enter Location Details'
                widgetIcon={<AddLocationIcon sx={{ color: '#007475' }}></AddLocationIcon>}
                toolbar={
                    <Stack direction={'row'}>
                        <Button
                            onClick={addLocation}
                            size='sm'
                            color="primary" startDecorator={<AddIcon fontSize='small' />}> Add Location</Button>
                    </Stack>
                }>
                {storeLocationTabList && storeLocationTabList.length > 0 && (
                    <Tabs
                        onChange={handleOnLocationTabChange}
                        value={selectedLocationTabProperty.tab_index ?? ""}
                        variant="outlined"
                        aria-label="Pricing plan"
                        sx={{
                            borderRadius: 'lg',
                            boxShadow: 'sm',
                            overflow: 'auto',
                            zIndex: 10
                        }}
                    >
                        <TabList
                            disableUnderline
                            tabFlex={1}
                            sx={{
                                zIndex: 10,
                                [`& .${tabClasses.root}`]: {
                                    fontSize: 'sm',
                                    fontWeight: 'lg',
                                    [`&[aria-selected="true"]`]: {
                                        color: 'primary.500',
                                        bgcolor: 'background.surface',
                                    },
                                    [`&.${tabClasses.focusVisible}`]: {
                                        outlineOffset: '-4px',
                                    },
                                },
                            }}>
                            {storeLocationTabList && storeLocationTabList.map((mlocation, index) => (
                                <Tab key={mlocation?.reference_id}
                                    name={mlocation?.supplier_location_id?.toString()}
                                    disableIndicator variant="soft"
                                    sx={{ flex: 'none', scrollSnapAlign: 'start' }}>

                                    {
                                        <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ width: '100%' }}>
                                            <Stack
                                                component={"div"}
                                                id={`${mlocation?.supplier_location_id}`}
                                                sx={{ flexGrow: 1, textAlign: 'center' }}>
                                                {mlocation.txt_location_name}
                                            </Stack>
                                            <></>

                                            {Number(mlocation.supplier_location_id) === 0 &&

                                                <IconButton sx={{ borderRadius: "50%" }} variant='plain'
                                                    color="danger"

                                                    ref={removeLocation.removeIndex === index ? refs.setReference : null}
                                                    onClick={() => setRemoveLocation({ ...removeLocation, isPopper: true, removeIndex: index })}>
                                                    <HighlightOffIcon></HighlightOffIcon>
                                                </IconButton>
                                            }
                                        </Stack>

                                        // </Stack>
                                    }

                                </Tab>
                            ))}
                            {removeLocation.isPopper && (
                                <FloatingFocusManager context={context} modal={false}  >
                                    <FloatingPortal>

                                        <div
                                            style={{ zIndex: 999, ...floatingStyles }}
                                            ref={refs.setFloating}
                                            // sx={{
                                            //     display: "flex", justifyContent: "center", position: "absolute", top: "40px",
                                            //     right: 0,
                                            //     alignItems: "center", zIndex: 99
                                            // }}


                                            {...getFloatingProps()}
                                        >


                                            <Card variant="soft" color="primary" sx={{
                                                display: "flex", justifyContent: "center",

                                            }}>
                                                <FloatingArrow
                                                    fill="#c7dff7"

                                                    // color="primary"
                                                    ref={arrowRef}
                                                    context={context}
                                                    width={ARROW_WIDTH}
                                                    height={ARROW_HEIGHT}

                                                    style={{
                                                        //position: 'absolute',
                                                        //top: '50%',
                                                        //  left: '50%',
                                                        //transform: 'translate(-50%, -50%)',

                                                    }}


                                                />
                                                <CardContent orientation="vertical" >

                                                    <CardContent>
                                                        <Typography level="body-sm">{"Are you sure to delete this Location?"}</Typography>

                                                    </CardContent>
                                                </CardContent>
                                                <CardActions sx={{ display: "flex", justifyContent: "flex-end" }}>

                                                    <Button size="sm" onClick={() => setRemoveLocation({ ...removeLocation, isPopper: false, removeIndex: 0 })}
                                                        color='danger' variant='soft' startDecorator={<CloseIcon sx={{ ...iconSize_15px }} />}>No</Button>

                                                    <Button size="sm" onClick={handleonRemove}
                                                        startDecorator={<DoneIcon sx={{ ...iconSize_15px }} />}>Yes</Button>

                                                </CardActions>
                                            </Card>

                                        </div>
                                    </FloatingPortal>
                                </FloatingFocusManager>

                            )}
                        </TabList>
                        {/* // Todo: Remove Map; */}
                        {storeLocationTabList && storeLocationTabList.length > 0 && (
                            <TabPanel value={selectedLocationTabProperty.tab_index ?? ""} about="Locations Tab Panel">
                                <Tabs
                                    onChange={handleOnChildTabChange}
                                    variant="outlined"

                                    value={selectedLocationChildTabProperty.tab_index ?? ""}
                                    aria-label="Pricing plan"
                                    orientation={isSmallDevice ? "vertical" : "horizontal"}
                                    // defaultValue={0}
                                    sx={{
                                        borderRadius: 'lg',
                                        boxShadow: 'sm',
                                        overflow: 'auto',
                                    }}
                                >
                                    <TabList
                                        disableUnderline
                                        tabFlex={1}
                                        sx={{
                                            [`& .${tabClasses.root}`]: {
                                                fontSize: 'sm',
                                                fontWeight: 'lg',
                                                [`&[aria-selected="true"]`]: {
                                                    color: 'primary.500',
                                                    bgcolor: 'background.surface',
                                                },
                                                [`&.${tabClasses.focusVisible}`]: {
                                                    outlineOffset: '-4px',
                                                },
                                            },
                                        }}
                                    >
                                        {columns?.lbl_address?.column_visibility && (
                                            <Tab name="tab_adddress" disableIndicator variant="soft"
                                                sx={{ flexGrow: 1, order: columns?.lbl_address?.column_sequence_no }}>
                                                {columns?.lbl_address?.column_display_name_1}
                                            </Tab>
                                        )}
                                        {columns?.lbl_terms_conditions?.column_visibility && (
                                            <Tab name="tab_tc" disableIndicator variant="soft"
                                                sx={{ flexGrow: 1, order: columns?.lbl_terms_conditions?.column_sequence_no }}>
                                                {columns?.lbl_terms_conditions?.column_display_name_1}
                                            </Tab>
                                        )}
                                        {columns?.lbl_contact_info?.column_visibility && (
                                            <Tab disableIndicator variant="soft"
                                                name='tab_contact'
                                                sx={{ flexGrow: 1, order: columns?.lbl_contact_info?.column_sequence_no }}>
                                                {columns?.lbl_contact_info?.column_display_name_1}
                                            </Tab>
                                        )}
                                        {columns?.lbl_Bank_details?.column_visibility && (
                                            <Tab disableIndicator variant="soft"
                                                name='tab_bank'
                                                sx={{ flexGrow: 1, order: columns?.lbl_Bank_details?.column_sequence_no }}>
                                                {columns?.lbl_Bank_details?.column_display_name_1}
                                            </Tab>
                                        )}
                                    </TabList>
                                    <TabPanel data-test-id="tab_address" value={0}>
                                        <Pus_supplier_location_address_segment
                                            ref={addressRef}
                                            columns={columns}
                                            cIndex={0}
                                            handleOnChildTabChange={handleOnChildTabChange}
                                            last_fetched_on={mLocation?.last_fetched_on}
                                            pIndex={selectedLocationTabProperty.tab_index}
                                            locationData={mLocation}
                                            isLoading={isSupplierLocationFetching || isSupplierLocationLoading}
                                        >
                                        </Pus_supplier_location_address_segment>
                                    </TabPanel>
                                    <TabPanel value={1} data-test-id="tab_term_&_conditions">
                                        <Pus_supplier_location_term_and_conditions_segment
                                            tabIndex={tabIndex}
                                            handleOnTermConditionTabChange={handleOnTermConditionTabChange}
                                            termNotesRef={termNotesRef}
                                            columns={columns}
                                            cIndex={1}
                                            ref={termRef}
                                            handleOnChildTabChange={handleOnChildTabChange}
                                            pIndex={selectedLocationTabProperty.tab_index}
                                            locationData={mLocation}
                                            isLoading={isSupplierLocationFetching || isSupplierLocationLoading}
                                        >
                                        </Pus_supplier_location_term_and_conditions_segment>
                                    </TabPanel>

                                    <TabPanel value={3} data-test-id="tab_bank_details" >
                                        <Pus_supplier_location_bank_details_segment columns={columns}
                                            ref={bankRef}
                                            cIndex={3}
                                            handleOnChildTabChange={handleOnChildTabChange}
                                            pIndex={selectedLocationTabProperty.tab_index}
                                            isLoading={isSupplierLocationFetching || isSupplierLocationLoading}
                                            locationData={mLocation}  >
                                        </Pus_supplier_location_bank_details_segment>
                                    </TabPanel>
                                    <TabPanel value={2} data-test-id="tab_contact_info">
                                        <Pus_supplier_location_contact_info_segment
                                            ref={contactRef}
                                            cIndex={2}
                                            handleOnChildTabChange={handleOnChildTabChange}
                                            columns={columns}
                                            pIndex={selectedLocationTabProperty.tab_index}
                                            isLoading={isSupplierLocationFetching || isSupplierLocationLoading}
                                            locationData={mLocation}
                                        ></Pus_supplier_location_contact_info_segment>
                                    </TabPanel>
                                </Tabs>
                            </TabPanel>
                        )}
                    </Tabs>
                )}
            </LayoutSet1>
            {
                open && (
                    <Pus_supplier_location_popup_segment
                        columns={columns}
                        handleOnLocationTabChange={handleOnLocationTabChange} open={open} setOpen={setOpen}></Pus_supplier_location_popup_segment>
                )
            }
        </FormProvider >


    )

}

export default React.memo(Pus_supplier_location_tabs_segment);
Pus_supplier_location_tabs_segment.displayName = 'Pus_supplier_location_tabs_segment';
