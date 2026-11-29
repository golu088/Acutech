"use client";
import * as React from "react";
import { FormProvider, useForm } from "react-hook-form";
import { Box, Button, Grid, Stack, Tooltip } from "@mui/joy";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import CheckboxRF from "@acutech_lib/CheckboxRF";
import UpdateButtonContainer from "@acutech_CONTAINTER/UpdateButtonContainer";
import { AgGridReact } from "ag-grid-react";
import { ColDef } from "ag-grid-community";
import { useQuery } from "@tanstack/react-query";
import {
    IGetUserWebPageSegmentsEP,
    IInsertUpdateUserWebPageSegments,
    ISegmentFunction,
    IWebPagePermission
} from "@acutech_WEP_FORMS/SYM/sym_job_profiles_master/Isym_job_profiles_masterWEB";
import { GetUserWebPageSegmentsEP, InsertUpdateUserWebPageSegmentsEP } from "@acutech_WEP_FORMS/SYM/sym_job_profiles_master/sym_job_profiles_masterWEB";
import Sym_user_segment_function_popup_segment from "./Sym_user_segment_function_popup_segment";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";
import { IModalUserDetails } from "./Isym_user_master";
import BlockOutlinedIcon from '@mui/icons-material/BlockOutlined';
import { IInsertUpdateUserSegmentExcludeFunEP } from "@acutech_WEP_FORMS/SYM/sym_users/Isym_usersWEB";
import { toast } from "react-toastify";
import { InsertUpdateUserSegmentExcludeFunEP } from "@acutech_WEP_FORMS/SYM/sym_users/sym_usersWEB";
import CommonFloatingConfirm from "@acutech_lib/CommonFloatingConfirm";

const ExcludeFunctionRenderer = React.memo((props: any) => {
    const isDisabled = props.context?.updateProperties;
    const functions = props.data?.segment_functions || [];

    if (!functions || functions.length === 0) {
        return null;
    }

    const includeCount = functions.filter((f: any) => f.is_exclude === false).length;
    const excludeCount = functions.filter((f: any) => f.is_exclude === true).length;

    const total = functions.length;

    const isAllInclude = total > 0 && excludeCount === 0;
    const isAllExclude = total > 0 && includeCount === 0;
    const isMixed = total > 0 && includeCount > 0 && excludeCount > 0;

    let sxStyle: any = {};
    let content: React.ReactNode = null;

    if (isAllInclude) {
        sxStyle = {
            backgroundColor: "#2e7d32",
            color: "#fff",
            "&:hover": { backgroundColor: "#1b5e20" }
        };

        content = <BlockOutlinedIcon sx={{ fontSize: '15px' }} />;
    }

    else if (isAllExclude) {
        sxStyle = {
            backgroundColor: "#c62828",
            color: "#fff",
            "&:hover": { backgroundColor: "#8e0000" }
        };

        content = <BlockOutlinedIcon sx={{ fontSize: '15px' }} />;
    }

    else if (isMixed) {
        sxStyle = {
            backgroundColor: "transparent",
            fontSize: 11,
            fontWeight: 600,
            padding: 0,
            minWidth: 60
        };

        content = (
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                <Box sx={{ color: "#2e7d32", fontWeight: "bold", minWidth: 25 }}>
                    {String(includeCount).padStart(2, "0")}
                </Box>
                <Box sx={{ color: "#9e9e9e" }}>
                    |
                </Box>
                <Box sx={{ color: "#c62828", fontWeight: "bold", minWidth: 25 }}>
                    {String(excludeCount).padStart(2, "0")}
                </Box>
            </Box>
        );
    }



    return (
        <Tooltip
            title={isDisabled ? "" : `Including: ${includeCount}, Excluding: ${excludeCount}`}
            arrow
            placement="left"
        >
            <Button
                size="sm"
                variant="plain"
                disabled={isDisabled}
                sx={{
                    minWidth: isMixed ? 140 : 32,
                    height: 22,
                    px: 1,
                    borderRadius: "sm",
                    color: 'white',
                    ...sxStyle
                }}
                onClick={() => props.context.openPopup(props.data)}
            >
                {content}
            </Button>
        </Tooltip>
    );
});


