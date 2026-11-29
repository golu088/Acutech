import {
  containerSpacing2CSS,
  headerStackFluid1CSS,
} from "@acutech_appearance/customStyle";
import ActionContainer from "@acutech_CONTAINTER/ActionContainer";
import ButtonContainer, {
  buttonCodes,
} from "@acutech_CONTAINTER/ButtonContainer";
import NavigatorContainer from "@acutech_CONTAINTER/NavigatorContainer";
import { Divider, Grid, Stack } from "@mui/joy";
import * as React from "react";
import Sym_referral_to_seg, {
  IRreferralToDefault,
} from "./sym_referral_to_seg";
import Sym_referral_to_location_seg, {
  IRefferralLocationDefault,
} from "./sym_referral_to_location_seg";
import Sym_referral_to_navigator from "./sym_referral_to_navigator";
import Sym_referral_to_location_navigator from "./sym_referral_to_location_navigator";
import { v4 as uuidv4 } from "uuid";
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import { useQuery } from "@tanstack/react-query";
import { CustomPageLoadError } from "@acutech_utils/uErrors/CustomPageLoadError";
import Loader1 from "../../../../_Layouts/Loader1";
import { IReferralToFormTabs } from "./ISym_referral_to_sec";
import Sym_referral_to_location_items_segment, {
  IListData,
} from "./sym_referral_to_location_items_segment";
interface IReferralRef {
  getData(): {
    isValidated: boolean;
    param: IRreferralToDefault;
  };
  clearAll(): boolean;
}
interface IReferralLocationRef {
  getData(): {
    param: IRefferralLocationDefault[];
  };
  clearAll(): boolean;
}
interface IReferralLocationItems {
  getData(): IListData[];
}
interface IProps {
  referral_to_id: number | null;
  referral_to_location_id: number | null;
}
const Sym_referral_to_sec = (props: IProps) => {
  const referralRef = React.useRef<IReferralRef>(null);
  const referralToLocationItems = React.useRef<IReferralLocationItems>(null);
  const referralLocationRef = React.useRef<IReferralLocationRef>(null);
  const referral_to_id = props?.referral_to_id;
  const referral_to_location_id = props?.referral_to_location_id;
  console.log("vData>>", referral_to_location_id);

  const handleOnSave = async () => {
    const itemData = await referralToLocationItems?.current?.getData();
    const referralData = await referralRef?.current?.getData();
    const referralLocationData = await referralLocationRef?.current?.getData();
    console.log("itemData", itemData);

    // if (!referralData?.isValidated) {
    //     return
    // }

    // if (referralLocationData?.param?.length === 0) {
    //     toast.error("first add location !")
    //     return
    // }

    const vReferral = referralData?.param;
    const vReferralLocation = referralLocationData?.param;
    const mergedData = {
      referral_to_reference_id: uuidv4(),
      ...vReferral,
      referral_to_location: vReferralLocation,
    };
    const locationData = locationList?.map((x) => ({
      ...x,
      referral_to_location_id: 0,
      referral_to_id: 0,
      referral_to_reference_id: mergedData?.referral_to_reference_id,
    }));
    const jsonObj = {
      flag_for: "string",
      json_referred_by_master: JSON.stringify(mergedData),
      json_referral_to_location: JSON.stringify(locationData),
      json_referral_to_locations_items: JSON.stringify(itemData),
    };
    console.log("mergeData", jsonObj);
  };

  const handleOnSubheaderButtonClick = async (
    flag: buttonCodes,
    value: string,
  ) => {
    if (flag === "SAVE") {
      handleOnSave();
    } else if (flag === "NEW") {
      window.history.replaceState(null, "", window.location.pathname);
      referralRef?.current?.clearAll();
      referralLocationRef?.current?.clearAll();
      setEditIndex(null);
    }
  };

  const [locationList, setLocationList] = React.useState<
    IRefferralLocationDefault[]
  >([]);
  const [editIndex, setEditIndex] = React.useState<number | null>(null);
  const CB_LOCATION_LIST = React.useCallback(
    (lData: React.SetStateAction<IRefferralLocationDefault[]>) => {
      setLocationList(lData);
    },
    [locationList],
  );
  console.log("locationList", locationList);
  const {
    isLoading: isFormLoading,
    error: formError,
    data: formData,
    isFetching: isFormFetching,
    isError: isFormError,
    isRefetching: isFormRefetching,
    refetch,
  } = useQuery({
    queryKey: ["referralToKey"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let res = await GetUserFormRuleEP("sym_referral_to");

      if (res) {
        return res.data[0];
      } else {
        return {};
      }
    },
  });
  if (isFormError) {
    throw new CustomPageLoadError(
      "SERVER_ERROR",
      "E0001",
      "SupplierForm",
      "Sym_referral_to_sec",
      null,
      "System error message",
      "Custom",
      "Oh no! Something went wrong.",
    );
  }
  const segmentColValues: IReferralToFormTabs | undefined =
    React.useMemo(() => {
      const segmentValues: IReferralToFormTabs = {};

      if (!isFormError && formData) {
        for (const [key, value] of Object.entries(formData)) {
          if (Array.isArray(value)) {
            for (const f_tabs of value) {
              segmentValues[
                f_tabs.tab_internal_control_id as unknown as "tab_referral_to"
              ] = f_tabs;

              for (const c_tabs of Object.entries(f_tabs)) {
                var ccl = new Map();
                if (Array.isArray(c_tabs[1])) {
                  for (const f_ccl of c_tabs[1]) {
                    ccl.set(f_ccl.column_internal_control_id, f_ccl);
                  }
                  if (segmentValues) {
                    segmentValues[
                      f_tabs?.tab_internal_control_id as unknown as "tab_referral_to"
                    ]!.columns = Object.fromEntries(ccl);
                  }
                }
              }
            }
          }
        }

        return {
          ...(segmentValues as IReferralToFormTabs),
          column_form_rule_id: formData?.column_form_rule_id as Number,
          form_name: formData?.form_name as string,
          display_name: formData?.display_name as string,
        } as IReferralToFormTabs;
      }
    }, [formData]);
  if (isFormLoading === true && isFormError === false) {
    return (
      <Loader1
        msg={isFormLoading === true ? "Loading..." : "Checking.."}
      ></Loader1>
    );
  }

  return (
    <Stack sx={{ flexDirection: "column", gap: "12px" }}>
      <Stack sx={{ display: "flex", flexDirection: "row", gap: "12px" }}>
        <Stack spacing={1.5}>
          <Stack>
            <ActionContainer renderFilters={undefined} renderMain={undefined}>
              <Stack about="actionstack" sx={headerStackFluid1CSS}>
                <ButtonContainer
                  P_ButtonSet={{ isNewVisible: true, isSaveVisible: true }}
                  handleOnSubheaderButtonClick={handleOnSubheaderButtonClick}
                ></ButtonContainer>
              </Stack>
            </ActionContainer>
          </Stack>
          <Stack>
            <Grid container sx={{ ...containerSpacing2CSS }}>
              {segmentColValues?.tab_referral_to?.tab_visibility && (
                <Grid xs={12}>
                  <Sym_referral_to_seg
                    ref={referralRef}
                    referral_to_id={referral_to_id}
                    tab_referral_to={segmentColValues?.tab_referral_to}
                  />
                </Grid>
              )}
              {segmentColValues?.tab_referral_to_location?.tab_visibility && (
                <Grid xs={12}>
                  <Sym_referral_to_location_seg
                    ref={referralLocationRef}
                    referral_to_id={referral_to_id}
                    referral_to_location_id={referral_to_location_id}
                    editIndex={editIndex}
                    setEditIndex={setEditIndex}
                    tab_referral_to_location={
                      segmentColValues?.tab_referral_to_location
                    }
                    CB_LOCATION_LIST={CB_LOCATION_LIST}
                  />
                </Grid>
              )}
              {referral_to_location_id !== 0 &&
                referral_to_location_id !== null &&
                referral_to_location_id !== undefined && (
                  <Grid xs={12}>
                    <Sym_referral_to_location_items_segment
                      ref={referralToLocationItems}
                      referral_to_location_id={referral_to_location_id}
                    />
                  </Grid>
                )}
            </Grid>
          </Stack>
        </Stack>
        {/* <NavigatorContainer>
                    <Sym_referral_to_navigator />
                </NavigatorContainer> */}
        <NavigatorContainer>
          <Grid
            xs={12}
            container
            sx={{
              flexDirection: "column",
              justifyContent: "space-between",
              width: "100%",
              margin: 0,
              alignItems: "center",
            }}
          >
            <Grid
              xs={12}
              sx={{
                height: "44.5%",
                width: "100%",
                position: "absolute",
                top: 0,
              }}
            >
              <Sym_referral_to_navigator />
            </Grid>

            <Grid
              xs={12}
              sx={{
                height: "55.5%",
                width: "100%",
                position: "absolute",
                bottom: 0,
              }}
            >
              <Divider sx={{ my: "3px", height: "1px" }}></Divider>
              <Sym_referral_to_location_navigator
                referral_to_id={referral_to_id}
                locationList={locationList}
                setEditIndex={setEditIndex}
              />
            </Grid>
          </Grid>
        </NavigatorContainer>
      </Stack>
    </Stack>
  );
};
export default React.memo(Sym_referral_to_sec);
