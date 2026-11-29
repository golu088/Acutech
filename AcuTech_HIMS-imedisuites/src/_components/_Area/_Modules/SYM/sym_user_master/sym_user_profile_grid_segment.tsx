'use client';
import * as React from "react";
import { FormProvider, useForm } from "react-hook-form";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { Box, Chip, Grid, IconButton } from "@mui/joy";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import CheckboxRF from "@acutech_lib/CheckboxRF";
import { AgGridReact } from "ag-grid-react";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";
import { ColDef, ICellRendererParams, ValueGetterParams } from "ag-grid-community";
import { IWebPagePermission } from "@acutech_WEP_FORMS/SYM/sym_job_profiles_master/Isym_job_profiles_masterWEB";
import Sym_user_exclude_function_popup_segment from "./Sym_user_exclude_function_popup_segment";
import BlockOutlinedIcon from '@mui/icons-material/BlockOutlined';
import { Button, Tooltip } from "@mui/joy";
import { IExcludedFunctions, IModalUserDetails } from "./Isym_user_master";
import { IInsertUpdateUserDataFilterEP, IInsertUpdateUserExcludeFunEP } from "@acutech_WEP_FORMS/SYM/sym_users/Isym_usersWEB";
import { InsertUpdateUserDataFilterEP, InsertUpdateUserExcludeFunEP } from "@acutech_WEP_FORMS/SYM/sym_users/sym_usersWEB";
import { toast } from "react-toastify";
import SelectAG, { ISelectAGParams } from "@acutech_lib/CustomAgGridElements/SelectAG";
import SelectAGCellRender from "@acutech_lib/CustomAgGridElements/SelectAGCellRender";
import Sym_user_data_filter_modal_segment from "./Sym_user_data_filter_modal_segment";
import { IUser } from "@acutech_WEP_GLOBAL/SYM/sym_user_login_web_page_activityWEB/Isym_user_login_web_page_activityWEB";
import SettingsRoundedIcon from "@mui/icons-material/SettingsRounded";
import Sym_user_advanced_customize_modal_segment from "./Sym_user_advanced_customize_modal_segment";
import AutoFixHighRoundedIcon from "@mui/icons-material/AutoFixHighRounded";


const dataFilterOptions = [
    { value: "ALL", label: "ALL" },
    { value: "SELF", label: "SELF" },
    { value: "LIST", label: "LIST" },
];

