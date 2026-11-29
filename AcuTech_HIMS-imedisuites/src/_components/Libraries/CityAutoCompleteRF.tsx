//@ts-nocheck

import * as React from "react";
import {
  Autocomplete,
  AutocompleteOption,
  createFilterOptions,
  FormControl,
  FormHelperText,
  FormLabel,
  ListItemDecorator,
} from "@mui/joy";
import { Controller, useFormContext } from "react-hook-form";
import { AxiosCore } from "../../_webEndPoints/Base/baseEndPoints";
import ListboxComponent, { IVirtualProps } from "./ListboxComponent";
import { GetCitiesEP } from "@acutech_WEP_GLOBAL/SYM/sym_citiesWEB/sym_citiesWEB";
import { useQuery } from "@tanstack/react-query";
import { Add } from "@mui/icons-material";

interface AutocompleteProps<TOptionType> {
  optionList?: TOptionType[];

  district_id?: any;
  state_id?: any;
  onChange?: (value: TOptionType | string | null) => void;
  filterOptions?;
  defaultValue?: TOptionType | string;
  name: string;

  getValueLabel?;
  ApiPath?: string;
  apiFn?: () => string;
  autoComplete?: boolean;
  freeSolo?: boolean;
  includeInputInList?: boolean;
  filterSelectedOptions?: boolean;
  isOptionEqualToValue?: (option: TOptionType, value: TOptionType) => boolean;
  multiple?: boolean;
  sx?: any;
  label?: string;
  eleAutoCompleteRef?: React.Ref<any>;
  inputVal?: string;
  onInputChange?: (event: React.SyntheticEvent, value: string) => void;
  endDecorator?: React.ReactNode;
  startDecorator?: React.ReactNode;
  autoFocus?: boolean;
  openOnFocus?: boolean;
  autoHighlight?: boolean;
  renderTags?: any;
  disabled?: boolean;
  getOptionDisabled?: (option: TOptionType) => boolean;
  rules?: any;
  tabIndex?: number;
  isRequired?: boolean;
  isVirtualization?: boolean;
  itemSize?: number;
  itemStyle?: React.CSSProperties;
  groupBy?: (option: TOptionType) => string;
  renderGroup?: any;
  slotProps?: any;
  onBlur?: () => void;
  autoSelect?: boolean;
  about?: string;
  placeholder?: string;
  helperText?: string;
  error?: boolean;
}
interface ICityData {
  inputValue?: string;
  city_name: string;
  city_id?: number;
}
const filter = createFilterOptions<ICityData>();
const CityAutoCompleteRF = <ICityData extends unknown>({
  state_id,
  district_id,
  optionList,
  onChange: ignored,
  filterOptions,
  defaultValue,
  name,
  getValueLabel,
  ApiPath,
  apiFn,
  autoComplete,
  freeSolo = false,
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
  tabIndex,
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
}: AutocompleteProps<TOptionType>) => {
  const { control } = useFormContext();

  const [value, setValue] = React.useState<{
    city_name: string;
    city_id?: number;
  }>(null);
  const [inputValue, setInputValue] = React.useState("");
  const [options, setOptions] = React.useState<[]>([]);
  const [loading, setLoading] = React.useState<boolean>(false);
  const [eventType, setEventType] = React.useState("");

  React.useEffect(() => {
    if (optionList) {
      setOptions(optionList);
    }
  }, [optionList]);

  React.useEffect(() => {
    if (inputVal) {
      setInputValue(inputVal);
    }
  }, [inputVal]);

  React.useEffect(() => {
    let active = true;
    if (eventType !== "click" && eventType !== "keydown") {
      if (apiFn) {
        ApiPath = apiFn();
      }
      if (ApiPath) {
        if (inputValue === "") {
          setOptions(value ? [value] : []);
          return;
        }
        setLoading(true);
        let url = ApiPath.includes("?")
          ? `${ApiPath}&SearchText=${inputValue}`
          : `${ApiPath}?SearchText=${inputValue}`;

        AxiosCore.get(url).then((results) => {
          if (active) {
            let newOptions: readonly TOptionType[] = value ? [value] : [];

            const data = results?.data?.data || results?.data;
            const parsed = typeof data === "string" ? JSON.parse(data) : data;

            setOptions([...newOptions, ...parsed]);
            setLoading(false);
          }
        });
      }
    }
    return () => {
      active = false;
    };
  }, [value, ApiPath, inputValue]);

  console.log("district_id", district_id);
  const { data: citiesList } = useQuery({
    queryKey: ["commonCitiesList", district_id],
    refetchOnWindowFocus: false,
    enabled: district_id > 0,
    queryFn: async () =>
      await GetCitiesEP(Number(district_id), Number(state_id), true, 5, 1),
  });
  console.log("ddl_address_type_id----1", citiesList);
  return (
    <Controller
      control={control}
      name={name}
      defaultValue={defaultValue ?? ""}
      rules={rules}
      render={({ field, fieldState }) => (
        <FormControl
          size="sm"
          sx={{ "--FormLabel-margin": "0 0 0.0rem 0" }}
          error={error || Boolean(fieldState.error)}
        >
          <FormLabel>{label}</FormLabel>
          <Autocomplete<TOptionType>
            about={about}
            size="sm"
            placeholder={placeholder}
            sx={sx}
            autoSelect={autoSelect}
            disabled={disabled}
            autoComplete={autoComplete}
            freeSolo={true}
            selectOnFocus
            clearOnBlur
            handleHomeEndKeys
            includeInputInList={includeInputInList}
            filterSelectedOptions={filterSelectedOptions}
            loading={loading}
            autoFocus={autoFocus}
            autoHighlight={autoHighlight}
            openOnFocus={openOnFocus}
            options={citiesList?.data ?? []}
            multiple={multiple}
            getOptionLabel={(option) => {
              if (typeof option === "string") {
                return option;
              }

              if (option.inputValue) {
                return option.inputValue;
              }

              return option.city_name;
            }}
            endDecorator={endDecorator}
            startDecorator={startDecorator}
            renderTags={renderTags}
            // value={value}
            isOptionEqualToValue={isOptionEqualToValue}
            onChange={(event, newValue) => {
              if (typeof newValue === "string") {
                field.onChange({ city_name: newValue, city_id: 0 });
              } else if (newValue && newValue.inputValue) {
                field.onChange({ city_name: newValue.inputValue, city_id: 0 });
              } else {
                field.onChange(newValue);
              }
            }}
            onInputChange={(event, newInputValue) => {
              if (onInputChange) {
                onInputChange(event, newInputValue);
              } else {
                setInputValue(newInputValue);
                setEventType(event?.type);
              }
            }}
            inputValue={inputVal ?? inputValue}
            value={field.value ?? ""}
            filterOptions={(options, params) => {
              const filtered = filter(options, params);

              const { inputValue } = params;

              const isExisting = options.some(
                (option) => inputValue === option.city_name
              );
              if (inputValue !== "" && !isExisting) {
                filtered.push({
                  inputValue,
                  city_name: `Add "${inputValue}"`,
                });
              }

              return filtered;
            }}
            getOptionDisabled={getOptionDisabled}
            disableListWrap={isVirtualization}
            slots={{
              listbox: isVirtualization ? ListboxComponent : undefined,
            }}
            slotProps={{
              input: { ref: eleAutoCompleteRef },
              listbox: isVirtualization ? { item_size: itemSize } : undefined,
              clearIndicator: { sx: { order: 1 } },
              endDecorator: { sx: { order: 2 } },
              ...slotProps,
            }}
            renderOption={(props, option) => (
              <AutocompleteOption {...props}>
                {option.city_name?.startsWith('Add "') && (
                  <ListItemDecorator>
                    <Add />
                  </ListItemDecorator>
                )}
                {option.city_name}
              </AutocompleteOption>
            )}
            groupBy={groupBy}
            renderGroup={renderGroup}
            onBlur={onBlur}
          />
          {fieldState.error && (
            <FormHelperText>
              {fieldState.error?.message || helperText}
            </FormHelperText>
          )}
        </FormControl>
      )}
    />
  );
};

export default CityAutoCompleteRF;
