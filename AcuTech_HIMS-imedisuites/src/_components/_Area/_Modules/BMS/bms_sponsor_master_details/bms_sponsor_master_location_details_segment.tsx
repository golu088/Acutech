"use client"
import * as React from 'react';
import LayoutSet1 from '../../../../_Layouts/LayoutSet1';
import { Alert, Box, Button, Card, CardActions, CardContent, IconButton, Stack, Tab, TabList, TabPanel, Tabs, Typography, tabClasses } from '@mui/joy';
import { Add } from '@mui/icons-material';
import { FormProvider, useForm } from 'react-hook-form';
import BMS_sponsor_master_location_tab_address_segment from './bms_sponsor_master_location_tab_address_segment';
import BMS_sponsor_master_location_tab_additionalinfo_segment from './bms_sponsor_master_location_tab_additionalinfo_segment';
import BMS_sponsor_master_location_tab_termandcondition_segment from './bms_sponsor_master_location_tab_termandcondition_segment';
import BMS_sponsor_master_location_tab_bankdetails_segment from './bms_sponsor_master_location_tab_bankdetails_segment';
import BMS_sponsor_master_location_tab_contactinfo_segment from './bms_sponsor_master_location_tab_contactinfo_segment';
import BMS_sponsor_master_location_tab_discountrule_segment from './bms_sponsor_master_location_tab_discountrule_segment';
import { IlocationListTab, IProps, ISponsorMasterDetailsDefault } from './Ibms_sponsor_master_section';
import Bms_sponsor_master_location_tab_item_price_list from './bms_sponsor_master_location_tab_item_price_list';
import { ISponsorlocList, useSponsorSection } from './bms_sponsor_master_section_store';
import { useQuery } from '@tanstack/react-query';
import { GetSponsorLocationDetailsEP } from '@acutech_WEP_MASTER/BMS/bms_sponsorsWEB/bms_sponsorWEB';
import { useMediaQuery } from '@mui/material';
import AddLocationIcon from '@mui/icons-material/AddLocation';
import Bms_sponsor_master_addlocation_popup from './bms_sponsor_master_addlocation_popup';
import { isParseISODate } from '@acutech_utils/appConstants';
import HighlightOffIcon from '@mui/icons-material/HighlightOff';
import DoneIcon from '@mui/icons-material/Done';
import { arrow, autoUpdate, flip, FloatingArrow, FloatingFocusManager, FloatingPortal, offset, OpenChangeReason, shift, useClick, useClientPoint, useDismiss, useFloating, useInteractions, useRole } from "@floating-ui/react";
import { iconSize_15px } from '@acutech_appearance/iconSize';
import CloseIcon from '@mui/icons-material/Close';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import { ImmutableObject } from '@hookstate/core';
const defaultValue: ISponsorMasterDetailsDefault = {
    sponsor_location_id: null,
    txt_location: '',
    txt_address1: '',
    txt_address2: '',
    txt_address3: '',
    ddl_country_id: null,
    ddl_state_id: null,
    ddl_district_id: null,
    ddl_city_id: null,
    txt_pincode: '',
    swt_address_status: true,
    txt_location_reference: '',
    txt_location_system_reference: '',
    txt_location_url: '',
    txt_longitude: '',
    txt_latitude: '',
    atc_business_purpose: [],
    txt_location_description: '',
    ddl_payment_term_id: null,
    ddl_payment_method_id: null,
    ddl_price_list_id: null,
    ddl_sales_person_id: null,
    txt_credit_limit_invoice: '',
    txt_credit_limit_total: '',
    txt_invoice_approval_limit: '',
    swt_credit_check: true,
    swt_force_price_list: true,
    txt_reg_no: '',
    txt_gst_number: '',
    ddl_payable_tax_code_id: null,
    hdn_revenue_account_id: null,
    hdn_receivable_account_id: null,
    txt_account_description: '',
    sponsor_bank_id: 0,
    txt_bank_account_name: '',
    txt_bank_account_no: '',
    ddl_bank_name_id: '',
    ddl_branch_name: '',
    txt_branch_code: '',
    txt_ifsc_code: '',
    txt_micr_code: '',
    txt_swift_code: '',
    txt_routing_no: '',
    txt_upi_id: '',
    txt_branch_address1: '',
    txt_branch_address2: '',
    ddl_bankdetails_country_id: null,
    ddl_bankdetails_state_id: null,
    ddl_bankdetails_district_id: null,
    ddl_bankdetails_city_id: null,
    txt_bankdetails_pincode: '',
    swt_bankdetails_status: true,
    ddl_itemprice_department_group_id: null,
    ddl_itemprice_department_id: null,
    txt_search_key: '',

}
export type IData = {
    isValidated: IData;
    param: {
        isValidated?: boolean;
        param?: JSON;
    }

}
export type ISponsorMasterLocationAddressRef = {
    getData(): IData;
    crearAll(): boolean;
}
export type ISponsorMasterLocationAddinfoRef = {
    getData(): IData;
    crearAll(): boolean;
}
export type ISponsorMasterLocationTermConditionRef = {
    getData(): IData;
    crearAll(): boolean;
}
export type ISponsorMasterLocationContactInfoRef = {
    getData(): IData;
    crearAll(): boolean;
}
export type ISponsorMasterLocationBankDetailsRef = {
    getData(): IData;
    crearAll(): boolean;
}
export type ISponsorMasterLocationDiscountRuleRef = {
    getData(): IData;
    crearAll(): boolean;
}
export type ISponsorMasterLocationPriceListItemRef = {
    getData(): IData;
    crearAll(): boolean;
}

