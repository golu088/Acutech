import { containerSpacing2CSS } from '@acutech_appearance/customStyle';
import InputRF from '@acutech_lib/InputRF';
import SelectRF from '@acutech_lib/SelectRF';
import { AV_FadeInOut } from '@acutech_utils/AnimationVariant';
import { Avatar, Box, Button, Chip, Grid, IconButton, List, ListDivider, ListItem, ListItemButton, ListItemContent, ListItemDecorator, ListItemProps, Option, Stack, Typography } from '@mui/joy';
import { useQuery } from '@tanstack/react-query';
import { AnimatePresence, motion } from 'framer-motion';
import React from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import SearchIcon from '@mui/icons-material/Search';
import ClearAllIcon from '@mui/icons-material/ClearAll';
import { Components, Virtuoso } from 'react-virtuoso';
import { useRouter } from 'next/navigation';
import { deepOrange } from "@mui/material/colors"
import { GetSupplierListEP } from '@acutech_WEP_MASTER/HCS/pus_suppliersWEB/pus_suppliersWEB';
import { getImageFormat } from '@acutech_utils/appConstants';
import AvatarAT from '@acutech_lib/AvatarAT/AvatarAT';

type MUIComponentsListProps = {
    style?: React.CSSProperties;
    children: React.ReactNode;
};
type MUIComponentsItemProps = {
    children?: React.ReactNode;
} & ListItemProps;
const MUIComponentsList = (
    {
        ref: listRef,
        style,
        children
    }: MUIComponentsListProps & {
        ref: React.RefObject<HTMLDivElement>;
    }
) => {
    return (
        <List size="sm" style={{ padding: 0, ...style, margin: 0, '--ListItemDecorator-size': '56px' } as React.CSSProperties} component="div" ref={listRef}>
            {children}
        </List>
    )
};

MUIComponentsList.displayName = 'MUIComponentsList';
const MUIComponents = {
    List: MUIComponentsList,

    Item: ({ children, ...props }: MUIComponentsItemProps) => {
        return (
            <>
                <ListItem component="div" {...props} style={{ margin: 0 }}>
                    {children}

                </ListItem>
                <ListDivider inset={'gutter'} />
            </>
        )
    },

    // Group: ({ children, style, ...props }) => {
    //     return (
    //         <ListSubheader
    //             component="div"
    //             {...props}
    //             style={{
    //                 ...style,
    //                 backgroundColor: 'var(--ifm-color-content-inverse)',
    //                 margin: 0,
    //             }}
    //         >
    //             {children}
    //         </ListSubheader>
    //     )
    // },
} as Components;