const ExcludeFunctionRenderer = React.memo((props: any) => {
    const isDisabled = props.context?.updateProperties;
    const functions = props.data?.excluded_functions || [];

    if (!functions || functions.length === 0) {
        return null;
    }

    const includeCount = functions.filter((f: any) => f.apply_exclude === 'N').length;
    const excludeCount = functions.filter((f: any) => f.apply_exclude === 'Y').length;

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

const AdvancedCustomizeRenderer = React.memo((props: any) => {
    const isCustomized = props.data?.is_advanced_customized;
    const isDisabled = props.context?.updateProperties;

    console.log('isCustomized-', isCustomized);


    return (
        <Tooltip
            title={
                isCustomized
                    ? "This page was customized using Advanced options."
                    : "Advanced Customize"
            }
            arrow
        >
            <IconButton
                size="sm"
                variant={isCustomized ? "solid" : "plain"}
                color={isCustomized ? "success" : "neutral"}
                sx={{
                    pointerEvents: isDisabled ? "none" : "auto",
                    opacity: isDisabled ? 0.6 : 1,
                }} onClick={() => {
                    if (!isDisabled) {
                        props.context.openAdvancedPopup(props.data);
                    }
                }}

            >
                {isCustomized ? (
                    <AutoFixHighRoundedIcon fontSize="small" />
                ) : (
                    <SettingsRoundedIcon fontSize="small" />
                )}
            </IconButton>
        </Tooltip>
    );
});


const ColumnHeaderCheckbox = (props: any) => {
    const { api, column, displayName, context } = props;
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
        e.stopPropagation();
        if (isDisabled) return;
        const newValue = e.target.checked;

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
        <div
            style={{
                display: "flex",
                alignItems: "center",
                gap: 4,
                justifyContent: "center",
            }}
        >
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
            <span style={{ fontSize: 11 }}>{displayName}</span>
        </div>
    );
};

interface IProps {
    JobProfileWebpageList?: IWebPagePermission[];
    loading?: boolean;
    updateProperties?: boolean;
    userModalDetails?: IModalUserDetails;
    onHandleRefresh: () => void;
}

const Sym_user_profile_grid_segment = (
    {
        ref,
        userModalDetails,
        onHandleRefresh,
        ...props
    }: IProps & {
        ref: React.RefObject<unknown>;
    }
) => {
    const gridRef = React.useRef<AgGridReact>(null);

    const [rowData, setRowData] = React.useState<IWebPagePermission[]>([]);
    const [popupOpen, setPopupOpen] = React.useState(false);
    const [selectedRow, setSelectedRow] = React.useState<IWebPagePermission>();
    const [isLoading, setIsLoading] = React.useState<boolean>(false);
    const [dataFilterPopupOpen, setDataFilterPopupOpen] = React.useState(false);
    const [dataFilterType, setDataFilterType] = React.useState<"CREATE" | "UPDATE">("CREATE");
    const [advancedOpen, setAdvancedOpen] = React.useState(false);
    const [selectedAdvancedRow, setSelectedAdvancedRow] = React.useState<IWebPagePermission>();
    const previousValueRef = React.useRef<string>("");


    React.useEffect(() => {
        if (props?.JobProfileWebpageList && props?.JobProfileWebpageList?.length > 0) {
            setRowData(
                props?.JobProfileWebpageList?.map(row => ({
                    ...row,
                    created_by_data_filter: row.created_by_data_filter ?? "SELF",
                    updated_by_data_filter: row.updated_by_data_filter ?? "SELF",
                    created_by_data_filter_list: row.created_by_data_filter_list || [],
                    updated_by_data_filter_list: row.updated_by_data_filter_list || [],
                }))
            );
        }

    }, [props?.JobProfileWebpageList])

    console.log("rowData-", props?.JobProfileWebpageList);


    React.useImperativeHandle(ref, () => ({
        getData: async () => {
            return rowData;
        },
        clearAll: async () => {
            return setRowData([])
        }

    }), [rowData]);

    React.useEffect(() => {
        agGridRefresh();
    }, [props?.updateProperties]);

    const agGridRefresh = () => {
        if (gridRef.current?.api) {
            gridRef.current.api.refreshHeader();
            gridRef.current.api.refreshCells({ force: true });
        }
    }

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
            field: "sl_no",
            width: 40,
            valueGetter: (params: ValueGetterParams<unknown>) => params.node!.rowIndex! + 1,
        },
        {
            headerName: "Web Page Name",
            headerTooltip: "Web Page Name",
            minWidth: 210,
            maxWidth: 300,
            flex: 1,
            field: "web_page_name",
        },
        {
            headerName: "Add",
            headerTooltip: "Add",
            width: 55,
            minWidth: 55,
            flex: 1,
            field: "add_allowed",
            ...checkboxCol,
            headerClass: "ag-center-header",
            headerComponent: ColumnHeaderCheckbox,
        },
        {
            headerName: "Update",
            headerTooltip: "Update",
            width: 72,
            minWidth: 72,
            flex: 1,
            field: "update_allowed", ...checkboxCol,
            headerClass: "ag-center-header",
            headerComponent: ColumnHeaderCheckbox,

        },
        {
            headerName: "Print",
            headerTooltip: "Print",
            width: 60,
            minWidth: 60,
            flex: 1,
            field: "print_allowed", ...checkboxCol,
            headerClass: "ag-center-header",
            headerComponent: ColumnHeaderCheckbox,

        },
        {
            headerName: "Cancel",
            flex: 1,
            headerTooltip: "Cancel",
            width: 70,
            minWidth: 70,
            field: "cancel_allowed", ...checkboxCol,
            headerClass: "ag-center-header",
            headerComponent: ColumnHeaderCheckbox,
        },
        {
            flex: 1,
            headerName: "Delete",
            headerTooltip: "Delete",
            width: 70,
            minWidth: 70,
            field: "delete_allowed", ...checkboxCol,
            headerClass: "ag-center-header",
            headerComponent: ColumnHeaderCheckbox,
        },
        {
            headerName: "View",
            headerTooltip: "View",
            width: 60,
            minWidth: 60,
            field: "view_allowed", ...checkboxCol,
            headerClass: "ag-center-header",
            headerComponent: ColumnHeaderCheckbox,

        },
        {
            headerName: "Exclude",
            minWidth: 70,
            maxWidth: 70,

            field: "excluded_functions",
            cellRenderer: "ExcludeFunctionRenderer",
            cellStyle: {
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
            }
        },
        {
            headerName: "Advanced",
            headerTooltip: "Advanced Customize",
            minWidth: 70,
            maxWidth: 70,
            field: "is_advanced_customized",
            cellRenderer: AdvancedCustomizeRenderer,
            cellStyle: {
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
            }
        },
        {
            headerName: "Created By",
            headerTooltip: "Created By Data Filter",
            field: "created_by_data_filter",
            minWidth: 80,
            width: 80,
            editable: (params) => !params.context?.updateProperties,
            cellEditor: SelectAG,
            sortable: false,
            cellRenderer: SelectAGCellRender,
            cellStyle: { display: "flex", alignItems: "center", justifyContent: "center" },
            cellEditorParams: {
                children: dataFilterOptions
            },
            cellRendererParams: {
                default_value: "created_by_data_filter",
                labelSelector: "label",
                valueSelector: "value",
                onSelectionChanged: (value: string, params: ISelectAGParams) =>
                    handleDataFilterChange(value, params, "CREATE")
            }


        },

        {
            headerName: "Created By Data Filter List",
            field: "created_by_data_filter_list",
            minWidth: 160,
            editable: false,
            autoHeight: true,
            wrapText: true,
            cellRenderer: (params: any) => {
                if (!params.value || params.value.length === 0) return null;
                const isListMode = params.data?.created_by_data_filter === "LIST";
                const isEnabled = isListMode && !params.context.updateProperties;

                console.log('props?.updateProperties--', props?.updateProperties);

                return (
                    <Box
                        onClick={() => {
                            if (!isEnabled) return;

                            setSelectedRow(params.data);
                            setDataFilterType("CREATE");
                            setDataFilterPopupOpen(true);
                        }}
                        sx={{ display: "flex", gap: 0.5, flexWrap: "wrap", padding: "4px 0" }}>
                        {params?.value?.map((item: IUser, index: number) => (
                            <Tooltip key={index} title={item.user_display_name}>
                                <Chip
                                    key={index}
                                    size="sm"
                                >
                                    {item.user_name_new ?? item.user_name}
                                </Chip>
                            </Tooltip>
                        ))}
                    </Box>
                );
            }
        },

        {
            headerName: "Updated By",
            headerTooltip: "Updated By Data Filter",
            field: "updated_by_data_filter",
            minWidth: 80,
            width: 80,
            cellStyle: { display: "flex", alignItems: "center", justifyContent: "center" },
            editable: (params) => !params.context?.updateProperties,
            cellEditor: SelectAG,
            cellRenderer: SelectAGCellRender,
            cellEditorPopup: true,
            cellEditorParams: {
                children: dataFilterOptions
            },
            cellRendererParams: {
                default_value: "updated_by_data_filter",
                labelSelector: "label",
                valueSelector: "value",
                onSelectionChanged: (value: string, params: ISelectAGParams) =>
                    handleDataFilterChange(value, params, "UPDATE")
            },
        },

        {
            headerName: "Updated By Data Filter List",
            field: "updated_by_data_filter_list",
            minWidth: 160,
            editable: false,
            cellRenderer: (params: any) => {
                if (!params.value || params.value.length === 0) return null;
                const isListMode = params.data?.updated_by_data_filter === "LIST";
                const isEnabled = isListMode && !params.context.updateProperties;
                return (
                    <Box
                        onClick={() => {
                            if (!isEnabled) return;

                            setSelectedRow(params.data);
                            setDataFilterType("UPDATE");
                            setDataFilterPopupOpen(true);
                        }}
                        sx={{ display: "flex", gap: 0.5, flexWrap: "wrap", cursor: "pointer" }}>
                        {params.value.map((item: IUser, index: number) => (
                            <Tooltip key={index} title={item.user_display_name}>
                                <Chip
                                    key={index}
                                    size="sm"
                                >
                                    {item.user_name_new ?? item.user_name}
                                </Chip>
                            </Tooltip>
                        ))}
                    </Box>
                );
            }
        },

    ], [checkboxCol]);


    const handleDataFilterChange = async (
        value: string,
        params: ISelectAGParams,
        type: "CREATE" | "UPDATE"
    ) => {
        gridRef.current?.api.stopEditing();

        const row = params.data;

        if (value === "LIST") {
            setSelectedRow(row);
            setDataFilterType(type);
            setDataFilterPopupOpen(true);
            return;
        }

        try {
            const jsonPayload = {
                v_user_id: row.user_id,
                web_page_id: row.web_page_id,
                type,
                user_ids: null
            };

            const payload: IInsertUpdateUserDataFilterEP = {
                json_payload: JSON.stringify(jsonPayload),
                flag: value,
                status: true,
                language_id: null,
                location_id: null,
                installation_id: 1,
                org_id: 5,
                json_filter: null
            };

            const response = await InsertUpdateUserDataFilterEP(payload);

            if (response?.action === "success") {

                setRowData(prev =>
                    prev.map(r =>
                        r.web_page_id === row.web_page_id
                            ? {
                                ...r,
                                ...(type === "CREATE"
                                    ? { created_by_data_filter_list: [] }
                                    : { updated_by_data_filter_list: [] })
                            }
                            : r
                    )
                );
                toast.success(response?.title);
            } else {
                toast.error(response?.title);
            }

        } catch (error) {
            toast.error("Error while saving data filter.");
        }
    };

    const handleExcludeSubmit = async (updatedFunctions: IExcludedFunctions[]) => {
        if (updatedFunctions.length === 0 || !selectedRow) return setPopupOpen(false);

        try {
            setIsLoading(true);
            const payload: IInsertUpdateUserExcludeFunEP = {
                v_user_id: selectedRow.user_id,
                web_page_id: selectedRow.web_page_id ?? 0,
                json_exclude_details: JSON.stringify(updatedFunctions),
                status: true,
                language_id: null,
                location_id: null,
                installation_id: 1,
                org_id: 5,
                json_filter: null
            };

            const response = await InsertUpdateUserExcludeFunEP(payload);

            if (response?.action === "success") {
                onHandleRefresh();
                agGridRefresh();
                setPopupOpen(false);
            }
            toast[response?.action as "success"](response?.title);
        } catch (ex) {
            toast.error("An error occurred while updating exclude functions.");
        } finally {
            setIsLoading(false);
        }

    };


    const handleDataFilterSuccess = React.useCallback(
        (type: "CREATE" | "UPDATE", users: IUser[]) => {

            if (!selectedRow) return;

            setRowData(prev =>
                prev.map(row => {

                    if (row.web_page_id !== selectedRow.web_page_id)
                        return row;

                    if (type === "CREATE") {
                        return {
                            ...row,
                            created_by_data_filter_list: users
                        };
                    }

                    if (type === "UPDATE") {
                        return {
                            ...row,
                            updated_by_data_filter_list: users
                        };
                    }

                    return row;
                })
            );

            setDataFilterPopupOpen(false);
        },
        [selectedRow]
    );

    const onHandlePopupClose = React.useCallback(() => {

        if (!selectedRow) return;

        const list =
            dataFilterType === "CREATE"
                ? selectedRow.created_by_data_filter_list
                : selectedRow.updated_by_data_filter_list;
        if (!list || list.length === 0) {
            setRowData(prev =>
                prev.map(row =>
                    row.web_page_id === selectedRow.web_page_id
                        ? {
                            ...row,
                            ...(dataFilterType === "CREATE"
                                ? { created_by_data_filter: previousValueRef.current }
                                : { updated_by_data_filter: previousValueRef.current })
                        }
                        : row
                )
            );
        }
        setDataFilterPopupOpen(false);
    }, [selectedRow, dataFilterType]);

    const handleAdvancedSuccess = React.useCallback(() => {
        onHandleRefresh();
    }, []);

    const onUpdateBasicPermission = React.useCallback(
        (updatedRow: IWebPagePermission) => {

            setRowData(prev =>
                prev.map(row =>
                    row.web_page_id === updatedRow.web_page_id
                        ? {
                            ...row,
                            ...updatedRow
                        }
                        : row
                )
            );
            if (gridRef.current?.api) {
                gridRef.current.api.refreshCells({ force: true });
            }
        },
        []
    );

    return (
        <React.Fragment>
            <Grid container sx={{ ...containerSpacing2CSS, display: 'flex', justifyContent: 'flex-end' }}>

                <Grid xs={12}>
                    <Box
                        className="ag-theme-balham"
                        sx={{
                            height: "calc(100vh - 340px )",
                            '& .ag-root-wrapper': {
                                fontSize: '11px',
                                border: '1px solid #cfd4dc',
                            },
                            '& .ag-cell': {
                                fontSize: '11px',
                                borderRight: '1px solid #e0e0e0',
                                borderBottom: '1px solid #e0e0e0',
                                paddingLeft: '4px',
                                paddingRight: '4px',
                            },
                            '& .ag-cell:last-child': {
                                borderRight: 'none',
                            },

                            '& .ag-header-cell:last-child': {
                                borderRight: 'none',
                            },
                            '& .ag-header-cell': {
                                paddingLeft: '3px',
                                paddingRight: '5px',
                            },

                            '& .MuiSelect-button, & .MuiOption-root': {
                                display: 'flow',
                                textAlign: 'center',
                            }

                        }}
                    >
                        <AgGridReact
                            ref={gridRef}
                            rowData={rowData ?? []}
                            columnDefs={columnDefs}
                            gridOptions={{
                                theme: agGridThemeAT,

                            }}
                            rowSelection="single"
                            loading={props?.loading}
                            components={{
                                ExcludeFunctionRenderer,
                                AdvancedCustomizeRenderer
                            }}
                            context={{
                                openPopup: (row: any) => {
                                    setSelectedRow(row);
                                    setPopupOpen(true);
                                },
                                updateProperties: props?.updateProperties,
                                openAdvancedPopup: (row: any) => {
                                    setSelectedAdvancedRow(row);
                                    setAdvancedOpen(true);
                                },
                            }}
                            singleClickEdit={true}
                            onCellEditingStarted={(params) => {
                                if (
                                    params.colDef.field === "created_by_data_filter" ||
                                    params.colDef.field === "updated_by_data_filter"
                                ) {
                                    previousValueRef.current = params.value;
                                }
                            }}
                        />

                    </Box>
                </Grid>
            </Grid>
            <Sym_user_exclude_function_popup_segment
                open={popupOpen}
                onClose={() => setPopupOpen(false)}
                rowData={selectedRow?.excluded_functions || []}
                webPageName={selectedRow?.web_page_name}
                onSubmit={handleExcludeSubmit}
                isLoading={isLoading}
            />

            <Sym_user_data_filter_modal_segment
                open={dataFilterPopupOpen}
                type={dataFilterType}
                web_page_id={selectedRow?.web_page_id ?? 0}
                user_id={selectedRow?.user_id ?? 0}
                defaultUsers={dataFilterType === "CREATE" ? selectedRow?.created_by_data_filter_list || [] : selectedRow?.updated_by_data_filter_list || []}
                onClose={onHandlePopupClose}

                onSuccess={handleDataFilterSuccess}
                webPageName={selectedRow?.web_page_name}
                userModalDetails={userModalDetails}
            />

            <Sym_user_advanced_customize_modal_segment
                open={advancedOpen}
                onClose={() => setAdvancedOpen(false)}
                rowData={selectedAdvancedRow}
                onSuccess={handleAdvancedSuccess}
                onUpdateBasicPermission={onUpdateBasicPermission}
                userModalDetails={userModalDetails}
            />

        </React.Fragment>

    );
};

export default React.memo(Sym_user_profile_grid_segment);
Sym_user_profile_grid_segment.displayName = "Sym_user_profile_grid_segment"