const ColumnHeaderCheckbox = (props: any) => {
    const { api, column, context } = props;
    const field = column.getColDef().field;
    const isDisabled = context?.updateProperties;
    const calculateState = () => {
        let total = 0;
        let checkedCount = 0;

        api.forEachNode((node: any) => {
            total++;
            if (node.data?.[field]) checkedCount++;
        });

        return {
            checked: total > 0 && checkedCount === total,
            indeterminate: checkedCount > 0 && checkedCount < total,
        };
    };

    const [state, setState] = React.useState(calculateState());

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newValue = e.target.checked;
        if (isDisabled) return;
        api.forEachNode((node: any) => {
            node.setDataValue(field, newValue);
        });

        setState({
            checked: newValue,
            indeterminate: false,
        });
    };

    React.useEffect(() => {
        const listener = () => {
            setState(calculateState());
        };

        api.addEventListener("rowDataUpdated", listener);
        api.addEventListener("cellValueChanged", listener);

        return () => {
            api.removeEventListener("rowDataUpdated", listener);
            api.removeEventListener("cellValueChanged", listener);
        };
    }, [api]);

    return (
        <div style={{
            display: "flex",
            alignItems: "center",
            gap: 4,
            justifyContent: "center",
        }}>
            <input
                type="checkbox"
                checked={state.checked}
                disabled={isDisabled}
                ref={(el) => {
                    if (el) el.indeterminate = state.indeterminate;
                }}
                onChange={handleChange}
                style={{
                    cursor: isDisabled ? "not-allowed" : "pointer",
                    transform: "scale(1.1)",
                }}
            />
            <span style={{ fontSize: 11 }}>{props.displayName}</span>
        </div>
    );
};

interface IProps {
    rowData?: IWebPagePermission;
    onSuccess: () => void;
    onUpdateBasicPermission: (data: IWebPagePermission) => void;
    onClose: () => void;
    web_page_id?: number;
    userModalDetails: IModalUserDetails | undefined;
}

