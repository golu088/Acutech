"use client";
import React from "react";
import {
    Avatar,
    Box,
    Card, Divider,
    Grid, ListDivider, Stack,
    Tooltip,
    Typography
} from "@mui/joy";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import { SxProps } from "@mui/joy/styles/types";
import {
    IBedList,
    IBedListAvtar,
    IBedListItemWrapper, IBedSegmentProps1,
    ICardToolTipProps
} from "./ihcs_bed_list";
import { containerSpacing1CSS } from "@acutech_appearance/customStyle";
import { FormProvider, useForm } from "react-hook-form";

const CustomAvtar = React.memo(
    ({
        sx = {
            alignSelf: "center",
            width: "32px",
            height: "32px",
            color: "white"
        },
        src,
        children,
        title,
    }: IBedListAvtar) => (
        <Tooltip arrow title={title}>
            <Avatar src={src} sx={sx} variant="solid" >
                {children}


                {/* <span style={{ color: 'white' }}>{children}</span> */}

            </Avatar>
        </Tooltip>
    )
);

const ToolTipLabel = React.memo(
    ({ label, value }: { label: string; value: string }) => {
        return (
            <Typography
                sx={{
                    fontSize: "11px",
                    color: "black"
                }}
                endDecorator={
                    <FormLabelAT
                        sx={{
                            fontSize: "11px",
                        }}
                    >
                        {value}
                    </FormLabelAT>
                }
            >
                {label ?? "HI"}
                {" : "}
            </Typography>
        );
    }
);

const CardToolTip = React.memo(({ bedDetails }: ICardToolTipProps) => {
    return (
        <Box
            sx={{
                width: "240px",
                rowGap: "5px",
                border: "grey 1px solid",
                borderRadius: "8px",
                padding: "3px",
            }}
        >
            <ToolTipLabel
                label="Bed Name"
                value={bedDetails?.bed_name ?? ""}
            ></ToolTipLabel>
            <ToolTipLabel
                label="Bed #"
                value={bedDetails?.bed_number ?? ""}
            ></ToolTipLabel>
            <ToolTipLabel
                label="Room Name"
                value={bedDetails?.room_name ?? ""}
            ></ToolTipLabel>
            <ToolTipLabel
                label="Room #"
                value={bedDetails?.room_number ?? ""}
            ></ToolTipLabel>
            <ToolTipLabel
                label="Floor #"
                value={bedDetails?.floor_number ?? ""}
            ></ToolTipLabel>
            <ToolTipLabel
                label="Floor Name"
                value={bedDetails?.floor_name ?? ""}
            ></ToolTipLabel>
            <ToolTipLabel
                label="Facility Name"
                value={bedDetails?.facility_name ?? ""}
            ></ToolTipLabel>
            {bedDetails?.current_bed_status === "In Use" && (
                <React.Fragment>
                    <Divider></Divider>
                    <ToolTipLabel
                        label="Occupied By"
                        value={bedDetails?.patient_name ?? ""}
                    ></ToolTipLabel>
                    <ToolTipLabel label="Adm #" value={bedDetails?.patient_admission_number ?? ""}></ToolTipLabel>
                    <ToolTipLabel label="Doctor Name" value={bedDetails?.dotor_name ?? ""}></ToolTipLabel>
                </React.Fragment>
            )}
        </Box>
    );
});

const CountView = React.memo(({ bedDetails }: { bedDetails: IBedList[] }) => {
    const size = "29px";

    const totalAvailable = bedDetails.filter((x) => x.current_bed_status === "Available");
    const inUse = bedDetails.filter((x) => x.current_bed_status === "In Use");
    const underConstruction = bedDetails.filter(
        (x) => x.current_bed_status === "Under Construction"
    );

    const total: number =
        (totalAvailable ? Number(totalAvailable.length) : 0) +
        (inUse ? Number(inUse.length) : 0) +
        (underConstruction ? Number(underConstruction.length) : 0);

    const customSx: SxProps = {
        alignSelf: "center",
        width: size,
        height: size,
        color: "white",
        fontSize: "11px",
    };

    return (
        <Stack direction={"row"} spacing={1}>
            <CustomAvtar
                title="Available"
                sx={{
                    ...customSx,
                    backgroundColor: "green",
                }}
            >
                {totalAvailable ? totalAvailable.length : 0}
            </CustomAvtar>

            <CustomAvtar
                title="In Use"
                sx={{
                    ...customSx,
                    backgroundColor: "red",
                }}
            >
                {inUse ? inUse.length : 0}
            </CustomAvtar>

            <CustomAvtar
                title="Under Construction"
                sx={{
                    ...customSx,
                    backgroundColor: "#ff9933",
                }}
            >
                {underConstruction ? underConstruction.length : 0}
            </CustomAvtar>

            <FormLabelAT
                sx={{
                    fontSize: "13px",
                }}
            >
                =
            </FormLabelAT>

            <CustomAvtar
                title="Total"
                sx={{
                    ...customSx,
                    backgroundColor: "#0000cc",
                }}
            >
                {total ? total : 0}
            </CustomAvtar>
        </Stack>
    );
});

