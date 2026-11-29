import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import { AutocompleteOption, AutocompleteRenderGroupParams, Box, CircularProgress, Stack, styled, Typography } from "@mui/joy";
import React from "react";
import { FormProvider, useForm } from "react-hook-form";
import { IShipmentItemWithUom } from "./Ipus_item_shipment_form";
import AutoCompleteRF from "@acutech_lib/AutoCompleteRF";
import { useShipmentItems } from "./dexie_hooks/useShipmentItems";
import { IDepartment } from "@acutech_WEP_GLOBAL/SYM/sym_departmentsWEB/Isym_departmentsWEB";
import { IDepartmentGroup } from "@acutech_modules/DMS/dms_component_master/Idms_components_master";
import { vsCheckAutoComplete } from "@acutech_utils/validationSchema";
import Fuse from "fuse.js";
import { vGlobalAPIPath } from "@acutech_WEP/Base/baseEndPoints";
const GroupItems = styled("ul")({
    padding: 0,
});
interface IDefaultValue {
    atc_billing_items: IShipmentItemWithUom | null;
}
const defaultValue: IDefaultValue = {
    atc_billing_items: null,
};
interface IProps {
    department: IDepartment;
    // departmentGroup: IDepartmentGroup | undefined;
    isBillingItemsLoading?: boolean,
    tabIndex?: number;
    isItemLoading: boolean;
      itemWatch: (data: IShipmentItemWithUom | null) => void;

}
const Pus_item_shipment_from_item_search_sgm = ({
    ref,
    //departmentGroup,
    department,
    isBillingItemsLoading,
    tabIndex,
    isItemLoading,
    itemWatch
}: IProps & {
    ref: React.RefObject<unknown>;
}) => {
    const useShipmentItem = useShipmentItems();
    const [suggestions, setSuggestions] = React.useState<IShipmentItemWithUom[]>([]);
    const [inputValue, setInputValue] = React.useState<string>("");
    const [isGrouping, setIsGrouping] = React.useState(false);
    const atcRef = React.useRef<HTMLInputElement | null>(null);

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

    



    const itemData = React.useMemo(() => {
        return useShipmentItem?.getShipmentItems;
    }, [useShipmentItem?.getShipmentItems])

    console.log("useShipmentItem",itemData)
    const billingItemWatch = watch("atc_billing_items");

    const getOptions: IShipmentItemWithUom[] = React.useMemo(() => {
        //setSuggestions([]);

        debugger;



        let filtedItem: IShipmentItemWithUom[] = [];

        // if (!department?.department_id) {
        //     filtedItem = itemData?.filter((item: IShipmentItemWithUom) => item.department_group_code !== "Consultation") ?? [];
        // }
        if (department?.department_id) {
            filtedItem =
                itemData && itemData.length > 0
                    ? itemData?.filter(
                        (x: IShipmentItemWithUom) =>
                            x.department_id === department?.department_id && x.item_name?.trim()
                    )
                    : [];
        }

        let finalItemList: IShipmentItemWithUom[] = filtedItem;







        return finalItemList;
    }, [
        department,
        itemData
    ]);
    const keys = ["item_name"];

    const fuseOptions = {
        keys: keys,
    };

    const fuseInstance = React.useMemo(() => {
        const index = Fuse.createIndex(keys, getOptions);
        return new Fuse(getOptions, fuseOptions, index);
    }, [getOptions]);

    const handleInputChange = (
        event: React.SyntheticEvent<Element, Event>,
        value: string
    ) => {
        setInputValue(value);

        if (value === "") {
            setSuggestions(getOptions);


        } else {
            const results = fuseInstance.search(value).slice(0, 12);
            setSuggestions(results?.map((result) => result.item));


        }
    };


    React.useEffect(() => {
        if (getOptions && getOptions?.length > 0) {
            setSuggestions(getOptions);
        } else {
            setSuggestions([]);
        }
    }, [getOptions, isBillingItemsLoading]);

      React.useEffect(() => {
        itemWatch(billingItemWatch);
      }, [billingItemWatch]);

    return (
        <FormProvider {...formMethods}>
            <Stack spacing={0.1}>
                <Stack
                    sx={{
                        flexDirection: "row",
                        justifyContent: "space-between",
                        alignItems: "center",

                    }}
                >
                    <FormLabelAT>{"Item"}</FormLabelAT>

                    <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                        {billingItemWatch?.hsn_code && (
                            <FormLabelAT
                                sx={{
                                    fontWeight: 500,
                                    color: "text.secondary",
                                    marginRight: "6px",
                                }}
                            >
                                HSN: {billingItemWatch.hsn_code}
                            </FormLabelAT>
                        )}

                    </Box>
                </Stack>
                <AutoCompleteRF<IShipmentItemWithUom>
                    mt={0.5}
                    name="atc_billing_items"
                    isVirtualization={isGrouping !== true}
                    pInputKey={"search_key"}
                    pLoading={isBillingItemsLoading}
                    rules={{ ...vsCheckAutoComplete("Item", true) }}
                    isRequired={true}
                    tabIndex={tabIndex}
                    eleAutoCompleteRef={atcRef}
                    onInputChange={handleInputChange}
                    optionList={suggestions ?? []}
                    apiFn={
                        (getOptions?.length ?? 0) === 0 && isBillingItemsLoading ? () => {
                            return `${vGlobalAPIPath}/v1/IMS/ims_items/GetAllBillingItemsWithUom?department_id=${department?.department_id ?? 0
                                }&status=true&org_id=5&installation_id=1&flag=SHIPMENT`;
                        }
                            : undefined
                    }

                    groupBy={
                        isGrouping
                            ? (option: IShipmentItemWithUom) =>
                                option.is_Recommended === true
                                    ? "Recommended"
                                    : "Items"
                            : undefined
                    }
                    renderGroup={(params: AutocompleteRenderGroupParams) => {
                        return (
                            <li key={params.key}>
                                <Typography
                                    level="title-sm"
                                    variant="soft"
                                    sx={{
                                        position: "sticky",
                                        top: "-1px",
                                        padding: "4px 10px",
                                        color: "var(--Main-Header-Background)",
                                        fontWeight: "bold",
                                        fontSize: "13px",
                                        textTransform: "capitalize",
                                        zIndex: 1,
                                    }}
                                >
                                    {params?.group}
                                </Typography>



                                <GroupItems>{params?.children}</GroupItems>
                            </li>
                        )
                    }}

                    getOptionLabel={(option: IShipmentItemWithUom) =>
                        `${option.item_name}`
                    }

                    isOptionEqualToValue={(
                        option: IShipmentItemWithUom,
                        value: IShipmentItemWithUom
                    ) => option.item_name === value.item_name && option.item_id === value.item_id}
                    itemStyle={{
                        whiteSpace: "nowrap",
                    }}
                    inputVal={inputValue}
                    filterOptions={(options: IShipmentItemWithUom[]) => options}
                    // renderOption={(propss: any, option: IShipmentItemWithUom) => (
                    //   <div>{option.item_name}</div>
                    // )}

                    renderOption={(propss: any, option: IShipmentItemWithUom) => (
                        isGrouping ? (
                            <AutocompleteOption {...propss} key={option.item_id}>
                                {option.item_name}
                            </AutocompleteOption>) : (
                            <div>{option.item_name}</div>
                        )
                    )}

                    endDecorator={
                        isItemLoading ? (
                            <CircularProgress
                                size="sm"
                                sx={{ "--CircularProgress-size": "16px" }}
                            ></CircularProgress>
                        ) : (
                            undefined
                        )
                    }
                    defaultValue={null}
                ></AutoCompleteRF>
            </Stack>

            {/* {segmentProperties?.isMultipleItemPopupOpen && (
        <Bms_bill_multi_item_entry_popup_sgm
          onHandleModalClose={() => {
            onHandlePopupOpenClose(false);
          }}
          onHandleSaveClick={onHandleSaveClick}
          tab_multiple_entry={tab_multiple_entry}
        ></Bms_bill_multi_item_entry_popup_sgm>
      )} */}
        </FormProvider>
    );

}




export default React.memo(Pus_item_shipment_from_item_search_sgm);
Pus_item_shipment_from_item_search_sgm.displayName = "Bms_billingPus_item_shipment_from_item_search_sgm_item_search_sgm";