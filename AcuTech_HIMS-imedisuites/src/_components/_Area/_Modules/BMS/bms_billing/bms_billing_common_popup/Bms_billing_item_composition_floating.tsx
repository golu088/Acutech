import * as React from "react";
import {
    useFloating,
    offset,
    flip,
    shift,
    autoUpdate,
    useDismiss,
    useRole,
    useInteractions,
    arrow,
    FloatingPortal,
    FloatingFocusManager,
    FloatingArrow,
    Placement,
} from "@floating-ui/react";
import { useQuery } from "@tanstack/react-query";
import {
    Box,
    Card,
    CircularProgress,
    IconButton,
    Sheet,
    Table,
    Tooltip,
    Typography,
} from "@mui/joy";
import CloseIcon from "@mui/icons-material/Close";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import MedicationIcon from "@mui/icons-material/Medication";
import { GetItemDetailWithCompositionEP } from "@acutech_WEP_GLOBAL/BMS/bms_billingWEB/bms_billingWEB";
import { CSSJoyTable1, CSSJoyTable2 } from "@acutech_appearance/customStyle";
import { IGetItemDetailWithComposition } from "../Ibms_billing";
import { iconSize_15px } from "@acutech_appearance/iconSize";

const ARROW_WIDTH = 15;
const ARROW_HEIGHT = 10;

interface IProps {
    item_id: number;
    department_id: number;
    children: React.ReactNode;
}