interface Iselected {
    tab_index?: number,
    sponsor_location_id?: number
}
export interface IMLocation {
    sponsor_location_id?: number;
    txt_location?: string;
    reference_id?: string;
    source?: string
}
const BMS_sponsor_master_location_details_segment = (
    {
        ref,
        ...props
    }: IProps & {
        ref: React.RefObject<unknown>;
    }
) => {
    const sponsorSectionstore = useSponsorSection();
    const [removeLocation, setRemoveLocation] = React.useState({
        isPopper: false,
        removeIndex: 0
    })
    const storeLocationTabList = React.useMemo(() => sponsorSectionstore.getjson_bms_sponsor_location_list(), [sponsorSectionstore.getjson_bms_sponsor_location_list]);
    const { locationTabList } = props;
    const [selectedLocationTabProperty, setSelectedLocationTabProperty] = React.useState({
        tab_index: 0,
        sponsor_location_id: 0
    });
    const [selectedLocationChildTabProperty, setSelectedLocationChildTabProperty] = React.useState({
        tab_index: 0,

    });
    const mLocation = React.useMemo(() => {
        if (storeLocationTabList && storeLocationTabList.length > 0) {
            return storeLocationTabList[selectedLocationTabProperty.tab_index]
        } else {
            return null
        }
    }, [selectedLocationTabProperty.tab_index, storeLocationTabList]) as unknown as IlocationListTab
    const SponsorMasterLocationAddressRef = React.useRef<ISponsorMasterLocationAddressRef>(null);
    const SponsorMasterLocationAddinfoRef = React.useRef<ISponsorMasterLocationAddinfoRef>(null);
    const SponsorMasterLocationTermConditionRef = React.useRef<ISponsorMasterLocationTermConditionRef>(null);
    const SponsorMasterLocationContactInfoRef = React.useRef<ISponsorMasterLocationContactInfoRef>(null);
    const SponsorMasterLocationBankDetailsRef = React.useRef<ISponsorMasterLocationBankDetailsRef>(null);
    const SponsorMasterLocationDiscountRuleRef = React.useRef<ISponsorMasterLocationDiscountRuleRef>(null);
    const SponsorMasterLocationPriceListItemRef = React.useRef<ISponsorMasterLocationPriceListItemRef>(null);
    const tab_sponsor_location_details = props?.tab_sponsor_location_details;
    const tab_sponsor_location_address = props?.tab_sponsor_location_address;
    const tab_sponsor_location_addinfo = props?.tab_sponsor_location_addinfo;
    const tab_sponsor_location_termcondition = props?.tab_sponsor_location_termcondition;
    const tab_sponsor_termcondition_invoice = props?.tab_sponsor_termcondition_invoice;
    const tab_sponsor_termcondition_tax = props?.tab_sponsor_termcondition_tax;
    const tab_sponsor_termcondition_account = props?.tab_sponsor_termcondition_account;
    const tab_sponsor_termcondition_termnotes = props?.tab_sponsor_termcondition_termnotes;
    const tab_sponsor_location_contactinfo = props?.tab_sponsor_location_contactinfo;
    const tab_sponsor_location_bankdetails = props?.tab_sponsor_location_bankdetails;
    const tab_sponsor_location_discountrule = props?.tab_sponsor_location_discountrule;
    const tab_sponsor_location_pricelistitem = props?.tab_sponsor_location_pricelistitem;
    const psponsor_id = props?.sponsor_id;
    const [open, setOpen] = React.useState<boolean>(false);
    const isXs = useMediaQuery("(max-width:600px)");
    const isSmallDevice = React.useMemo(() => {
        return isXs

    }, [isXs])
    const formMethods = useForm<ISponsorMasterDetailsDefault>({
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
    const addLocation = () => {
        setOpen(true)
    };
    const prevSelectedChildTab = React.useRef({ selectedInd: 0, selectedTabName: 'tab_address' });


    const {
        isLoading: isSponsorLoading,
        refetch: refetchSponsorLocationDetails,
        error: DetailsErrors,
        isFetching: isSponsorLocationFetching,
        data: SponsorLocationData,

    } = useQuery({
        queryKey: ["SponsorLocationDetails", psponsor_id, selectedLocationTabProperty.sponsor_location_id, mLocation?.source],
        enabled: selectedLocationTabProperty.sponsor_location_id > 0 && mLocation?.source !== "STORE",
        refetchOnWindowFocus: false,
        queryFn: async () => {

            return await GetSponsorLocationDetailsEP("ALL", Number(psponsor_id), selectedLocationTabProperty.sponsor_location_id, true);
        },
    });
    console.log("SponsorLocationData", SponsorLocationData);

    const handleOnLocationTabChange = React.useCallback(async (event: React.SyntheticEvent | null, newValue: number | string | null) => {
        React.startTransition(async () => {
            const isChildTabValidated = await handleOnChildTabChange(null, Number(null))
            if (!(isChildTabValidated && isChildTabValidated.isValidated)) {
                return;
            }
            if (newValue !== null && typeof newValue === 'number') {
                setSelectedLocationTabProperty({
                    tab_index: newValue,
                    sponsor_location_id: event === null ? 0 : Number(((event) as unknown as React.ChangeEvent<HTMLSelectElement>).target.id)
                });
            }
            if (event === null) {
                setSelectedLocationChildTabProperty({
                    tab_index: 0,

                });
            } else {

                const prevSelectedTab = prevSelectedChildTab.current ?? { selectedInd: 0, selectedTabName: 'tab_address' }
                setSelectedLocationChildTabProperty({
                    tab_index: prevSelectedTab.selectedInd

                });
                // prevSelectedChildTab.current = ";
            }
        })
    }, [])
    const handleOnChildTabChange = React.useCallback(async (event: React.SyntheticEvent | null, newValue: number | string | null) => {
        // setSelectedLocationChildTabProperty({
        //     tab_index: newValue,

        // }, []);

        let prevSelectedTab = prevSelectedChildTab.current ?? { selectedInd: 0, selectedTabName: 'tab_address' }

        const param = { isValidated: false }


        if (prevSelectedTab.selectedTabName === 'tab_address') {
            if (SponsorMasterLocationAddressRef.current) {
                const addressData = await SponsorMasterLocationAddressRef.current.getData();
                if (addressData && addressData.isValidated) {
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

        else if (prevSelectedTab.selectedTabName === 'tab_addtional') {
            if (SponsorMasterLocationAddinfoRef.current) {
                const additionalData = await SponsorMasterLocationAddinfoRef.current.getData();
                if (additionalData && additionalData.isValidated) {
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

        else if (prevSelectedTab.selectedTabName === 'tab_term') {
            if (SponsorMasterLocationTermConditionRef.current) {
                const termData = await SponsorMasterLocationTermConditionRef.current.getData();
                if (termData && termData.isValidated) {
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

        else if (prevSelectedTab.selectedTabName === 'tab_contact') {
            if (SponsorMasterLocationContactInfoRef.current) {
                const contactData = await SponsorMasterLocationContactInfoRef.current.getData();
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
        //tab_bank
        else if (prevSelectedTab.selectedTabName === 'tab_bank') {
            if (SponsorMasterLocationBankDetailsRef.current) {
                const bankData = await SponsorMasterLocationBankDetailsRef.current.getData();
                if (bankData && bankData.isValidated) {
                    setSelectedLocationChildTabProperty({
                        tab_index: Number(newValue),

                    },);
                    param.isValidated = true;

                }
            } else {
                setSelectedLocationChildTabProperty({
                    tab_index: Number(newValue),

                });
                param.isValidated = true;
            }

        }
        else if (prevSelectedTab.selectedTabName === 'tab_discount') {
            if (SponsorMasterLocationDiscountRuleRef.current) {
                const discountData = await SponsorMasterLocationDiscountRuleRef.current.getData();
                if (discountData && discountData.isValidated) {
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
        // else if (prevSelectedTab.selectedTabName === 'tab_price') {
        //     if (SponsorMasterLocationPriceListItemRef.current) {
        //         const priceData = await SponsorMasterLocationPriceListItemRef.current.getData();
        //         if (priceData && priceData.isValidated) {
        //             setSelectedLocationChildTabProperty({
        //                 tab_index: Number(newValue),
        //             });
        //             param.isValidated = true;
        //         }
        //     } else {
        //         setSelectedLocationChildTabProperty({
        //             tab_index: Number(newValue),

        //         });
        //         param.isValidated = true;
        //     }

        // }
        else {
            param.isValidated = true;
        }
        if (param.isValidated) {
            if (event && 'name' in (event.target as HTMLInputElement | HTMLSelectElement)) {
                prevSelectedChildTab.current = { selectedInd: Number(newValue), selectedTabName: (event.target as HTMLInputElement | HTMLSelectElement).name }
            } else {
                prevSelectedChildTab.current = prevSelectedTab;
            }
        }
        return param
    }, [SponsorMasterLocationAddressRef, SponsorMasterLocationAddinfoRef, SponsorMasterLocationTermConditionRef,
        SponsorMasterLocationContactInfoRef, SponsorMasterLocationBankDetailsRef, SponsorMasterLocationDiscountRuleRef,
    ])

    React.useEffect(() => {
        const myEffectFun = async () => {

            if (sponsorSectionstore?.setjson_bms_sponsor_location_list) {

                if (SponsorLocationData?.data) {
                    await sponsorSectionstore.setjson_bms_sponsor_location_list(selectedLocationTabProperty.tab_index,
                        {
                            ...SponsorLocationData?.data, dt_effect_date_from: isParseISODate(SponsorLocationData?.data.dt_effect_date_from),
                            dt_effect_date_to: isParseISODate(SponsorLocationData?.data.dt_effect_date_to),
                            "source": "STORE"
                        })
                }

            }
        }
        myEffectFun();
    }, [SponsorLocationData])

    React.useEffect(() => {
        const myEffectFun = async () => {

            if (sponsorSectionstore?.bulkSetAllContactTabList) {
                await sponsorSectionstore.bulkSetAllContactTabList(selectedLocationTabProperty.tab_index, SponsorLocationData?.data?.contact_list)
            }
        }
        myEffectFun();
    }, [SponsorLocationData])
    console.log("tabindex", selectedLocationTabProperty.tab_index);


    React.useEffect(() => {
        const myEffectFun = async () => {
            if (sponsorSectionstore?.bulkSetAllTemList) {
                await sponsorSectionstore.bulkSetAllTemList(selectedLocationTabProperty.tab_index, SponsorLocationData?.data?.terms_note_list)
            }
        }
        myEffectFun();
    }, [SponsorLocationData])
    React.useEffect(() => {
        const myEffectFun = async () => {
            if (sponsorSectionstore?.bulkSetAllDiscountRuleTabList) {
                await sponsorSectionstore.bulkSetAllDiscountRuleTabList(selectedLocationTabProperty.tab_index, SponsorLocationData?.data?.discount_notes
                )
            }
        }
        myEffectFun();
    }, [SponsorLocationData])



    React.useEffect(() => {
        if (locationTabList && locationTabList.length > 0) {
            const vDefaultIndex = locationTabList.findIndex(x => 0);
            const vDefaultLocTab = locationTabList.find(x => 0);
            if (vDefaultIndex >= 0) {
                setSelectedLocationTabProperty({
                    tab_index: Number(vDefaultIndex),
                    sponsor_location_id: Number(vDefaultLocTab?.sponsor_location_id)
                });
                console.log("call2", locationTabList);
            } else {
                setSelectedLocationTabProperty({
                    tab_index: 0,
                    sponsor_location_id: Number(locationTabList[0]?.sponsor_location_id)
                });
            }
        }
    }, [locationTabList]);
    // console.log("mLocation", mLocation, SponsorLocationData);
    // console.log("SponsorContactDetails1", sponsorSectionstore.getContactList(mLocation?.reference_id));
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
        debugger;
        await sponsorSectionstore.deleteLocationFromLocationList(removeLocation.removeIndex)
        await sponsorSectionstore.deleteLocationFromContactList(removeLocation.removeIndex)
        await sponsorSectionstore.deleteLocationFromDiscountList(removeLocation.removeIndex)
        await sponsorSectionstore.deleteLocationFromTermList(removeLocation.removeIndex)

        setRemoveLocation({ ...removeLocation, isPopper: false, removeIndex: 0 })
    };
    // console.log("reffffff", refs.setReference);

    React.useImperativeHandle(
        ref,
        () => ({
            getData: async () => {
                return {
                    address: await SponsorMasterLocationAddressRef?.current?.getData(),
                    additional: await SponsorMasterLocationAddinfoRef?.current?.getData(),
                    Term: await SponsorMasterLocationTermConditionRef?.current?.getData(),
                    contact: await SponsorMasterLocationContactInfoRef?.current?.getData(),
                    bank: await SponsorMasterLocationBankDetailsRef?.current?.getData(),
                    discount: await SponsorMasterLocationDiscountRuleRef?.current?.getData()
                }
            },
        }),
        [refetchSponsorLocationDetails]
    )
    return (
        <FormProvider {...formMethods}>
            <LayoutSet1
                widgetIcon={<AddLocationIcon sx={{ color: '#007475' }}></AddLocationIcon>}
                title={tab_sponsor_location_details?.tab_display_name_1}
                subtitle={tab_sponsor_location_details?.tab_display_name_2}
                toolbar={
                    // <Stack direction={"row"}>
                    <Button
                        variant="soft"
                        color="primary"
                        startDecorator={<Add />}
                        onClick={addLocation}
                    >
                        Add location
                    </Button>
                    // </Stack>
                }>
                {storeLocationTabList && storeLocationTabList.length > 0 && (
                    <Tabs
                        onChange={handleOnLocationTabChange}
                        value={selectedLocationTabProperty.tab_index}
                        variant="outlined"
                        aria-label="Pricing plan"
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
                            }}>
                            {storeLocationTabList && storeLocationTabList.map((mlocation, index: number) => (
                                <Tab disableIndicator variant="soft"
                                    key={(mlocation as IMLocation).reference_id}
                                    name={(mlocation as IMLocation)?.sponsor_location_id?.toString()}
                                    sx={{ flex: 'none', scrollSnapAlign: 'start' }}
                                >
                                    {/* {mlocation.txt_location} */}
                                    {
                                        // <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ width: '100%' }}>
                                        <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ width: '100%' }}>
                                            <Stack
                                                component={"div"}
                                                // id={(mlocation as IMLocation)?.sponsor_location_id}
                                                id={(mlocation as IMLocation)?.sponsor_location_id?.toString()}
                                                sx={{ flexGrow: 1, textAlign: 'center' }}>
                                                {(mlocation as IMLocation).txt_location}
                                            </Stack>

                                            {Number((mlocation as IMLocation).sponsor_location_id) === 0 &&
                                                // <Box
                                                // sx={{ borderRadius: "50%", display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                                                <IconButton sx={{ borderRadius: "50%" }} variant='plain'
                                                    color="danger"

                                                    ref={removeLocation.removeIndex === index ? refs.setReference : null}

                                                    onClick={() => setRemoveLocation({ ...removeLocation, isPopper: true, removeIndex: index })}>
                                                    <HighlightOffIcon></HighlightOffIcon>
                                                </IconButton>
                                                // </Box>
                                            }
                                            {/* {Number((mlocation as IMLocation).sponsor_location_id) === 0 && (
                                                <Box
                                                    sx={{ borderRadius: "50%", display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
                                                    component="span"
                                                    onClick={() => setRemoveLocation({ ...removeLocation, isPopper: true, removeIndex: index })}
                                                    ref={removeLocation.removeIndex === index ? refs.setReference : null}
                                                >
                                                    <HighlightOffIcon />
                                                </Box>
                                            )} */}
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
                                                    ref={arrowRef}
                                                    context={context}
                                                    width={ARROW_WIDTH}
                                                    height={ARROW_HEIGHT}
                                                />
                                                <CardContent orientation="vertical" >
                                                    <CardContent>

                                                        {/* <Typography level="body-sm">{"Are you sure to delete this Location?"}</Typography> */}
                                                        <Alert
                                                            // variant="soft"
                                                            // color="danger"
                                                            size="sm"
                                                            startDecorator={<WarningAmberIcon fontSize="small" />}
                                                        >
                                                            Are you sure to delete this Location?
                                                        </Alert>
                                                    </CardContent>
                                                </CardContent>
                                                <CardActions sx={{ display: "flex", justifyContent: "flex-end" }}>
                                                    <Button
                                                        size="sm"
                                                        color='danger'
                                                        variant='soft'
                                                        onClick={() => setRemoveLocation({ ...removeLocation, isPopper: false, removeIndex: 0 })}
                                                    // startDecorator={<CloseIcon sx={{ ...iconSize_15px }} />}
                                                    >No</Button>
                                                    <Button
                                                        size="sm"
                                                        onClick={handleonRemove}
                                                    // startDecorator={<DoneIcon sx={{ ...iconSize_15px }} />}
                                                    >Yes</Button>

                                                </CardActions>
                                            </Card>

                                        </div>
                                    </FloatingPortal>
                                </FloatingFocusManager>

                            )}
                        </TabList>
                        {storeLocationTabList && storeLocationTabList.length > 0 && (
                            <TabPanel value={selectedLocationTabProperty.tab_index} about="Locations Tab Panel" >
                                <Tabs
                                    onChange={handleOnChildTabChange}
                                    variant="outlined"
                                    aria-label="Pricing plan"
                                    orientation={isSmallDevice ? "vertical" : "horizontal"}
                                    value={selectedLocationChildTabProperty.tab_index}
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
                                        }} >
                                        <Tab name="tab_address" disableIndicator variant="soft" sx={{ flexGrow: 1 }}>
                                            {tab_sponsor_location_address?.tab_display_name_1}
                                        </Tab>
                                        <Tab name="tab_addtional" disableIndicator variant="soft" sx={{ flexGrow: 1 }}>
                                            {tab_sponsor_location_addinfo?.tab_display_name_1}
                                        </Tab>
                                        <Tab name="tab_term" disableIndicator variant="soft" sx={{ flexGrow: 1 }}>
                                            {tab_sponsor_location_termcondition?.tab_display_name_1}
                                        </Tab>
                                        <Tab name="tab_contact" disableIndicator variant="soft" sx={{ flexGrow: 1 }}>
                                            {tab_sponsor_location_contactinfo?.tab_display_name_1}
                                        </Tab>
                                        <Tab name="tab_bank" disableIndicator variant="soft" sx={{ flexGrow: 1 }}>
                                            {tab_sponsor_location_bankdetails?.tab_display_name_1}
                                        </Tab>
                                        <Tab name="tab_discount" disableIndicator variant="soft" sx={{ flexGrow: 1 }}>
                                            {tab_sponsor_location_discountrule?.tab_display_name_1}
                                        </Tab>

                                        {/* <Tab name="tab_price" disableIndicator variant="soft" sx={{ flexGrow: 1 }}>
                                            {tab_sponsor_location_pricelistitem?.tab_display_name_1}
                                        </Tab> */}
                                        {selectedLocationTabProperty.sponsor_location_id === null || selectedLocationTabProperty.sponsor_location_id === 0 || selectedLocationTabProperty.sponsor_location_id && (
                                            <Tab name="tab_price" disableIndicator variant="soft" sx={{ flexGrow: 1 }}>
                                                {tab_sponsor_location_pricelistitem?.tab_display_name_1}
                                            </Tab>
                                        )}
                                    </TabList>
                                    {tab_sponsor_location_address?.tab_visibility && (
                                        <TabPanel value={0} data-test-id="tab_address" >
                                            <BMS_sponsor_master_location_tab_address_segment
                                                pIndex={selectedLocationTabProperty.tab_index}
                                                //addressData={mAddressTabDetails as string | number | undefined}
                                                locationData={mLocation}
                                                cIndex={0}
                                                last_fetched_on={mLocation?.last_fetched_on}
                                                handleOnChildTabChange={handleOnChildTabChange}
                                                isLoading={isSponsorLocationFetching || isSponsorLoading}
                                                selectedLocationTabProperty={selectedLocationTabProperty}
                                                tab_sponsor_location_address={tab_sponsor_location_address}
                                                ref={SponsorMasterLocationAddressRef} ></BMS_sponsor_master_location_tab_address_segment>
                                        </TabPanel>
                                    )}
                                    {tab_sponsor_location_addinfo?.tab_visibility && (
                                        <TabPanel value={1} data-test-id="tab_addtional">
                                            <BMS_sponsor_master_location_tab_additionalinfo_segment
                                                handleOnChildTabChange={handleOnChildTabChange}
                                                selectedLocationTabProperty={selectedLocationTabProperty}
                                                locationData={mLocation}
                                                cIndex={1}
                                                pIndex={selectedLocationTabProperty.tab_index}
                                                isLoading={isSponsorLocationFetching || isSponsorLoading}
                                                //sponsorLocationData={mAdditionalTabDetails as string | number | undefined}
                                                tab_sponsor_location_addinfo={tab_sponsor_location_addinfo}
                                                ref={SponsorMasterLocationAddinfoRef} ></BMS_sponsor_master_location_tab_additionalinfo_segment>
                                        </TabPanel>
                                    )}
                                    {tab_sponsor_location_termcondition?.tab_visibility && (
                                        <TabPanel value={2} data-test-id="tab_term">
                                            <BMS_sponsor_master_location_tab_termandcondition_segment
                                                handleOnChildTabChange={handleOnChildTabChange}
                                                selectedLocationTabProperty={selectedLocationTabProperty}
                                                locationData={mLocation}
                                                cIndex={2}
                                                pIndex={selectedLocationTabProperty.tab_index}
                                                isLoading={isSponsorLocationFetching || isSponsorLoading}
                                                //sponsorLocationData={mTermTabDetails as string | number | undefined}
                                                tab_sponsor_termcondition_invoice={tab_sponsor_termcondition_invoice}
                                                tab_sponsor_termcondition_tax={tab_sponsor_termcondition_tax}
                                                tab_sponsor_termcondition_account={tab_sponsor_termcondition_account}
                                                tab_sponsor_termcondition_termnotes={tab_sponsor_termcondition_termnotes}
                                                ref={SponsorMasterLocationTermConditionRef}></BMS_sponsor_master_location_tab_termandcondition_segment>
                                        </TabPanel>
                                    )}
                                    {tab_sponsor_location_contactinfo?.tab_visibility && (
                                        <TabPanel value={3} data-test-id="tab_contact">
                                            <BMS_sponsor_master_location_tab_contactinfo_segment
                                                handleOnChildTabChange={handleOnChildTabChange}
                                                selectedLocationTabProperty={selectedLocationTabProperty}
                                                locationData={mLocation}
                                                cIndex={3}
                                                pIndex={selectedLocationTabProperty.tab_index}
                                                isLoading={isSponsorLocationFetching || isSponsorLoading}
                                                // sponsorContactData={mContactTabDetails}
                                                tab_sponsor_location_contactinfo={tab_sponsor_location_contactinfo}
                                                ref={SponsorMasterLocationContactInfoRef}></BMS_sponsor_master_location_tab_contactinfo_segment>
                                        </TabPanel>
                                    )}
                                    {tab_sponsor_location_bankdetails?.tab_visibility && (
                                        <TabPanel value={4} data-test-id="tab_bank">
                                            <BMS_sponsor_master_location_tab_bankdetails_segment
                                                handleOnChildTabChange={handleOnChildTabChange}
                                                selectedLocationTabProperty={selectedLocationTabProperty}
                                                locationData={mLocation}
                                                cIndex={4}
                                                pIndex={selectedLocationTabProperty.tab_index}
                                                isLoading={isSponsorLocationFetching || isSponsorLoading}
                                                //sponsorLocationData={mbankTabDetails as string | number | undefined}
                                                tab_sponsor_location_bankdetails={tab_sponsor_location_bankdetails}
                                                ref={SponsorMasterLocationBankDetailsRef}></BMS_sponsor_master_location_tab_bankdetails_segment>
                                        </TabPanel>
                                    )}
                                    {tab_sponsor_location_discountrule?.tab_visibility && (
                                        <TabPanel value={5} data-test-id="tab_discount">
                                            <BMS_sponsor_master_location_tab_discountrule_segment
                                                handleOnChildTabChange={handleOnChildTabChange}
                                                selectedLocationTabProperty={selectedLocationTabProperty}
                                                locationData={mLocation}
                                                cIndex={5}
                                                pIndex={selectedLocationTabProperty.tab_index}
                                                isLoading={isSponsorLocationFetching || isSponsorLoading}
                                                //sponsorLocationData={mdiscountTabDetails as string | number | undefined}
                                                tab_sponsor_location_discountrule={tab_sponsor_location_discountrule}
                                                ref={SponsorMasterLocationDiscountRuleRef}></BMS_sponsor_master_location_tab_discountrule_segment>
                                        </TabPanel>
                                    )}
                                    {(tab_sponsor_location_pricelistitem?.tab_visibility === true && selectedLocationTabProperty.sponsor_location_id > 0)
                                        &&
                                        // selectedLocationTabProperty.sponsor_location_id === null &&
                                        (
                                            <TabPanel value={6} data-test-id="tab_price">
                                                <Bms_sponsor_master_location_tab_item_price_list
                                                    // handleOnChildTabChange={handleOnChildTabChange}
                                                    // selectedLocationTabProperty={selectedLocationTabProperty}
                                                    //locationData={mLocation}
                                                    // cIndex={6}
                                                    sponsor_id={psponsor_id}
                                                    sponsor_location_id={selectedLocationTabProperty.sponsor_location_id}
                                                    tab_sponsor_location_pricelistitem={tab_sponsor_location_pricelistitem}
                                                // ref={SponsorMasterLocationPriceListItemRef}
                                                ></Bms_sponsor_master_location_tab_item_price_list>
                                            </TabPanel>
                                        )}
                                </Tabs>

                            </TabPanel>
                        )}
                    </Tabs>

                )}

            </LayoutSet1>
            {
                open && (
                    <Bms_sponsor_master_addlocation_popup pIndex={selectedLocationTabProperty.tab_index} handleOnLocationTabChange={handleOnLocationTabChange} open={open} setOpen={setOpen}></Bms_sponsor_master_addlocation_popup>
                )
            }
        </FormProvider>

    )
}
export default React.memo(BMS_sponsor_master_location_details_segment);
BMS_sponsor_master_location_details_segment.displayName = "BMS_sponsor_master_location_details_segment"