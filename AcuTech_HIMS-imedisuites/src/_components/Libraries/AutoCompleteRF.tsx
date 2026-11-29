//@ts-nocheck

/*
 * @Author: Sandeep Kumar 
 * @Date: 2023-10-03 17:11:46 
 * @Last Modified by: Pradum Kumar
 * @Last Modified time: 2026-03-17 15:43:12
 */

import * as React from "react";
import { Autocomplete, CircularProgress, FormControl, FormLabel, Tooltip, Typography } from "@mui/joy";
import { Controller, useFormContext } from "react-hook-form";
import { AxiosCore } from "../../_webEndPoints/Base/baseEndPoints";
import ListboxComponent, { IVirtualProps } from "./ListboxComponent";

function useDebounce(value, delay = 400) {
    const [debounced, setDebounced] = React.useState(value);
    React.useEffect(() => {
        const handler = setTimeout(() => setDebounced(value), delay);
        return () => clearTimeout(handler);
    }, [value, delay]);
    return debounced;
}

const AutoCompleteRF = <TOptionType extends unknown>({
    optionList,
    getOptionLabel,
    filterOptions,
    defaultValue,
    name,
    renderOption,
    ApiPath,
    apiFn,
    autoComplete,
    freeSolo,
    includeInputInList,
    filterSelectedOptions,
    isOptionEqualToValue,
    multiple,
    sx,
    label,
    eleAutoCompleteRef,
    inputVal,
    onInputChange,
    endDecorator,
    startDecorator,
    autoFocus,
    openOnFocus,
    autoHighlight,
    renderTags,
    disabled,
    getOptionDisabled,
    helperText,
    error,
    rules,
    isRequired,
    isVirtualization = false,
    itemSize,
    itemStyle,
    groupBy,
    renderGroup,
    slotProps,
    onBlur,
    autoSelect,
    about,
    placeholder,
    title,
    dependency,
    pLoading,
    pInputKey,
    limitTags = undefined
}: any) => {
    const { control, getValues } = useFormContext();
    console.log("ATTT", getValues());
    console.log("ATTT dependency", dependency?.key, dependency?.index)
    const [options, setOptions] = React.useState<[]>(optionList || []);
    const [loading, setLoading] = React.useState(false);
    const [inputValue, setInputValue] = React.useState(inputVal || "");
    const [eventType, setEventType] = React.useState("");

    const debouncedValue = useDebounce(inputValue, 400);
    console.log("debouncedValuoptionse", options);

    React.useEffect(() => {
        let active = true;
        if (!ApiPath && !apiFn) return;
        if (eventType === "click" || eventType === "keydown") return;
        if (debouncedValue === "") {
            setOptions(optionList || []);
            return;
        }

        setLoading(true);
        let finalPath = apiFn ? apiFn() : ApiPath;
        let inputKey = pInputKey ?? "SearchText";
        finalPath += finalPath?.includes("?")
            ? `&${inputKey}=${debouncedValue}`
            : `?${inputKey}=${debouncedValue}`;

        AxiosCore.get(finalPath)
            .then((results) => {
                if (!active) return;
                let data = results?.data?.data || results?.data || [];
                if (typeof data === "string") data = JSON.parse(data);

                if (Array.isArray(data)) {
                    setOptions(data);
                }

            })
            .finally(() => setLoading(false));

        return () => {
            active = false;
        };
    }, [debouncedValue, ApiPath, apiFn]);


    React.useEffect(() => {
        if (optionList && Array.isArray(optionList)) {
            setOptions(optionList);
        }
    }, [optionList]);

    const handleInputChange = React.useCallback(
        (event, newInputValue) => {
            setInputValue(newInputValue);
            setEventType(event?.type);
            if (onInputChange) onInputChange(event, newInputValue);
        },
        [onInputChange]
    );

    const computedSx = React.useMemo(
        () => ({
            borderColor:
                isRequired && error
                    ? "var(--joy-palette-danger-outlinedBorder)"
                    : isRequired
                        ? "#f0d1bc"
                        : undefined,
            background: isRequired ? "#fff3def0" : undefined,
            "--Input-paddingInline": "0.3rem",
            "--ListItem-minHeight": "1.50rem",
            ...sx,
        }),
        [isRequired, error, sx]
    );

    return (
        <Controller
            name={name}
            control={control}
            defaultValue={defaultValue}
            rules={rules}
            render={({ field, fieldState }) => (
                <FormControl
                    size="sm"
                    sx={{ "--FormLabel-margin": "0 0 0.0rem 0" }}
                    error={Boolean(error || fieldState.error)}
                >
                    {label && (
                        <FormLabel>
                            {label}
                            {isRequired && (
                                <Typography
                                    component="span"
                                    sx={{ color: "var(--FormLabel-asteriskColor)", ml: 0.5, lineHeight: "0.75" }}
                                > *
                                </Typography>
                            )}
                        </FormLabel>
                    )}

                    <Tooltip
                        arrow
                        title={fieldState.error?.message || title}
                        color={fieldState.error ? "danger" : "neutral"}
                        placement="top"
                        variant="soft"
                    >
                        <Autocomplete
                            {...field}
                            about={about}
                            size="sm"
                            placeholder={placeholder}
                            sx={computedSx}
                            autoSelect={autoSelect}
                            disabled={disabled}
                            autoComplete={autoComplete}
                            limitTags={limitTags }
                            freeSolo={freeSolo}
                            includeInputInList={includeInputInList}
                            filterSelectedOptions={filterSelectedOptions}
                            loading={loading || pLoading}
                            autoFocus={autoFocus}
                            autoHighlight={autoHighlight}
                            openOnFocus={openOnFocus}
                            options={options}
                            multiple={multiple}
                            getOptionLabel={getOptionLabel}
                            endDecorator={
                                (loading || pLoading) ? <CircularProgress size="sm"
                                    sx={{
                                        "--CircularProgress-size": "14px"
                                    }}
                                /> : endDecorator
                            }
                            // loadingText="Loading..."
                            noOptionsText={(loading || pLoading) ? "Loading..." : "No options"}
                            startDecorator={startDecorator}
                            renderTags={renderTags}
                            isOptionEqualToValue={isOptionEqualToValue}
                            filterOptions={filterOptions}
                            getOptionDisabled={getOptionDisabled}
                            value={field.value}
                            inputValue={inputValue}
                            onInputChange={handleInputChange}
                            onChange={(_, newValue) => field.onChange(newValue)}
                            onBlur={onBlur}
                            disableListWrap={isVirtualization}
                            slots={{
                                listbox: isVirtualization ? ListboxComponent : undefined,
                            }}
                            slotProps={{
                                input: {
                                    ref: (el: HTMLInputElement) => {
                                        field.ref(el);
                                        if (eleAutoCompleteRef) eleAutoCompleteRef.current = el;
                                    },
                                },
                                listbox: {
                                    item_size: isVirtualization ? itemSize : undefined,
                                },
                                clearIndicator: { sx: { order: 1 } },
                                endDecorator: { sx: { order: 2 } },
                                ...slotProps,
                            }}
                            renderOption={(propsss, option) => {
                                if (!renderOption) return;
                                if (isVirtualization) {
                                    const virtualProps: IVirtualProps = {
                                        options: option,
                                        style: itemStyle,
                                        props: propsss,
                                        renderOption: renderOption(propsss, option),
                                    };
                                    return virtualProps as unknown as React.ReactNode;
                                }
                                return renderOption(propsss, option);
                            }}
                            groupBy={groupBy}
                            renderGroup={renderGroup}
                        />
                    </Tooltip>
                </FormControl>
            )}
        />
    );
};

export default AutoCompleteRF;
AutoCompleteRF.displayName = "AutoCompleteRF";