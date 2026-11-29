"use client";
import {
  Button,
  DialogTitle,
  Divider,
  Grid,
  Modal,
  ModalDialog,
  Stack,
} from "@mui/joy";
import * as React from "react";
import { buttonCodes } from "../../../../_Layouts/CommonSubheaderButton1";
import {
  containerSpacing1CSS,
  containerSpacing2CSS,
  headerStackFluid1CSS,
} from "@acutech_appearance/customStyle";
import Bms_item_price_list_entry_form_segment from "./bms_item_price_list_entry_form_segment";
import Bms_item_price_list_setup_segment from "./bms_item_price_list_setup_segment";
import { SxProps } from "@mui/joy/styles/types";
import CloseIcon from "@mui/icons-material/Close";
import {
  INavRef,
  IPFData,
  IPLLoadings,
  IPSetData,
  IPriceListFormTabs,
  IPriceSetupform,
  IPriceform,
  ISegIds,
} from "./Ibms_item_price_list_entry_form";
import { toast } from "react-toastify";
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import { useQuery } from "@tanstack/react-query";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import {
  GetPriceNameListDetailsEP,
  InsertUpdatePriceListEP,
} from "@acutech_WEP_MASTER/BMS/bms_price_listsWEB/bms_price_listsWEB";
import ActionContainer from "../../../_Containers/ActionContainer";
import ButtonContainer from "../../../_Containers/ButtonContainer";
import Loader1 from "../../../../_Layouts/Loader1";
import { v4 as uuidv4 } from "uuid";
import ReplayIcon from "@mui/icons-material/Replay";
import NavigatorContainer from "../../../_Containers/NavigatorContainer";
import Bms_item_price_list_navigator_sgm from "./bms_item_price_list_navigator_sgm";
import { ErrorBoundary } from "react-error-boundary";
import { CustomPageLoadError } from "@acutech_utils/uErrors/CustomPageLoadError";
import Bms_item_price_list_copy_btn_popup_seg from "./bms_item_price_list_copy_btn_popup_seg";
import { AllCommunityModule, ModuleRegistry } from "ag-grid-community";
import { IPermissionData } from "@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/Isym_user_permissionsWEB";
import LayoutSet1 from "@acutech_LAYOUTS/LayoutSet1";
ModuleRegistry.registerModules([AllCommunityModule]);
interface IIds {
  flag: string | null;
  priceListId: number;
}
interface IProps {
  userPermission: IPermissionData | undefined;
  price_list_id?: number | null;
}