type IonHandleItemClick = {
    onHandleItemClick: (pSupplierID: number, index: number | null) => void
    editIndex?: number | null
}
interface IinitValues {
    to_date: Date | null;
    from_date: Date | null;
    txt_search_key: string;
    ddl_status: boolean;
}
const initValues: IinitValues = {
    to_date: null,
    from_date: null,
    txt_search_key: "",
    ddl_status: true,
};
const Pus_supplier_form_navigator_sgm = (
    {
        ref,
        ...props
    }: IonHandleItemClick & {
        ref: React.RefObject<unknown>;
    }
) => {
    const onHandleItemClick = props?.onHandleItemClick
    // const [editIndex, setEditIndex] = React.useState<number | null>(null)
    const editIndex = props?.editIndex
    const router = useRouter();
    const formMethods = useForm({
        mode: "onBlur",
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

        formState: { isValid: fromIsValid },
    } = formMethods;

    const [segmentProperties, setSegmentProperty] = React.useState({
        navFlag: "LOADED",
        navLabel: "Searching..",
        forceKey: +new Date()

    });

    const {
        isLoading: issupplierListLoading,
        error: supplierListError,
        data: supplierList,
        isFetching: issupplierListFetching,
        isError: issupplierListError,
        isRefetching: issupplierListRefetching,
        refetch: refetchsupplierList
    } = useQuery({
        queryKey: ['SupplierNavigatorListKey'],
        queryFn: async () => {
            const vValues = getValues();
            return await GetSupplierListEP(vValues.from_date?.toLocaleString() ?? '', vValues.to_date?.toLocaleString() ?? '', vValues.txt_search_key, vValues.ddl_status, 5, 1)
        },
    })
    console.log("supplierList", supplierList);


    const handleOnSearchClick = () => {
        refetchsupplierList();
    }
    const handleOnClearClick = () => {
        reset(initValues);
        refetchsupplierList();
    };

    React.useEffect(() => {
        if (issupplierListLoading || issupplierListFetching) {
            setSegmentProperty((prev) => ({ ...prev, navLabel: "Loading...", navFlag: "LOAD", forceKey: +new Date() }));
        } else if (issupplierListError === true) {
            setSegmentProperty((prev) => ({ ...prev, navLabel: `Something Went Wrong`, navFlag: "ERROR", forceKey: +new Date() }));
        }
        else if (issupplierListFetching === false) {
            setSegmentProperty((prev) => ({ ...prev, navLabel: `Count : ${supplierList.data ? supplierList.data.length : 0}`, navFlag: "LOADED", forceKey: +new Date() }));
        }

    }, [issupplierListLoading, issupplierListFetching, supplierList]);


    const handleOnEdit = React.useCallback((data: { supplier_id: number }, index: number | null) => {

        router.push(
            `/PUS/pus_supplier_form?supplier_id=${data.supplier_id}`);
        if (onHandleItemClick) {
            onHandleItemClick(data.supplier_id, index)
        }
    }, [onHandleItemClick]);


    React.useImperativeHandle(
        ref,
        () => ({
            getData: async () => {
                return await refetchsupplierList();
            },
        }),
        [refetchsupplierList]
    )
    // throw new CustomPageLoadError("SAN", "Oh no! Something went wrong.")
    return (
        <FormProvider {...formMethods}>
            <Stack sx={{ flexDirection: "column", flexGrow: 1, height: "100%" }}>
                <Box sx={{ borderRadius: 'sm', background: "#d0ecf4", px: .5, py: .45 }} about="Nav Header">
                    <Stack sx={{ flexDirection: "row", justifyContent: "space-between" }}>
                        <Typography level='title-sm' color="primary">Navigator</Typography>
                        <AnimatePresence mode='wait'>
                            <Typography component={motion.p}
                                initial="enter"
                                animate="center"
                                exit="exit"
                                level='title-sm'
                                key={segmentProperties.forceKey}
                                variants={AV_FadeInOut}
                                color={segmentProperties.navFlag === "ERROR" ? "danger" : "neutral"}
                            >
                                {segmentProperties.navLabel} </Typography>
                        </AnimatePresence>
                    </Stack>
                    <ListDivider inset="gutter" sx={{ my: 1 }}></ListDivider>
                    <Grid container sx={containerSpacing2CSS}>
                        <Grid sm={12}>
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
                        <Grid sm={12}>
                            <Stack sx={{ flexDirection: "row", justifyContent: "space-between", columnGap: 1 }}>
                                <Button onClick={handleOnSearchClick} loading={issupplierListFetching} variant="soft" color='warning' sx={{ flexGrow: 1 }} startDecorator={<SearchIcon></SearchIcon>}>Search</Button>
                                <IconButton variant='soft' color="danger" onClick={handleOnClearClick} >

                                    <ClearAllIcon></ClearAllIcon>
                                </IconButton>
                            </Stack>
                        </Grid>

                    </Grid>

                </Box>

                <Virtuoso
                    className='scrollbox'
                    data={supplierList?.data ?? []}
                    components={MUIComponents}
                    style={{ flexGrow: 1, }}

                    itemContent={(index) => {
                        const supplier = supplierList.data[index]
                        return (
                            <ListItemButton onClick={() => handleOnEdit(supplier, index)}
                                style={{
                                    backgroundColor: editIndex === index ? '#DDE7EE' : 'inherit', // Change background color if row is selected
                                }}
                            >
                                <ListItemDecorator sx={{ '--ListItemDecorator-size': '36px' }}>
                                    {/* <Avatar sx={{
                                        bgcolor: deepOrange[500],
                                        color: "#ffffff",
                                        width: 30,
                                        height: 30,
                                        fontSize: "12px",
                                        fontWeight: 400,
                                        alignItems: "center",
                                    }}
                                        alt={`${ supplier?.supplier_name? supplier?.supplier_name?.charAt(0).toUpperCase() : ""}`}
                                        src={`${ supplier?.supplier_id > 0 ? getImageFormat('SUPPLIER ', supplier?.supplier_id) : null}`}>

                                    </Avatar> */}
                                    <AvatarAT value={supplier?.supplier_name} flag="SUPPLIER" reference_id={supplier?.supplier_id} uniqueKey={supplier?.supplier_id} size={'xs'}>

                                    </AvatarAT>
                                </ListItemDecorator>

                                <ListItemContent >

                                    <Typography level="title-sm">{supplier?.supplier_name}</Typography>

                                    <Stack direction={"row"} columnGap={1} >
                                        <Typography level="body-sm" noWrap>
                                            {supplier?.supplier_number}
                                        </Typography>
                                        {/* {(supplier?.supp && */}
                                        <Chip
                                            //size="sm"
                                            variant="outlined"
                                            sx={{
                                                background: 'var(--Main-Header-Background)',
                                                "--Chip-radius": "5px",
                                                "--Chip-minHeight": "-200px",

                                            }} >
                                            <Typography level="body-sm" noWrap textColor={"common.white"} fontSize={"10px"} lineHeight={1} justifySelf={"center"}>
                                                {supplier?.supplier_type_name}</Typography>
                                        </Chip>
                                        {/* )} */}
                                    </Stack>
                                </ListItemContent>
                            </ListItemButton>
                        )
                    }}
                />

            </Stack>
        </FormProvider >
    )
}
export default React.memo(Pus_supplier_form_navigator_sgm);
Pus_supplier_form_navigator_sgm.displayName = "Pus_supplier_form_navigator_sgm"