const Sym_user_advanced_customize_content_segment = ({
    rowData,
    onSuccess,
    onUpdateBasicPermission,
    onClose,
    web_page_id,
    userModalDetails
}: IProps) => {

    const gridRef = React.useRef<AgGridReact>(null);

    const methods = useForm({
        mode: "onChange",
        defaultValues: {
            add_allowed: rowData?.add_allowed ?? false,
            update_allowed: rowData?.update_allowed ?? false,
            print_allowed: rowData?.print_allowed ?? false,
            cancel_allowed: rowData?.cancel_allowed ?? false,
            delete_allowed: rowData?.delete_allowed ?? false,
            view_allowed: rowData?.view_allowed ?? false,
        }
    });

    const [segmentRows, setSegmentRows] = React.useState<IGetUserWebPageSegmentsEP[]>([]);
    const [segmentFunPopupOpen, setSegmentFunPopupOpen] = React.useState(false);
    const [selectedSegment, setSelectedSegment] = React.useState<IGetUserWebPageSegmentsEP | null>(null);
    const [isLoading, setIsLoading] = React.useState<boolean>(false);
    const [hasAnyPermission, setHasAnyPermission] = React.useState(false);
    const [confirmOpen, setConfirmOpen] = React.useState(false);
    const [anchorEl, setAnchorEl] = React.useState<HTMLElement | null>(null);

    const { getValues, formState: { isValid } } = methods;

    const [updateProps, setUpdateProps] = React.useState({
        isDisable: true,
        isCancel: false,
        isEditing: false
    });

    const [segmentUpdateProps, setSegmentUpdateProps] = React.useState({
        isDisable: true,
        isCancel: false,
        isEditing: false
    });


    const handleDisableControl = (
        disabled?: boolean,
        isCancel?: boolean,
        isEditing?: boolean
    ) => {
        setUpdateProps({
            isDisable: disabled ?? true,
            isCancel: isCancel ?? false,
            isEditing: isEditing ?? false
        });
    };

    const handleSegmentDisableControl = (
        disabled?: boolean,
        isCancel?: boolean,
        isEditing?: boolean
    ) => {
        setSegmentUpdateProps({
            isDisable: disabled ?? true,
            isCancel: isCancel ?? false,
            isEditing: isEditing ?? false
        });
    };

    const {
        data: segmentList,
        isLoading: isSegmentListLoading,
        refetch: refetchSegmentList
    } = useQuery<IGetUserWebPageSegmentsEP[]>({
        queryKey: ['GetUserWebPageSegments', userModalDetails?.user_id, web_page_id],
        enabled: Number(userModalDetails?.user_id ?? 0) > 0 && Number(web_page_id ?? 0) > 0,
        refetchOnWindowFocus: false,
        queryFn: async () => {
            const res = await GetUserWebPageSegmentsEP(
                Number(web_page_id ?? 0),
                0,
                Number(userModalDetails?.user_id ?? 0),
                '',
                true,
                5,
                1,
                null
            );
            return res?.data ?? [];
        }
    });



    React.useEffect(() => {
        if (segmentList) {
            setSegmentRows(segmentList);
        }
    }, [segmentList]);

    const evaluatePermissions = React.useCallback(() => {
        if (!gridRef.current?.api) return;

        let foundTrue = false;

        gridRef.current.api.forEachNode((node) => {
            const data = node.data;
            if (
                data?.add_allowed ||
                data?.update_allowed ||
                data?.delete_allowed ||
                data?.cancel_allowed ||
                data?.print_allowed ||
                data?.view_allowed
            ) {
                foundTrue = true;
            }
        });

        setHasAnyPermission(foundTrue);
    }, []);


    React.useEffect(() => {
        evaluatePermissions();
    }, [segmentRows]);

    const checkboxCol = React.useMemo(
        () => ({
            editable: false,
            cellRenderer: (params: any) => {
                const field = params.colDef.field;
                const isDisabled = params.context?.updateProperties;
                const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
                    e.stopPropagation();
                    if (isDisabled) return;
                    params.node.setDataValue(field, e.target.checked);
                };

                return (
                    <div
                        style={{
                            width: "100%",
                            height: "100%",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                        }}
                    >
                        <input
                            type="checkbox"
                            checked={!!params.value}
                            onChange={handleChange}
                            disabled={isDisabled}
                            style={{
                                cursor: isDisabled ? "not-allowed" : "pointer",
                                transform: "scale(1.1)",

                            }}
                        />
                    </div>
                );
            },
            cellStyle: { textAlign: "center" },
        }),
        []
    );


    const columnDefs = React.useMemo<ColDef[]>(() => [

        {
            headerName: "Sl#",
            width: 60,
            valueGetter: (params) => params.node!.rowIndex! + 1
        },
        {
            headerName: "Segment",
            field: "segment_title",
            flex: 1,
            minWidth: 200
        },
        {
            headerName: "Add",
            field: "add_allowed",
            width: 70,
            headerComponent: ColumnHeaderCheckbox,
            ...checkboxCol,
            headerClass: "ag-center-header"
        },
        {
            headerName: "Update",
            field: "update_allowed",
            width: 80,
            headerComponent: ColumnHeaderCheckbox,
            ...checkboxCol,
            headerClass: "ag-center-header"
        },
        {
            headerName: "Delete",
            field: "delete_allowed",
            width: 80,
            headerComponent: ColumnHeaderCheckbox,
            ...checkboxCol,
            headerClass: "ag-center-header"
        },
        {
            headerName: "Cancel",
            field: "cancel_allowed",
            width: 80,
            headerComponent: ColumnHeaderCheckbox,
            ...checkboxCol,
            headerClass: "ag-center-header"
        },
        {
            headerName: "Print",
            field: "print_allowed",
            width: 70,
            headerComponent: ColumnHeaderCheckbox,
            ...checkboxCol,
            headerClass: "ag-center-header"
        },
        {
            headerName: "View",
            field: "view_allowed",
            width: 70,
            headerComponent: ColumnHeaderCheckbox,
            ...checkboxCol,
            headerClass: "ag-center-header"
        },
        {
            headerName: "Exclude",
            minWidth: 70,
            maxWidth: 70,

            field: "segment_functions",
            cellRenderer: "ExcludeFunctionRenderer",
            cellStyle: {
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
            }
        }

    ], [segmentUpdateProps, checkboxCol]);


    React.useEffect(() => {
        agGridRefresh();
    }, [segmentUpdateProps]);

    const agGridRefresh = () => {
        if (gridRef.current?.api) {
            gridRef.current.api.refreshHeader();
            gridRef.current.api.refreshCells({ force: true });
            evaluatePermissions();
        }
    }

    const handleUpdate = () => {

        const formData = getValues();

        const updatedRow: IWebPagePermission = {
            ...rowData,
            ...formData,
            is_advanced_customize: true
        } as IWebPagePermission;

        onUpdateBasicPermission(updatedRow);
        onClose();
    };

    const handleExcludeSubmit = async (updatedFunctions: ISegmentFunction[]) => {

        if (updatedFunctions.length === 0 || !rowData) {
            return;
        }

        try {
            setIsLoading(true);
            const payload: IInsertUpdateUserSegmentExcludeFunEP = {
                web_page_segment_id: selectedSegment?.web_page_segment_id ?? 0,
                job_profile_master_id: rowData?.job_profile_master_id ?? 0,
                sym_user_profile_form_id: rowData?.sym_user_profile_form_id ?? 0,
                v_user_id: userModalDetails?.user_id ?? 0,
                web_page_id: web_page_id ?? 0,
                json_exclude_details: JSON.stringify(updatedFunctions),
                user_id: 0,
                language_id: null,
                status: true,
                location_id: null,
                installation_id: 1,
                org_id: 5,
                json_filter: null,

            };


            const response = await InsertUpdateUserSegmentExcludeFunEP(payload);

            if (response?.action === "success") {
                refetchSegmentList();
                agGridRefresh();
                onSuccess();
                setSegmentFunPopupOpen(false);
            }
            toast[response?.action as "success"](response?.title);
        } catch (ex) {
            toast.error("An error occurred while updating exclude functions.");
        } finally {
            setIsLoading(false);
        }

    };

    const onHandleUpdateSegmentPermission = React.useCallback(async () => {

        try {
            setIsLoading(true);

            const updatedRows: IGetUserWebPageSegmentsEP[] = [];
            gridRef.current?.api.forEachNode((node) => {
                updatedRows.push(node.data);
            });

            setSegmentRows(updatedRows);

            const payload: IInsertUpdateUserWebPageSegments = {
                v_user_id: userModalDetails?.user_id ?? 0,
                web_page_id: web_page_id ?? 0,
                web_page_segment_id: selectedSegment?.web_page_segment_id ?? 0,
                job_profile_master_id: rowData?.job_profile_master_id ?? 0,
                sym_user_profile_form_id: rowData?.sym_user_profile_form_id ?? 0,
                json_segment_data: JSON.stringify(updatedRows),
                flag: "",
                status: false,
                installation_id: 1,
                org_id: 5,
                json_filter: ""
            }

            const response = await InsertUpdateUserWebPageSegmentsEP(payload);

            if (response?.action === "success") {
                refetchSegmentList();
                agGridRefresh();
                onSuccess();
                setSegmentUpdateProps({
                    isDisable: true,
                    isCancel: false,
                    isEditing: false
                });
            }
            toast[response?.action as "success"](response?.title);
        } catch (ex) {
            toast.error("Something went wrong.");
        } finally {
            setIsLoading(false);
        }

    }, [])


    const handleResetToDefault = async () => {
        if (!gridRef.current?.api) return;

        try {
            setIsLoading(true);

            const updatedRows: IGetUserWebPageSegmentsEP[] = [];
            gridRef.current?.api.forEachNode((node) => {
                updatedRows.push(node.data);
            });

            setSegmentRows(updatedRows);

            const payload: IInsertUpdateUserWebPageSegments = {
                v_user_id: userModalDetails?.user_id ?? 0,
                web_page_id: web_page_id ?? 0,
                web_page_segment_id: selectedSegment?.web_page_segment_id ?? 0,
                job_profile_master_id: rowData?.job_profile_master_id ?? 0,
                sym_user_profile_form_id: rowData?.sym_user_profile_form_id ?? 0,
                json_segment_data: JSON.stringify(updatedRows),
                flag: "RESET_TO_DEFAULT",
                status: false,
                installation_id: 1,
                org_id: 5,
                json_filter: ""
            }

            const response = await InsertUpdateUserWebPageSegmentsEP(payload);

            if (response?.action === "success") {
                refetchSegmentList();
                agGridRefresh();
                onSuccess();
                setSegmentUpdateProps({
                    isDisable: true,
                    isCancel: false,
                    isEditing: false
                });
            }
            toast[response?.action as "success"](response?.title);
        } catch (ex) {
            toast.error("Something went wrong.");
        } finally {
            setIsLoading(false);
        }

        setConfirmOpen(false);
        evaluatePermissions();
    };

    return (
        <FormProvider {...methods}>
            <Stack spacing={1} sx={{ mt: 1 }}>

                <LayoutSet1
                    title={`Basic Permission - ${rowData?.web_page_name ?? ""}`}
                    toolbar={
                        <UpdateButtonContainer
                            id={rowData?.web_page_id ?? 0}
                            handleOnSubheaderButtonClick={(flag) => {
                                if (flag === "UPDATE") handleUpdate();
                            }}
                            P_ButtonSet={{
                                isUpdateVisible: true,
                                isEditVisible: true,
                                isCancelVisible: true,
                            }}
                            is_Disable={handleDisableControl}
                            is_Valid={{
                                valid: isValid,
                                action: "success"
                            }}

                        />
                    }
                >
                    <Grid container spacing={1} sx={{ p: 1 }}>
                        <Grid xs={6} sm={4} md={2}><CheckboxRF name="add_allowed" label="Add" disabled={updateProps.isDisable} /></Grid>
                        <Grid xs={6} sm={4} md={2}><CheckboxRF name="update_allowed" label="Update" disabled={updateProps.isDisable} /></Grid>
                        <Grid xs={6} sm={4} md={2}><CheckboxRF name="print_allowed" label="Print" disabled={updateProps.isDisable} /></Grid>
                        <Grid xs={6} sm={4} md={2}><CheckboxRF name="cancel_allowed" label="Cancel" disabled={updateProps.isDisable} /></Grid>
                        <Grid xs={6} sm={4} md={2}><CheckboxRF name="delete_allowed" label="Delete" disabled={updateProps.isDisable} /></Grid>
                        <Grid xs={6} sm={4} md={2}><CheckboxRF name="view_allowed" label="View" disabled={updateProps.isDisable} /></Grid>
                    </Grid>
                </LayoutSet1>


                <LayoutSet1 title="Segment Permission"
                    toolbar={
                        <Stack direction="row" spacing={1} alignItems="center">

                            {hasAnyPermission && (
                                <Tooltip title="Reset all permissions to default">
                                    <Button
                                        size="sm"
                                        color="danger"
                                        variant="soft"
                                        disabled={segmentUpdateProps.isDisable}
                                        onClick={(e) => {
                                            setAnchorEl(e.currentTarget);
                                            setConfirmOpen(true);
                                        }}
                                    >
                                        Reset To Default
                                    </Button>
                                </Tooltip>
                            )}

                            <UpdateButtonContainer
                                id={rowData?.web_page_id ?? 0}
                                handleOnSubheaderButtonClick={(flag) => {
                                    if (flag === "UPDATE") {
                                        onHandleUpdateSegmentPermission();
                                    }
                                }}
                                P_ButtonSet={{
                                    isUpdateVisible: true,
                                    isEditVisible: true,
                                    isCancelVisible: true,
                                    isUpdateLoading: isLoading
                                }}
                                is_Disable={handleSegmentDisableControl}
                                is_Valid={{
                                    valid: true,
                                    action: "success"
                                }}
                            />

                        </Stack>
                    }
                >
                    <Box className="ag-theme-balham"
                        sx={{
                            height: 300,
                        }}>
                        <AgGridReact
                            ref={gridRef}
                            rowData={segmentRows ?? []}
                            columnDefs={columnDefs}
                            loading={isSegmentListLoading}
                            gridOptions={{
                                theme: agGridThemeAT,
                            }}
                            rowSelection="single"
                            stopEditingWhenCellsLoseFocus
                            onCellValueChanged={() => {
                                evaluatePermissions();
                            }}
                            context={{
                                updateProperties: segmentUpdateProps.isDisable,
                                openPopup: (row: any) => {
                                    setSegmentFunPopupOpen(true);
                                    setSelectedSegment(row);
                                },
                            }}
                            components={{
                                ExcludeFunctionRenderer,
                            }}

                        />
                    </Box>
                </LayoutSet1>

            </Stack>

            <Sym_user_segment_function_popup_segment
                open={segmentFunPopupOpen}
                onClose={() => {
                    setSegmentFunPopupOpen(false);
                    setSelectedSegment(null);
                }}
                segment={selectedSegment}
                onSubmit={handleExcludeSubmit}
                isLoading={isLoading}
            />

            <CommonFloatingConfirm
                open={confirmOpen}
                anchorEl={anchorEl}
                message="This will remove all customized segment permissions and restore the default configuration. This action cannot be undone. Do you want to continue?"
                onCancel={() => setConfirmOpen(false)}
                onConfirm={handleResetToDefault}
                variant="error"
            />

        </FormProvider>
    );
};

export default React.memo(Sym_user_advanced_customize_content_segment);