const Bms_billing_item_composition_floating = ({
    item_id,
    department_id,
    children,
}: IProps) => {
    const [open, setOpen] = React.useState(false);
    const [isManuallyClosed, setIsManuallyClosed] = React.useState(false);
    const arrowRef = React.useRef(null);

    const { refs, floatingStyles, context, middlewareData } = useFloating({
        open,
        onOpenChange: setOpen,
        placement: "top-start" as Placement,
        middleware: [
            offset(8),
            flip({ fallbackAxisSideDirection: "end", crossAxis: true }),
            shift(),
            arrow({ element: arrowRef }),
        ],
        whileElementsMounted: autoUpdate,
    });

    const dismiss = useDismiss(context, {
        outsidePress: false,
        escapeKey: false,
    });
    const role = useRole(context, { role: "dialog" });

    const { getReferenceProps, getFloatingProps } = useInteractions([
        dismiss,
        role,
    ]);

    const {
        data: itemDetail,
        isLoading: isCompositionLoading,
        isFetching: isCompositionFetching,
    } = useQuery<IGetItemDetailWithComposition>({
        queryKey: ["GetItemDetailWithComposition", item_id, department_id],
        enabled: !!item_id,
        queryFn: async () => {
            const res = await GetItemDetailWithCompositionEP(
                item_id ?? 0,
                department_id ?? 0,
                "",
                5,
                1,
                ""
            );
            return res?.data;
        },
    });

    // Match items drive the table; composition list drives the info tooltip
    const matchItems = itemDetail?.match_items ?? [];
    const compositionList = itemDetail?.composition_list ?? [];

    console.log('itemDetail--', itemDetail);

    React.useEffect(() => {
        setIsManuallyClosed(false);
    }, [item_id]);

    React.useEffect(() => {
        if (!item_id) {
            setOpen(false);
            return;
        }

        if (isManuallyClosed) return;

        if (!isCompositionFetching && matchItems.length > 0) {
            setOpen(true);
        } else if (!isCompositionFetching && matchItems.length === 0) {
            setOpen(false);
        }
    }, [item_id, matchItems, isCompositionFetching, isManuallyClosed]);

    const handleClose = () => {
        setOpen(false);
        setIsManuallyClosed(true);
    };

    return (
        <>
            <span
                ref={refs.setReference}
                {...getReferenceProps()}
                style={{ display: "block", width: "100%" }}
            >
                {children}
            </span>

            {open && (
                <FloatingPortal>
                    <FloatingFocusManager context={context} modal={false} initialFocus={-1}>
                        <div
                            ref={refs.setFloating}
                            {...getFloatingProps()}
                            style={{
                                zIndex: 2000,
                                ...floatingStyles,
                            }}
                        >
                            <Card
                                variant="outlined"
                                sx={{
                                    p: 0,
                                    minWidth: 180,
                                    maxWidth: 380,
                                    boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
                                    overflow: "hidden",
                                    gap: '0.25rem'
                                }}
                            >
                                <Box
                                    sx={{
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "space-between",
                                        backgroundColor: "var(--joy-palette-primary-solidBg)",
                                        pr: "4px",
                                    }}
                                >
                                    <Typography level="title-sm" sx={{ color: "#fff" }} ml="4px">
                                        Composition Details {" | "} <Typography
                                            level="body-xs"
                                            sx={{
                                                color: "#fff",
                                                maxWidth: 160,
                                                overflow: "hidden",
                                                textOverflow: "ellipsis",
                                                whiteSpace: "nowrap",
                                            }}
                                            title={itemDetail?.item_name ?? ""}
                                            startDecorator={<MedicationIcon
                                            sx={{ color: "#fff", fontSize: 16, flexShrink: 0 }}
                                        />}
                                        >
                                            {itemDetail?.item_name}
                                        </Typography>
                                    </Typography>

                                    <Box
                                        sx={{
                                            display: "flex",
                                            alignItems: "center",
                                            gap: "4px",
                                            minWidth: 0,

                                        }}
                                    >
                                        
                                    
                                        <Tooltip
                                            variant="outlined"
                                            placement="bottom"
                                            title={
                                                compositionList.length > 0 ? (
                                                    <Box sx={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                                                        {compositionList.map((comp: any, idx: number) => (
                                                            <Typography key={`${comp.composition_id}_${idx}`} level="body-xs">
                                                                {comp.composition_name} - {comp.power_uom_name}
                                                            </Typography>
                                                        ))}
                                                    </Box>
                                                ) : (
                                                    <Typography level="body-xs">No composition found</Typography>
                                                )
                                            }
                                            sx={{
                                                zIndex:9999999
                                            }}
                                        >
                                            <IconButton
                                                size="sm"
                                                variant="plain"
                                                sx={{ color: "#fff", minHeight: "unset", minWidth: "unset" }}
                                            >
                                                <InfoOutlinedIcon sx={iconSize_15px}/>
                                            </IconButton>
                                        </Tooltip>

                                        <IconButton
                                            size="sm"
                                            variant="plain"
                                            onClick={handleClose}
                                            sx={{ color: "#fff", minHeight: "unset", minWidth: "unset" }}
                                        >
                                            <CloseIcon fontSize="small" />
                                        </IconButton>
                                    </Box>
                                </Box>

                                <Sheet sx={{ maxHeight: 110, overflow: "auto", padding: '4px' }}>
                                    {isCompositionLoading ? (
                                        <Box sx={{ display: "flex", justifyContent: "center", p: 2 }}>
                                            <CircularProgress size="sm" />
                                        </Box>
                                    ) : matchItems.length === 0 ? (
                                        <Typography level="body-sm" sx={{ p: 1.5, textAlign: "center" }}>
                                            No composition found
                                        </Typography>
                                    ) : (
                                        <Table
                                            size="sm"
                                            sx={{
                                                ...CSSJoyTable2,
                                                tableLayout: "fixed",
                                                "& th, & td": {
                                                    whiteSpace: "normal",
                                                    wordBreak: "break-word",
                                                    overflowWrap: "break-word",
                                                    verticalAlign: "top",
                                                },
                                                "& td": {
                                                    height: "unset !important",
                                                    padding: "2px 4px",
                                                    fontSize: "11px",
                                                    lineHeight: 1.4,
                                                },
                                            }}
                                            borderAxis="both"
                                            stickyHeader
                                        >
                                            <thead>
                                                <tr>
                                                    <th style={{ width: 30, textAlign: "center" }}>Sl #</th>
                                                    <th>Item Name</th>
                                                    <th style={{ width: 60, textAlign: 'end' }}>Qty.</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {matchItems.map((item: any, index: number) => (
                                                    <tr key={`${item.item_id}_${index}`}>
                                                        <td style={{ textAlign: 'center' }}>{index + 1}</td>
                                                        <td>{item.item_name}</td>
                                                        <td style={{ textAlign: 'end' }}>{(Number(item.qty ?? 0)?.toFixed(2))}</td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </Table>
                                    )}
                                </Sheet>
                            </Card>

                            <FloatingArrow
                                ref={arrowRef}
                                context={context}
                                width={ARROW_WIDTH}
                                height={ARROW_HEIGHT}
                                fill="var(--joy-palette-primary-solidBg)"
                                style={{
                                    position: "absolute",
                                    left: middlewareData.arrow?.x ?? "",
                                    top: middlewareData.arrow?.y ?? "",
                                    zIndex: 1,
                                }}
                            />
                        </div>
                    </FloatingFocusManager>
                </FloatingPortal>
            )}
        </>
    );
};

export default Bms_billing_item_composition_floating;