interface IDefaultValue {
    ddl_groupby_list?: string;
}
const ItemWrapper = React.memo(
    ({
        bedDetails,
        isCardClickable,
        isToolTipEnable,
        onHandleCardClick,
        GroupBy,
        bedId,
        length,
    }: IBedListItemWrapper) => {
        const onCardClickHandle = React.useCallback(() => {
            if (isCardClickable && bedDetails?.current_bed_status !== "In Use") {
                onHandleCardClick && onHandleCardClick(bedDetails);
            }
        }, [bedDetails, isCardClickable, onHandleCardClick]);

        const isSelected = bedDetails.bed_id === bedId;

        if (!bedDetails?.bed_name || bedDetails.bed_number === "") {
            return GroupBy !== "Bed_Status" ? (
                <Grid xs={12}>
                    <Box sx={{ display: "flex", justifyContent: "center" }}>
                        <FormLabelAT sx={{ color: "red", alignSelf: "center" }}>
                            Bed Not Available.
                        </FormLabelAT>
                    </Box>
                </Grid>
            ) : null;
        }

        return (
            <Grid
                xs={12}
                sm={6}
                // md={6}
                md={length === 1 ? 3 : 6}
                lg={length === 1 ? 3 : 6}
                sx={{ cursor: isCardClickable ? "pointer" : undefined }}
                // onClick={onCardClickHandle}
                onClick={bedDetails?.current_bed_status === "In Use" ? undefined : onCardClickHandle}
            >
                <Card
                    size="sm"
                    sx={{
                        padding: "5px",
                        borderRadius: "8px",
                        boxShadow: "lg",
                        border: isSelected ? "2px solid #077263" : "none",
                        backgroundColor: isSelected ? "#e3f2fd" : "transparent",
                    }}
                >
                    <Grid container spacing={0.2}>
                        <Grid xs={2} sx={{ display: "flex", paddingLeft: "0px" }}>
                            <Tooltip arrow title={bedDetails?.current_bed_status}>
                                <CustomAvtar
                                    sx={{
                                        alignSelf: "center",
                                        width: "32px",
                                        height: "32px",
                                        backgroundColor:
                                            bedDetails?.current_bed_status === "Available"
                                                ? "green"
                                                : bedDetails?.current_bed_status === "Under Construction"
                                                    ? "#ff9933"
                                                    : "red",
                                        color: "white",
                                    }}
                                />
                            </Tooltip>
                        </Grid>

                        <Grid xs={0.5}>
                            <Divider orientation="vertical" sx={{ width: "1px", height: "100%" }} />
                        </Grid>

                        <Tooltip
                            arrow
                            sx={{ backgroundColor: "white", padding: 0 }}
                            title={isToolTipEnable ? <CardToolTip bedDetails={bedDetails} /> : undefined}
                        >
                            <Grid xs={9.5} sx={{ color: "#e3f2fd" }}>
                                <Typography
                                    level="body-xs"
                                    endDecorator={
                                        <Typography
                                            level="body-sm"
                                            color="primary"
                                            sx={{ fontWeight: "bold", fontSize: "11px" }}
                                        >
                                            {bedDetails.bed_number}
                                        </Typography>
                                    }
                                >
                                    Bed #
                                </Typography>

                                <Stack direction="row" spacing={0.5}>
                                    <Typography
                                        level="body-xs"
                                        endDecorator={
                                            <Typography
                                                level="body-sm"
                                                sx={{
                                                    fontWeight: "bold",
                                                    color: "black",
                                                    fontSize: "10px",
                                                }}
                                            >
                                                Room#: {bedDetails.room_number} | {bedDetails.floor_name}
                                            </Typography>
                                        }
                                    />
                                </Stack>
                            </Grid>
                        </Tooltip>
                    </Grid>
                </Card>
            </Grid>
        );
    }
);