const Bms_item_price_list_entry_form_section = (props: IProps) => {
  console.log("qwedsxc", props.price_list_id);
  const [sectionProperty, setSectionProperties] = React.useState<IPLLoadings>({
    isNewLoading: false,
    isSavingLoading: false,
    sectionKey: uuidv4(),
  });
  const priceformRef = React.useRef<IPriceform>(null);
  const priceSetupRef = React.useRef<IPriceSetupform>(null);
  const navRef = React.useRef<INavRef>(null);
  const [updatePriceListId, setUpdatePriceListId] = React.useState<number>(0);
  const [pricelistIds, setPriceListIds] = React.useState<ISegIds>({
    price_list_reference_id: "",
    price_list_id: null,
  });

  React.useEffect(() => {
    if (props.price_list_id && props.price_list_id !== null) {
      setUpdatePriceListId(Number(props.price_list_id));
      facilityGridRefetch();
    }
  }, [props.price_list_id]);
  const [updateIds, setUpdateIds] = React.useState({
    price_list_id: Number(updatePriceListId),
    price_org_assignment_id: 0,
  });

  const onHandleItemClick = React.useCallback((price_list_id: number) => {
    setUpdatePriceListId(price_list_id);
    facilityGridRefetch();
  }, []);

  const {
    data: formHeadersData,
    isLoading: isFormmLoading,
    isFetched: listFetch,
    isRefetching: isListFetching,
    refetch: refetchList,
  } = useQuery({
    enabled: Number(updatePriceListId) > 0,
    queryKey: ["listFormData", Number(updatePriceListId)],
    queryFn: async () => {
      return await GetPriceNameListDetailsEP(
        null,
        updatePriceListId,
        true,
        0,
        null,
        0,
        1,
        5,
        0,
        null,
      );
    },
  });
  const [isModelOpen, setModelOpen] = React.useState<boolean>(false);
  const [clearCheck, setClearCheck] = React.useState(false);
  const clearAll = async () => {
    setSectionProperties((prev) => ({ ...prev, isNewLoading: true }));
    setUpdatePriceListId(0);
    setPriceListIds({
      price_list_reference_id: "",
      price_list_id: null,
    });
    await Promise.all([
      priceformRef.current?.crearAll(),
      priceSetupRef.current?.crearAll(),
    ]);
    setUpdateIds({
      price_list_id: 0,
      price_org_assignment_id: 0,
    });
    window.history.replaceState(null, "", window.location.pathname);
    facilityGridRefetch();
    setSectionProperties((prev) => ({ ...prev, isNewLoading: false }));
  };
  const {
    data: priceFormData,
    isError: isPriceFormError,
    isFetching: isFormFetching,
    isRefetching: isFormRefetching,
    isLoading: isFormLoading,
  } = useQuery({
    queryKey: ["priceListDetails"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let res = await GetUserFormRuleEP("bms_price_list_master");
      if (res) {
        return res.data[0];
      } else {
        return {};
      }
    },
  });

  if (isPriceFormError) {
    throw new CustomPageLoadError(
      "SERVER_ERROR",
      "E0001",
      "ItemPriceListEntryFormDataQuery",
      "bms_item_price_list_entry_form_section",
      null,
      "System error message",
      "Custom",
      "Oh no! Something went wrong.",
    );
    // throw new Error();
  }
  console.log("updateIds", updateIds);
  const segmentColValues: IPriceListFormTabs | undefined = React.useMemo(() => {
    const segmentValues: IPriceListFormTabs = {};
    if (!isPriceFormError && priceFormData) {
      for (const [, value] of Object.entries(priceFormData)) {
        if (Array.isArray(value)) {
          for (const f_tabs of value) {
            segmentValues[
              f_tabs.tab_internal_control_id as unknown as "tab_price_list_entry_form"
            ] = f_tabs;
            for (const c_tabs of Object.entries(f_tabs)) {
              let ccl = new Map();
              if (Array.isArray(c_tabs[1])) {
                for (const f_ccl of c_tabs[1]) {
                  ccl.set(f_ccl.column_internal_control_id, f_ccl);
                }
                if (segmentValues) {
                  segmentValues[
                    f_tabs?.tab_internal_control_id as unknown as "tab_price_list_entry_form"
                  ]!.columns = Object.fromEntries(ccl);
                }
              }
            }
          }
        }
      }
      return {
        ...(segmentValues as IPriceListFormTabs),
        column_form_rule_id: priceFormData?.column_form_rule_id as Number,
        form_name: priceFormData?.form_name as string,
        display_name: priceFormData?.display_name as string,
      } as IPriceListFormTabs;
    }
  }, [priceFormData]);

  const priceListRefIdCallback = React.useCallback(
    (priceListReferenceId: string, priceListId: number | null) => {
      setPriceListIds({
        price_list_reference_id: priceListReferenceId,
        price_list_id: priceListId,
      });
    },
    [],
  );

  const facilityGridRefetch = async () => {
    await priceSetupRef?.current?.refresh();
    await priceSetupRef?.current?.refreshpopup();
  };
  const navigatorRefetch = async () => {
    await navRef?.current?.refresh();
  };
  React.useEffect(() => {
    setUpdateIds({
      price_list_id: formHeadersData?.data
        ? formHeadersData?.data[0].price_list_id
        : 0,
      price_org_assignment_id: formHeadersData?.data
        ? formHeadersData?.data[0].price_org_assignment_id
        : 0,
    });
  }, [formHeadersData]);
  React.useEffect(() => {
    if (formHeadersData) {
      setClearCheck(false);
    }
  }, [formHeadersData]);

  const handleRefetch = async () => {
    await refetchList();
    refetchList();
  };

  const handleOnClick = async () => {
    setSectionProperties((prev) => ({
      ...prev,
      isSavingLoading: true,
    }));

    let formData = (await priceformRef?.current?.getData()) as IPFData;
    if (
      formData === undefined ||
      formData === null ||
      formData.isValidated === false
    ) {
      setSectionProperties((prev) => ({
        ...prev,
        isSavingLoading: false,
      }));
      return;
    }
    let gridData = (await priceSetupRef?.current?.getData()) as IPSetData;
    console.log("gridData", gridData);
    if (gridData === undefined || gridData === null) {
      setSectionProperties((prev) => ({
        ...prev,
        isSavingLoading: false,
      }));
      return;
    }
    const request = {
      flag_for: "",
      json_bms_price_list: JSON.stringify([formData.param]),
      json_bms_item_price_lists: JSON.stringify(gridData.param.selectedData),
      web_page_url: window.location.pathname.substring(1),
      status: true,
      user_id: 0,
      session_id: "",
      language_id: 0,
      location_id: 1,
      installation_id: 0,
      org_id: 5,
      json_filter: "",
    };
    try {
      let res = await InsertUpdatePriceListEP(request);
      toast[res.action as "success"](res?.title);
      navigatorRefetch();
      if (res.data?.price_list_id) {
        setUpdatePriceListId(res.data?.price_list_id);
        if (res.data?.price_org_assignment_id) {
          setUpdateIds({
            price_list_id: res?.data?.price_list_id,
            price_org_assignment_id: res?.data?.price_org_assignment_id,
          });
        } else {
          await refetchList();
        }
      }
      if (res.data?.price_list_id > 0) {
        const newUrl = `/BMS/bms_item_price_list_entry_form?price_list_id=${res.data?.price_list_id}`;
        window.history.replaceState(null, "", newUrl);
      }
      facilityGridRefetch();
    } catch (error) {
      toast.error("something went wrong");
    } finally {
      setSectionProperties((prev) => ({
        ...prev,
        isSavingLoading: false,
      }));
    }
  };
  function handleOnSubheaderButtonClick(
    flag: buttonCodes,
    value: string,
  ): void {
    if (flag === "SAVE") {
      handleOnClick();
    } else if (flag === "NEW") {
      clearAll();
      setClearCheck(true);
      facilityGridRefetch();
    }
  }
  const getPermission = React.useMemo(() => {
    return {
      add_allowed: props?.userPermission?.add_allowed ?? false,
      update_allowed: props?.userPermission?.update_allowed ?? false,
      delete_allowed: props?.userPermission?.delete_allowed ?? false,
      print_allowed_allowed: props?.userPermission?.print_allowed ?? false,
    };
  }, [props?.userPermission]);
  const handleMode = () => {
    setModelOpen(true);
  };
  const tRef = React.useRef<null>(null);
  const previewChild = (
    <Grid
      container
      sx={containerSpacing2CSS}
      direction="row"
      justifyContent="flex-end"
      alignItems="flex-end"
    >
      <Grid sm={12} xs={12} md={12}>
        {segmentColValues?.tab_copy_price_list?.tab_visibility && (
          <Bms_item_price_list_copy_btn_popup_seg
            ref={tRef}
            tab_copy_price_list={segmentColValues?.tab_copy_price_list}
          />
        )}
      </Grid>
      {segmentColValues?.tab_copy_price_list?.columns?.btn_close
        ?.column_visibility && (
        <Grid xs={6}>
          <Stack>
            <Button
              title={
                segmentColValues?.tab_copy_price_list?.columns?.btn_close
                  ?.column_tool_tip ?? ""
              }
              onClick={() => setModelOpen(false)}
              variant="soft"
              color="danger"
              startDecorator={<CloseIcon fontSize="small" />}
            >
              {
                segmentColValues?.tab_copy_price_list?.columns?.btn_close
                  ?.column_display_name_1
              }
            </Button>
          </Stack>
        </Grid>
      )}
      {segmentColValues?.tab_copy_price_list?.columns?.btn_copy
        ?.column_visibility && (
        <Grid xs={6}>
          <Stack>
            <Button
              // onClick={onSubmitClick}
              variant="solid"
              color="primary"
              title={
                segmentColValues?.tab_copy_price_list?.columns?.btn_copy
                  ?.column_tool_tip ?? ""
              }
              startDecorator={<ContentCopyIcon fontSize="small" />}
            >
              {
                segmentColValues?.tab_copy_price_list?.columns?.btn_copy
                  ?.column_display_name_1
              }
            </Button>
          </Stack>
        </Grid>
      )}
    </Grid>
  );

  const tab_price_list_details = segmentColValues?.tab_price_list_entry_form;
  console.log(
    "qqqq",
    segmentColValues?.tab_item_price_list_setup?.tab_sequence_no,
  );
  const gridItemCSS: SxProps = {
    display: "flex",
  };
  if (isFormLoading === true && isPriceFormError === false) {
    return (
      <Loader1
        msg={isFormLoading === true ? "Loading..." : "Checking.."}
      ></Loader1>
    );
  }
  return (
    <React.Fragment>
      {isPriceFormError ? (
        <Button
          sx={{ alignSelf: "center", my: 1, mx: 1 }}
          startDecorator={<ReplayIcon></ReplayIcon>}
          variant="soft"
          loading={isFormLoading || isFormFetching || isFormRefetching}
          color="warning"
          onClick={() => {
            setSectionProperties((prev) => ({ ...prev, sectionKey: uuidv4() }));
          }}
        >
          Reload
        </Button>
      ) : (
        <Stack sx={{ flexDirection: "row", gap: "12px" }}>
          <ErrorBoundary fallback={<div>Something went wrong...!</div>}>
            <Stack sx={{ flexDirection: "column", gap: "12px" }}>
              <ActionContainer renderFilters={undefined} renderMain={undefined}>
                <Stack about="actionstack" sx={headerStackFluid1CSS}>
                  <ButtonContainer
                    P_ButtonSet={{
                      isNewVisible: true,
                      isNewLoading: sectionProperty.isNewLoading,
                      isSaveVisible:
                        getPermission?.add_allowed && updatePriceListId === 0,
                      isSaveLoading: sectionProperty.isSavingLoading,
                    }}
                    handleOnSubheaderButtonClick={handleOnSubheaderButtonClick}
                  >
                    <Button
                      onClick={handleMode}
                      startDecorator={<ContentCopyIcon fontSize="small" />}
                    >
                      Copy
                    </Button>
                  </ButtonContainer>
                </Stack>
              </ActionContainer>
              <Grid container sx={{ ...containerSpacing1CSS }}>
                {segmentColValues?.tab_price_list_entry_form
                  ?.tab_visibility && (
                  <Grid
                    xs={12}
                    sm={12}
                    md={12}
                    sx={{
                      order:
                        segmentColValues?.tab_price_list_entry_form
                          .tab_sequence_no,
                    }}
                  >
                    <Bms_item_price_list_entry_form_segment
                      isListFetching={isFormmLoading}
                      isFormmLoading={isListFetching}
                      ref={priceformRef}
                      tab_priceList_details={
                        segmentColValues?.tab_price_list_entry_form
                      }
                      formHeadersData={
                        formHeadersData?.data
                          ? formHeadersData?.data[0]
                          : undefined
                      }
                      priceListRefIdCallback={priceListRefIdCallback}
                      updateIds={updateIds}
                      updatePriceListId={updatePriceListId}
                      handleRefetch={handleRefetch}
                    ></Bms_item_price_list_entry_form_segment>
                  </Grid>
                )}
                {segmentColValues?.tab_item_price_list_setup
                  ?.tab_visibility && (
                  <Grid
                    xs={12}
                    sm={12}
                    md={12}
                    sx={{
                      order:
                        segmentColValues?.tab_item_price_list_setup
                          ?.tab_sequence_no,
                    }}
                  >
                    <Bms_item_price_list_setup_segment
                      handleRefetch={handleRefetch}
                      updatePriceListId={updatePriceListId}
                      priceformRef={priceformRef}
                      ref={priceSetupRef}
                      tab_item_price_list_filter_details={
                        segmentColValues?.tab_item_price_list_setup
                      }
                      tab_setup_price_details_templete={
                        segmentColValues?.tab_item_setup_price_templete
                      }
                      tab_item_setup_price={
                        segmentColValues?.tab_item_setup_price
                      }
                      price_list_id={updatePriceListId}
                      pricelistIds={pricelistIds}
                      isFormmLoading={isListFetching}
                      tab_setup_entry_form_details={
                        segmentColValues?.tab_item_setup_entry_form
                      }
                    ></Bms_item_price_list_setup_segment>
                  </Grid>
                )}
              </Grid>
            </Stack>
          </ErrorBoundary>
          <NavigatorContainer>
            <ErrorBoundary fallback={<div>Something went wrong...!</div>}>
              <Bms_item_price_list_navigator_sgm
                onHandleItemClick={onHandleItemClick}
                ref={navRef}
                clearCheck={clearCheck}
                price_list_id={updatePriceListId}
              />
            </ErrorBoundary>
          </NavigatorContainer>
        </Stack>
      )}
      <Modal
        open={isModelOpen}
        slotProps={{
          root: {
            id: "modal_play",
          },
        }}
      >
        <ModalDialog
          size="md"
          layout="center"
          sx={{
            paddingTop: 0,
            paddingBlockEnd: 1,
          }}
        >
          <LayoutSet1
            title={segmentColValues?.tab_copy_price_list?.tab_display_name_1}
          >
            <Divider />
            {previewChild}{" "}
          </LayoutSet1>
        </ModalDialog>
      </Modal>
    </React.Fragment>
  );
};
export default React.memo(Bms_item_price_list_entry_form_section);
Bms_item_price_list_entry_form_section.displayName =
  "Bms_item_price_list_entry_form_section";