const defaultValue: IDefaultValue = {
    ddl_groupby_list: "Bed_Status",
};
const Hcs_bed_list_segment = ({
    isCardClickable = true,
    isToolTipEnable = true,
    onHandleCardClick,
    vBedList,
    tab_bedlist_details,
    bedId,
    GroupBy
}: IBedSegmentProps1) => {

    const formMethods = useForm<IDefaultValue>({
        mode: "onBlur",
        defaultValues: defaultValue,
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


    const [selectedBedId, setSelectedBedId] = React.useState<number | null>(null);

    const handleCardClick = (selectedBed: IBedList) => {
        setSelectedBedId(selectedBed.bed_id as number);
        onHandleCardClick?.(selectedBed);
    };
    // React.useEffect(() => {
    //     if (bedId && bedId > 0) {
    //         setSelectedBedId(bedId as number);
    //     }
    // }, [bedId])
    const columns = tab_bedlist_details?.columns




    const uniqueStatuses = Array.from(new Set(vBedList?.map(bed => bed.current_bed_status)));

    const facilityList = React.useMemo(() => {
        const uniqueFacilityNames = new Set<string>();

        vBedList?.forEach((bed) => {
            if (bed.facility_name) {
                uniqueFacilityNames.add(bed.facility_name);
            }
        });

        return Array.from(uniqueFacilityNames).map((name) => ({ name }));
    }, [vBedList]);


    return (

        <FormProvider {...formMethods}>
            <Grid container sx={{ ...containerSpacing1CSS, flex: 1 }}>
                {GroupBy === "Facility" ? (
                    <Box sx={{ maxHeight: 350, overflowY: "auto", overflowX: "hidden" }}>
                        <Grid container spacing={2} sx={{ flex: 1, padding: 1 }}>
                            {facilityList?.map((facility, index) => {
                                const bedsByFacility = vBedList?.filter(
                                    (bed) => bed.facility_name === facility.name
                                );


                                return (
                                    <React.Fragment key={index}>
                                        <Grid xs={12} sx={{ display: "flex", width: "100%" }}>
                                            {/* <fieldset style={{ flex: "auto", display: "flex" }}> */}

                                            <Box
                                                component="fieldset"
                                                sx={{
                                                    flex: "auto",

                                                    display: {
                                                        md: "flex",
                                                        sm: "block",
                                                    },
                                                    flexDirection: "row",
                                                    border: "1px solid #ccc",
                                                    borderRadius: "8px",
                                                    padding: "10px",
                                                }}
                                            >

                                                <legend>

                                                    <Typography level="body-xs" textTransform="uppercase" sx={{ fontWeight: "bold" }} >
                                                        {facility.name}
                                                    </Typography>
                                                    {/* <ListDivider role="none" /> */}
                                                </legend>

                                                {uniqueStatuses.map((status, statusIndex) => {
                                                    const filteredBeds = bedsByFacility?.filter(
                                                        (bed) => bed.current_bed_status === status
                                                    );

                                                    return (
                                                        <Grid
                                                            key={`status-${statusIndex}`}
                                                            xs={12}
                                                            sm={6}
                                                            md={uniqueStatuses.length === 1 ? 12 : 6}
                                                            lg={uniqueStatuses.length === 1 ? 12 : 6}
                                                            sx={{ flex: 1 }}
                                                        >
                                                            <Box>
                                                                <Typography level="body-xs" textTransform="uppercase">
                                                                    {status}
                                                                </Typography>
                                                                <ListDivider role="none" />
                                                                {filteredBeds && filteredBeds.length > 0 ? (
                                                                    <Grid
                                                                        container
                                                                        spacing={2}
                                                                    // sx={{
                                                                    //     maxHeight:
                                                                    //         uniqueStatuses.length === 1 ? "400px" : "250px",
                                                                    //     overflow: "auto",
                                                                    // }}
                                                                    >
                                                                        {filteredBeds.map((bedDetails, bedIndex) => (
                                                                            <ItemWrapper
                                                                                key={`${status}-${bedIndex}`}
                                                                                isCardClickable={isCardClickable}
                                                                                isToolTipEnable={isToolTipEnable}
                                                                                onHandleCardClick={handleCardClick}
                                                                                bedDetails={bedDetails}
                                                                                GroupBy={GroupBy}
                                                                                bedId={selectedBedId as number}
                                                                                length={uniqueStatuses.length}
                                                                            />
                                                                        ))}
                                                                    </Grid>
                                                                ) : (
                                                                    <Box sx={{ display: "flex", justifyContent: "center" }}>
                                                                        <FormLabelAT
                                                                            sx={{
                                                                                color: "red",
                                                                                alignSelf: "center",
                                                                                fontSize: 16,
                                                                                fontWeight: "bold",
                                                                            }}
                                                                        >
                                                                            Bed Not Available.
                                                                        </FormLabelAT>
                                                                    </Box>
                                                                )}
                                                            </Box>
                                                        </Grid>
                                                    );
                                                })}
                                                {/* </fieldset> */}
                                            </Box>
                                        </Grid>
                                    </React.Fragment>
                                );
                            })}
                        </Grid>
                    </Box>
                ) : (
                    <Grid container spacing={0.5} sx={{ flex: 1 }}>
                        {uniqueStatuses.map((status, index) => (
                            <Grid
                                key={`status-${index}`}
                                xs={12}
                                sm={6}
                                md={uniqueStatuses.length === 1 ? 12 : 6}
                                lg={uniqueStatuses.length === 1 ? 12 : 6}
                            >
                                <Box
                                    sx={{
                                        border: '1px solid #ccc',
                                        borderRadius: 2,
                                        maxHeight: 370,
                                        backgroundColor: '#fdfdfd',
                                        boxShadow: 'sm',
                                        display: 'flex',
                                        flexDirection: 'column',
                                    }}
                                >
                                    <Box
                                        sx={{
                                            position: 'sticky',
                                            top: 0,
                                            backgroundColor: '#fdfdfd',
                                            zIndex: 1,
                                            px: 1.5,
                                            pt: 1.5,
                                            pb: 0.5,
                                        }}
                                    >
                                        <Typography level="body-xs" textTransform="uppercase">
                                            {status}
                                        </Typography>
                                        <ListDivider role="none" />
                                        <Box
                                            sx={{
                                                maxHeight: { xs: 200, sm: 700, md: 350 },
                                                overflowY: 'auto',
                                                px: 1.5,
                                                pb: 1,
                                            }}
                                        >
                                            {vBedList?.some((bed) => bed.current_bed_status === status) ? (
                                                <Grid
                                                    container
                                                    spacing={0.1}
                                                // sx={{
                                                //     maxHeight: "100vh",
                                                //     // uniqueStatuses.length === 1 ? "400px" : "100%",
                                                //     overflow: "auto",
                                                // }}
                                                >
                                                    {vBedList
                                                        .filter((bed) => bed.current_bed_status === status)
                                                        .map((bedDetails, ind) => (
                                                            <ItemWrapper
                                                                key={`${status}-${ind}`}
                                                                isCardClickable={isCardClickable}
                                                                isToolTipEnable={isToolTipEnable}
                                                                onHandleCardClick={handleCardClick}
                                                                bedDetails={bedDetails}
                                                                GroupBy={GroupBy}
                                                                bedId={selectedBedId as number}
                                                                length={uniqueStatuses.length}
                                                            />
                                                        ))}
                                                </Grid>
                                            ) : (
                                                <Box sx={{ display: "flex", justifyContent: "center" }}>
                                                    <FormLabelAT
                                                        sx={{
                                                            color: "red",
                                                            alignSelf: "center",
                                                            fontSize: 16,
                                                            fontWeight: "bold",
                                                        }}
                                                    >
                                                        Bed Not Available.
                                                    </FormLabelAT>
                                                </Box>
                                            )}
                                        </Box>
                                    </Box>
                                </Box>
                            </Grid>
                        ))}
                    </Grid>
                )}
            </Grid>


        </FormProvider>

    );
};

export default React.memo(Hcs_bed_list_segment);
Hcs_bed_list_segment.displayName = "Hcs_bed_list_segment";
CustomAvtar.displayName = "CustomAvtar";
ToolTipLabel.displayName = "ToolTipLabel";
CardToolTip.displayName = "CardToolTip";
CountView.displayName = "CountView";
ItemWrapper.displayName = "ItemWrapper";