"use client";
import * as React from "react";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import {
  Alert,
  AutocompleteOption,
  AutocompleteRenderGroupParams, Box,
  Button,
  Checkbox,
  CircularProgress,
  Divider,
  Grid,
  IconButton,
  Sheet,
  Stack,
  styled,
  Table,
  Tooltip,
  Typography
} from "@mui/joy";
import { v4 as uuidv4 } from "uuid";
import ViewInArIcon from "@mui/icons-material/ViewInAr";
import { Backdrop } from "@mui/material";
import SaveIcon from "@mui/icons-material/Save";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import {
  containerSpacing2CSS, CSSSubTiltle1, CSSTableHeader1,
  CSSTiltle1
} from "@acutech_appearance/customStyle";
import AutoCompleteRF from "@acutech_lib/AutoCompleteRF";
import { FormProvider, useFieldArray, useForm, useWatch } from "react-hook-form";
import DateTimePickerRF from "@acutech_lib/DateTimePickerRF";
import "@acutech_appearance/responsive_tabel.css";
import EditIcon from "@mui/icons-material/Edit";
import ClearAllIcon from "@mui/icons-material/ClearAll";
import Bms_multiple_revoke_floating_seg from "./bms_multiple_revoke_floating_seg";
import {
  IFloadingRefs,
  IIdentifiedLabTabDetails,
  IItemDetailsTabDetails,
  IUnidentifiedLabTabDetails,
  IUpdateSingleItemTabDetails,
} from "./IBms_bill_elect_item_sec";
import Bms_single_revoke_floating_seg from "./bms_single_revoke_floating_seg";
import UndoIcon from "@mui/icons-material/Undo";
import { Slide } from "@mui/material";
import ClearIcon from "@mui/icons-material/Clear";
import _ from "lodash";
import * as allVs from "@acutech_utils/validationSchema";
import { toast } from "react-toastify";
import MoveDownIcon from "@mui/icons-material/MoveDown";
import ColumnTH1 from "@acutech_lib/ColumnTH1";
import ColumnAT1 from "@acutech_lib/ColumnAT1";
import CheckboxRF from "@acutech_lib/CheckboxRF";
import { useQuery } from "@tanstack/react-query";
import InfoIcon from '@mui/icons-material/Info';
import { GetReferralToEP } from "@acutech_WEP_GLOBAL/SYM/sym_referral_toWEB/sym_referral_toWEB";
import { GetBillingReferableLocationItemListEP, InsertUpdateBillingDiagnosticLabEP } from "@acutech_WEP_FORMS/BMS/bms_billing_linesWEB/bms_billing_linesWEB";
import { IPermissionData } from "@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/Isym_user_permissionsWEB";
import Loader2 from "../../../../_Layouts/Loader2";
interface ICommodity {
  referral_to_id: number;
  lab_name: string;
  code: string;
  type: string;
  category: string;
  is_default: boolean;
  status: boolean;
  referral_to_location_id: number;
  referral_location_name: string;
}
interface IProps {
  tab_item_details: IItemDetailsTabDetails;
  tab_identified_lab: IIdentifiedLabTabDetails | undefined;
  tab_unidentified_lab: IUnidentifiedLabTabDetails | undefined;
  tab_update_single_item: IUpdateSingleItemTabDetails | undefined;
  DiagnosticDetails?: any[]
  Navtabvalue?: string;
  BillingHeaderId?: number;
  handleOnSearch: () => Promise<void>
  segment_permission?: IPermissionData
  NavData?: any
  urlId: {
    temp_bill_no: string;
    bill_type: string;
  }
  // ItemTabFunctions?: any[];
  // IdentifiedLabTabFunctions?: any[];
  // UnIdentifiedLabTabFunctions?: any[];
  // UpdateLabTabFunctions?: any[];
}
interface ILabItem {
  department_name?: string;
  item_name?: string;
  status?: string;
  lab_name?: string;
  refferal_to_location_id?: number | null;
  referral_to_id?: number | null;
  requested_date?: Date | string | null;
  is_checked?: boolean;
  atc_lab_name_tbl?: ICommodity | null;
  referral_location_name?: string;
  referral_to_set_on?: null;
  referral_to_set_by?: null;
  billing_line_id?: number | null
}
interface IFormData {
  atc_lab_name_multi: ICommodity | null;
  dt_request_date_time_multi: Date | null | string;
  atc_lab_name_tbl: ICommodity | null;
  atc_lab_name_form_tbl: ICommodity | null;
  items_Data?: ILabItem[]
}

type AdditionalFieldType =
  | "LAB_NAME_MULTI"
  | "REQUEST_DATE_MULTI"
  | "LAB_NAME_UPDATE"
  | "REQUEST_DATE_UPDATE"
  | "LAB_NAME_SINGLE";

const initValues: IFormData = {
  atc_lab_name_multi: null,
  dt_request_date_time_multi: new Date(),
  atc_lab_name_tbl: null,
  atc_lab_name_form_tbl: null,
  items_Data: []
};
const Bms_item_details_seg = (props: IProps) => {
  // console.log("segment_permission", props?.NavData)
  const [sectionProperty, setSectionProperties] = React.useState({
    isNewLoading: false,
    isSavingLoading: false,
    sectionKey: uuidv4(),
    isReadyForReload: false,
    lastClearedOn: new Date()

  });
  const [isTableUpdating, setIsTableUpdating] = React.useState(false);

  const [multiRevokeService, setMultiRevokeService] = React.useState<{
    isPopper: boolean;
    removeIndex: number;
    referenceElement: (EventTarget & HTMLButtonElement) | null;
  }>({
    isPopper: false,
    removeIndex: 0,
    referenceElement: null,
  });
  const [singleRevokeService, setSingleRevokeService] = React.useState<{
    isPopper: boolean;
    removeIndex: number;
    keyString: string;
    editData: ILabItem;
  }>({
    isPopper: false,
    removeIndex: 0,
    keyString: "",
    editData: {}
  });


  const [showDetails, setShowDetails] = React.useState<{
    checkKey: string,
    indexRow: number,
    rowData: ILabItem
  }>({
    checkKey: "",
    indexRow: -1,
    rowData: {}
  });
  const [multiRevokeRefId, setMultiRevokeId] = React.useState<IFloadingRefs>();
  const [singleRevokeRefId, setSingleRevokeRefId] = React.useState<
    IFloadingRefs
  >();
  const formMethods = useForm<IFormData>({
    defaultValues: initValues,
  });
  const {
    handleSubmit,
    watch,
    setValue,
    clearErrors,
    reset,
    getValues,
    control,
    formState: { isValid: fromIsValid },
    setFocus,
  } = formMethods;
  const multiLabWatch = watch("atc_lab_name_multi");
  // console.log("multiLabWatch", multiLabWatch)
  const multipleDateWatch = watch("dt_request_date_time_multi")
  const { data: refferal_to } = useQuery({
    queryKey: ["GetReferralToEP"],
    queryFn: async () => {

      return await GetReferralToEP("LAB_LIST", true, 5, 1,);
    },
  });
  const { fields: items_Data, update: updateProgress } = useFieldArray({
    control,
    name: "items_Data",
  });
  const watchItems = watch("items_Data");

  const checkedItems = watchItems?.filter(
    (item) => item.is_checked && item.lab_name
  );


  // console.log("items_Data", getValues("items_Data"))
  React.useEffect(() => {
    // if (props?.DiagnosticDetails) {
    //   setValue("items_Data", props?.DiagnosticDetails);
    if (props?.DiagnosticDetails && props?.DiagnosticDetails.length > 0) {
      const updatedItems = props.DiagnosticDetails.map((item) => ({
        ...item,
        requested_date: item.requested_date || new Date(),
      }));
      setValue("items_Data", updatedItems);
    } else {
      reset();
    }
  }, [props?.DiagnosticDetails]);

  const fieldValidations = React.useCallback(
    (flag: AdditionalFieldType) => {
      let defaultReturn = undefined;
      switch (flag) {
        case "LAB_NAME_MULTI": {
          return props?.tab_item_details?.columns?.atc_lab_name
            ?.column_visibility &&
            props?.tab_item_details?.columns?.atc_lab_name
              ?.column_validation_schema_name
            ? {
              ...allVs[
                props?.tab_item_details?.columns?.atc_lab_name
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                props?.tab_item_details?.columns?.atc_lab_name
                  ?.column_display_name_1,
                props?.tab_item_details?.columns?.atc_lab_name
                  ?.column_not_null
              ),
            }
            : defaultReturn;
        }

        case "REQUEST_DATE_MULTI": {
          return props?.tab_item_details?.columns?.dt_request_date
            ?.column_visibility &&
            props?.tab_item_details?.columns?.dt_request_date
              ?.column_validation_schema_name
            ? {
              ...allVs[
                props?.tab_item_details?.columns?.dt_request_date
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                props?.tab_item_details?.columns?.dt_request_date
                  ?.column_display_name_1,
                props?.tab_item_details?.columns?.dt_request_date
                  ?.column_not_null
              ),
            }
            : defaultReturn;
        }
        case "LAB_NAME_UPDATE": {
          return props?.tab_update_single_item?.columns?.atc_lab_name
            ?.column_visibility &&
            props?.tab_update_single_item?.columns?.atc_lab_name
              ?.column_validation_schema_name
            ? {
              ...allVs[
                props?.tab_update_single_item?.columns?.atc_lab_name
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                props?.tab_update_single_item?.columns?.atc_lab_name
                  ?.column_display_name_1,
                props?.tab_update_single_item?.columns?.atc_lab_name
                  ?.column_not_null
              ),
            }
            : defaultReturn;
        }
        case "LAB_NAME_SINGLE": {
          return props?.tab_unidentified_lab?.columns?.atc_lab_name
            ?.column_visibility &&
            props?.tab_unidentified_lab?.columns?.atc_lab_name
              ?.column_validation_schema_name
            ? {
              ...allVs[
                props?.tab_unidentified_lab?.columns?.atc_lab_name
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                props?.tab_unidentified_lab?.columns?.atc_lab_name
                  ?.column_display_name_1,
                props?.tab_unidentified_lab?.columns?.atc_lab_name
                  ?.column_not_null
              ),
            }
            : defaultReturn;
        }
        default:
          defaultReturn;
      }
    },
    [props?.tab_update_single_item, props?.tab_item_details]
  );
  const GroupItems = styled("ul")({
    padding: 0,
  });

  const handleCloseOverlay = () => {
    setShowDetails({ checkKey: "", indexRow: -1, rowData: {} });

  };


  const handleMultiRevokeCallback = React.useCallback(
    (refid: IFloadingRefs) => {
      setMultiRevokeId(refid);
    },
    []
  );

  const handleSingleRevokeCallback = React.useCallback(
    (refid: IFloadingRefs) => {
      setSingleRevokeRefId(refid);
    },
    []
  );
  const handleOnSingleRevokeBtn = async () => {
    const index = singleRevokeService.removeIndex;
    // if (index >= 0 && items_Data[index]) {
    //   updateProgress(index, {
    //     ...items_Data[index],
    //     lab_name: "",
    //     referral_location_name: '',
    //     refferal_to_location_id: null,
    //     atc_lab_name_tbl: null,
    //     referral_to_id: null,
    //     referral_to_set_by: null,
    //     referral_to_set_on: null,
    //   });
    // }
    if (index >= 0 && items_Data[index]) {
      const revokedItem = {
        ...items_Data[index],
        lab_name: "",
        referral_location_name: '',
        refferal_to_location_id: null,
        atc_lab_name_tbl: null,
        referral_to_id: null,
        referral_to_set_by: null,
        referral_to_set_on: null,
      };
      const vDisease = [revokedItem];

      const jsonobj = {
        jsonRevokeUpdate: JSON.stringify(vDisease),
        flag: "REVOKE",
        search_key: "",
        status: true,
        user_id: 0,
        session_id: "",
        language_id: 0,
        location_id: 0,
        org_id: 5,
        installation_id: 1,
        json_filter: "",
        web_page_url: "",
      };

      try {
        setSectionProperties((prev) => ({ ...prev, isSavingLoading: true }));

        const res = await InsertUpdateBillingDiagnosticLabEP(jsonobj);

        if (res && res.action) {
          toast[res.action as 'success'](res.title);
        }
        if (res.action === 'success' && props?.handleOnSearch) {
          await props?.handleOnSearch()
        }
      } catch (error) {
        toast.error("Something went wrong during revoke.");
      } finally {
        setSectionProperties((prev) => ({
          ...prev,
          isSavingLoading: false,
        }));
      }
    }
    handleOnSingleRevokeClose();
  };
  const handleOnSingleRevokeClose = () => {
    setSingleRevokeService({
      ...singleRevokeService,
      isPopper: false,
      removeIndex: 0,
      editData: {}
    });
  };
  const handleOnMultiRevokeBtn = async () => {
    let hasInvalidRows = false;

    // watchItems?.forEach((item, index) => {
    //   if (item.is_checked && item.lab_name?.trim()) {
    //     updateProgress(index, {
    //       ...item,
    //       lab_name: '',
    //       refferal_to_location_id: null,
    //       referral_location_name: '',
    //       atc_lab_name_tbl: null,
    //       referral_to_id: null,
    //       referral_to_set_by: null,
    //       referral_to_set_on: null,
    //     });
    //   } else {
    //     hasInvalidRows = true;
    //   }
    // });
    const revokedItems = (watchItems ?? [])
      .filter(item => item.is_checked && item.lab_name?.trim())
      .map(item => ({
        ...item,
        lab_name: '',
        refferal_to_location_id: null,
        referral_location_name: '',
        atc_lab_name_tbl: null,
        referral_to_id: null,
        referral_to_set_by: null,
        referral_to_set_on: null,
      }));

    watchItems?.forEach(item => {
      if (item.is_checked && !item.lab_name?.trim()) {
        hasInvalidRows = true;
      }
    });

    if (revokedItems.length === 0) {
      toast.error("No valid rows selected for revoking.");
      return;
    }

    const jsonobj = {
      jsonRevokeUpdate: JSON.stringify(revokedItems),
      flag: "REVOKE",
      search_key: "",
      status: true,
      user_id: 0,
      session_id: "",
      language_id: 0,
      location_id: 0,
      org_id: 5,
      installation_id: 1,
      json_filter: "",
      web_page_url: "",
    };

    try {
      setSectionProperties(prev => ({ ...prev, isSavingLoading: true }));

      const res = await InsertUpdateBillingDiagnosticLabEP(jsonobj);

      if (res && res.action) {
        toast[res.action as 'success'](res.title);
      }

      if (res.action === 'success' && props?.handleOnSearch) {
        await props.handleOnSearch(); // refresh data
      }

    } catch (error) {
      toast.error("Something went wrong during multi revoke.");
    } finally {
      setSectionProperties(prev => ({ ...prev, isSavingLoading: false }));
    }
    if (hasInvalidRows) {
      toast.error("Revoke is not valid for one or more items. Please check selection and lab name.");
    }

    handleOnMultiRevokeClose();
  };

  const handleOnMultiRevokeClose = () => {
    setMultiRevokeService({
      ...multiRevokeService,
      isPopper: false,
      removeIndex: 0,
      referenceElement: null,
    });
  };

  const multiRevokeBtnPopOver = multiRevokeService.isPopper && (
    <React.Fragment>
      <Backdrop
        sx={{ zIndex: 999 }}
        open={multiRevokeService.isPopper}
      >
        {" "}
      </Backdrop>

      <Bms_multiple_revoke_floating_seg
        checked={Number(checkedItems?.length)}
        multiRevokeService={multiRevokeService}
        handleOnRevokeClose={handleOnMultiRevokeClose}
        handleRevokeCallback={handleMultiRevokeCallback}
        handleOnMultiRevokeBtn={handleOnMultiRevokeBtn}
      />
    </React.Fragment>
  );
  // const singleRevokeBtnPopover = singleRevokeService.isPopper === true && (
  //   <React.Fragment>
  //     <Backdrop
  //       // className={classes.backdrop}
  //       sx={{ zIndex: 999 }}
  //       open={multiRevokeService.isPopper}
  //     >
  //       {" "}
  //     </Backdrop>
  //     <Bms_single_revoke_floating_seg
  //       singleRevokeService={singleRevokeService}
  //       handleOnSingleRevokeClose={handleOnSingleRevokeClose}
  //       handleSingleRevokeCallback={handleSingleRevokeCallback}
  //       handleOnSingleRevokeBtn={handleOnSingleRevokeBtn}
  //     />
  //   </React.Fragment>
  // );

  const handleOnMultiSave = async () => {
    try {
      const vValue = getValues("items_Data")
      // console.log("paramparam", vValue);
      if (!vValue || vValue.length === 0) {
        toast.error("No data available to save.");
        return;
      }

      const id = uuidv4();
      const vDiease = vValue
        .filter((item: any) => item.is_checked === true)
        .map((item: any) => ({
          ...item,
          reference_id: id,
          is_checked: true,
        }));

      if (vDiease.length === 0) {
        toast.error("Please select at least one item.");
        return;
      }

      const jsonobj = {
        "jsonRevokeUpdate": JSON.stringify(vDiease),
        "flag": "",
        "search_key": "",
        "status": true,
        "user_id": 0,
        "session_id": "",
        "language_id": 0,
        "location_id": 0,
        "org_id": 5,
        "installation_id": 1,
        "json_filter": "",
        "web_page_url": ""

      };
      // console.log("jsonobj", jsonobj);

      setSectionProperties((prev) => ({ ...prev, isSavingLoading: true }));
      let res;
      res = await InsertUpdateBillingDiagnosticLabEP(jsonobj);
      if (res && res.action) {
        toast[res.action as 'success'](res.title);
      }

      if (res.action === 'success' && props?.handleOnSearch) {

        await props?.handleOnSearch()
      }

    } catch (error) {
      console.error("Error in handleOnSave:", error);
      toast.error("Something went wrong during save.");
    } finally {
      setSectionProperties((prev) => ({
        ...prev,
        isSavingLoading: false,
      }));
    }


  };
  const {
    isLoading: isrefferalDataLoading,
    error: error,
    data: refferalDetails,
    isFetching: isrefferalFetching,
    isError: isrefferalError,
    refetch: refferaldataref,
  } = useQuery({
    queryKey: ["GetBillingReferableLocationItemList", props?.BillingHeaderId, multiLabWatch, props?.NavData?.temp_bill_no],
    enabled: Number(props?.BillingHeaderId) > 0,
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let bill_type = '';

      if (props?.Navtabvalue === 'IPD') {
        bill_type = 'CAT120';
      } else if (props?.Navtabvalue === 'OPD') {
        bill_type = 'CAT130';
      } else if (props?.Navtabvalue === 'Casualty') {
        bill_type = 'CAT190';
      }
      return await GetBillingReferableLocationItemListEP(props?.urlId?.bill_type, props?.urlId?.temp_bill_no, props?.BillingHeaderId, multiLabWatch?.referral_to_location_id, '', '', true, 5, 1);
    },
  });

  // React.useEffect(() => {
  //   if (!multiLabWatch && !multipleDateWatch) return;

  //   const items = getValues("items_Data");

  //   React.startTransition(() => {
  //     items?.forEach((item, index) => {
  //       const isLabNameEmpty = item.lab_name === "";
  //       const isAtcLabNameMissing = !item.atc_lab_name_tbl;

  //       if (isLabNameEmpty && isAtcLabNameMissing) {
  //         const updatedItem = {
  //           ...item,
  //           ...(multiLabWatch && { atc_lab_name_tbl: multiLabWatch }),
  //           // ...(multipleDateWatch && { requested_date: multipleDateWatch }),
  //         };

  //         updateProgress(index, updatedItem);
  //       } else if (isLabNameEmpty) {
  //         const updatedItem = {
  //           ...item,
  //           ...(multipleDateWatch && { requested_date: multipleDateWatch }),
  //         };

  //         updateProgress(index, updatedItem);
  //       }
  //     });
  //   });
  // }, [multiLabWatch, multipleDateWatch]);


  React.useEffect(() => {
    if (multipleDateWatch !== null && multiLabWatch !== null) {
      setIsTableUpdating(true);
    }

    debugger;
    if (!multiLabWatch && !multipleDateWatch) return;
    const items = getValues("items_Data");
    const referralMap = new Map();
    refferalDetails?.data?.forEach((ref: { billing_line_id: number | null; }) => {
      referralMap.set(ref.billing_line_id, ref);
    });

    React.startTransition(() => {
      debugger;
      items?.forEach((item, index) => {
        const referral = referralMap.get(item.billing_line_id);

        if (!referral) return;

        const isLabNameEmpty = item.lab_name === null;
        const isAtcLabNameMissing = !item.atc_lab_name_tbl || Object.keys(item.atc_lab_name_tbl).length === 0;;

        if (
          isLabNameEmpty &&
          isAtcLabNameMissing &&
          referral.action === "success" &&
          referral.is_referable === 1
        ) {
          const updatedItem = {
            ...item,
            atc_lab_name_tbl: multiLabWatch,
          };
          updateProgress(index, updatedItem);
        } else if (isLabNameEmpty) {
          const updatedItem = {
            ...item,
            ...(multipleDateWatch && { requested_date: multipleDateWatch }),
          };
          updateProgress(index, updatedItem);
        }
      });
      setTimeout(() => setIsTableUpdating(false), 0);
    });
  }, [multiLabWatch, multipleDateWatch, refferalDetails]);

  const handleOnClear = () => {
    // reset({ dt_request_date_time_multi: null, atc_lab_name_multi: null })
    // setTimeout(() => setIsTableUpdating(false), 0);
    setIsTableUpdating(true);

    React.startTransition(() => {
      reset({
        dt_request_date_time_multi: null,
        atc_lab_name_multi: null
      });

      // Delay slightly so DOM/UI can update before hiding spinner
      setTimeout(() => {
        setIsTableUpdating(false);
      }, 300);
    });
  }
  const currentAtcLabName = useWatch({
    control,
    name: `items_Data[${showDetails.indexRow}]` as any,
    defaultValue: {},
  });

  const ItemTab = React.useMemo(() => {
    const segmentList = props?.segment_permission?.segment_list || [];

    const allowedSegment = segmentList?.find(
      (segment) =>
        segment?.segment_code === "tab_bill_details"
    );

    return allowedSegment;
  }, [props?.segment_permission]);
  const IdentifiedTab = React.useMemo(() => {
    const segmentList = props?.segment_permission?.segment_list || [];

    const allowedSegment = segmentList?.find(
      (segment) =>
        segment?.segment_code === "tab_identified_lab"
    );

    return allowedSegment;
  }, [props?.segment_permission]);
  const UnIdentifiedTab = React.useMemo(() => {
    const segmentList = props?.segment_permission?.segment_list || [];

    const allowedSegment = segmentList?.find(
      (segment) =>
        segment?.segment_code === "tab_unidentified_lab"
    );

    return allowedSegment;
  }, [props?.segment_permission]);
  const UpdateTab = React.useMemo(() => {
    const segmentList = props?.segment_permission?.segment_list || [];

    const allowedSegment = segmentList?.find(
      (segment) =>
        segment?.segment_code === "tab_update_single_item"
    );

    return allowedSegment;
  }, [props?.segment_permission]);

  return (
    <FormProvider {...formMethods}>
      <LayoutSet1
        title={props?.tab_item_details?.tab_display_name_1}
        widgetIcon={<ViewInArIcon sx={{ color: "#007475" }} />}
        toolbar={
          <Stack direction={"row"} columnGap={0.3}>
            {props?.tab_item_details?.columns?.btn_save.column_visibility && ItemTab?.segment_add_allowed && (
              <Button
                variant="solid"
                color="primary"
                startDecorator={<SaveIcon fontSize="small" />}
                onClick={handleOnMultiSave}
                title={props?.tab_item_details?.columns?.btn_save?.column_tool_tip ?? ""}
              >
                {props?.tab_item_details?.columns?.btn_save?.column_display_name_1}
              </Button>
            )}
            {props?.tab_item_details?.columns?.btn_revoke?.column_visibility && checkedItems && checkedItems?.length > 0 && ItemTab?.segment_cancel_allowed && (
              <Button
                variant="soft"
                color="danger"
                ref={multiRevokeRefId?.setReference}
                onClick={(event: React.MouseEvent<HTMLButtonElement>) =>
                  setMultiRevokeService({
                    isPopper: true,
                    removeIndex: checkedItems.length,
                    referenceElement: event.currentTarget,
                  })
                }
                startDecorator={<MoveDownIcon fontSize="small" />}
                title={props?.tab_item_details?.columns?.btn_revoke?.column_tool_tip ?? ""}
              >
                {props?.tab_item_details?.columns?.btn_revoke?.column_display_name_1}
              </Button>
            )}
          </Stack>
        }
      >
        <Grid container sx={containerSpacing2CSS}>
          <Grid xs={12} container
            sx={{
              ...containerSpacing2CSS,
              order: Number(props?.tab_item_details?.columns?.dt_request_date.column_sequence_no) + 1,
            }}
          >
            {/* {Object.entries(_.groupBy(items_Data, item => `${item.lab_name ?? ''}__${item.referral_location_name ?? ''}`)).map(
              ([key, value], index) => {
                const [labName, referralLocationName] = key.split("__"); */}
            {Object.entries(_.groupBy(items_Data, item => `${item.lab_name ?? ''}__${item.referral_location_name ?? ''}`))
              .sort(([keyA], [keyB]) => {
                // Push "unidentified" (both lab and referral names are empty) to the top
                const isAUnidentified = keyA === "__";
                const isBUnidentified = keyB === "__";

                if (isAUnidentified) return -1;
                if (isBUnidentified) return 1;

                return 0; // Maintain order for the rest
              })
              .map(([key, value], index) => {
                const [labName, referralLocationName] = key.split("__");
                return (
                  <Grid xs={12} key={index}>
                    {(labName !== "" || referralLocationName !== '') ? (
                      <>
                        <LayoutSet2
                          title={
                            <Stack about={"accordionToolbarContainer"}>

                              <Checkbox
                                size="sm"
                                label={labName}
                                onChange={(e) => {
                                  const isChecked = e.target.checked;

                                  value.forEach((item) => {
                                    const itemIndex = items_Data.findIndex(
                                      (i) => i?.item_name === item?.item_name && i.lab_name === item.lab_name
                                    );

                                    if (itemIndex !== -1) {
                                      setValue(`items_Data.${itemIndex}.is_checked`, isChecked, {
                                        shouldDirty: true,
                                        shouldTouch: true,
                                      });
                                    }
                                  });
                                }}
                                checked={value.every((x) =>
                                  watchItems?.find(
                                    (i) => i?.item_name === x?.item_name && i.lab_name === x.lab_name
                                  )?.is_checked === true
                                )}
                                indeterminate={
                                  value.some((x) =>
                                    watchItems?.find(
                                      (i) => i?.item_name === x?.item_name && i.lab_name === x.lab_name
                                    )?.is_checked === true
                                  ) &&
                                  !value.every((x) =>
                                    watchItems?.find(
                                      (i) => i?.item_name === x?.item_name && i.lab_name === x.lab_name
                                    )?.is_checked === true
                                  )
                                }
                              />
                            </Stack>
                          }
                          subtitle={referralLocationName}
                          toolbar={
                            <Alert variant="soft" size="sm" color="success">
                              Count : {value?.length}
                            </Alert>
                          }
                        >

                          <Sheet sx={{ overflow: "auto" }}>
                            <Table
                              className="list_table"
                              size="sm"
                              aria-label="striped table"
                              stripe={"odd"}
                              borderAxis="xBetween"
                              sx={CSSTableHeader1}
                            >
                              <thead>
                                <tr>
                                  {props?.tab_identified_lab?.columns?.sl_no?.column_visibility && (
                                    <ColumnTH1 scope="col" sx={{ width: "100px", minWidth: "100px", }}  >
                                      {props?.tab_identified_lab?.columns?.sl_no?.column_display_name_1}
                                    </ColumnTH1>
                                  )}
                                  {props?.tab_identified_lab?.columns?.item_name?.column_visibility && (
                                    <ColumnTH1 scope="col" sx={{ maxWidth: "450px", minWidth: "350px", }}  >
                                      {props?.tab_identified_lab?.columns?.item_name?.column_display_name_1}
                                    </ColumnTH1>
                                  )}
                                  {props?.tab_identified_lab?.columns?.status?.column_visibility && (
                                    <ColumnTH1 scope="col" sx={{ width: "200px", minWidth: "200px", }}  >
                                      {props?.tab_identified_lab?.columns?.status?.column_display_name_1}
                                    </ColumnTH1>
                                  )}
                                  {props?.tab_identified_lab?.columns?.action?.column_visibility && (
                                    <ColumnTH1 scope="col" sx={{ width: "150px", minWidth: "150px", }} >
                                      {props?.tab_identified_lab?.columns?.action?.column_display_name_1}
                                    </ColumnTH1>
                                  )}
                                </tr>
                              </thead>
                              <tbody>
                                {value?.map((item, index) => {
                                  const itemIndex = items_Data.findIndex((x) => x?.item_name === item?.item_name && x.lab_name === item.lab_name);
                                  return (
                                    <tr key={item.id}>
                                      <ColumnAT1 data-label={props?.tab_identified_lab?.columns?.sl_no?.column_display_name_1}   >
                                        <Box
                                          sx={{
                                            display: "flex",
                                            flexDirection: "column",
                                            alignItems: { xs: "flex-end", md: "flex-start" },
                                            gap: 0,
                                            textAlign: { xs: "right", md: "left" },
                                          }}>
                                          <CheckboxRF
                                            key={itemIndex}
                                            name={`items_Data[${itemIndex}].is_checked`}
                                            label={`${index + 1}`}
                                            checked={watchItems?.[itemIndex]?.is_checked || false}
                                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                              setValue(`items_Data.${itemIndex}.is_checked`, e.target.checked, {
                                                shouldDirty: true,
                                                shouldTouch: true,
                                              });
                                            }}
                                          />
                                        </Box>
                                      </ColumnAT1>
                                      <ColumnAT1 data-label={props?.tab_identified_lab?.columns?.item_name?.column_display_name_1}>
                                        <Box
                                          sx={{
                                            display: "flex",
                                            flexDirection: "column",
                                            alignItems: { xs: "flex-end", md: "flex-start" },
                                            gap: 0.1,
                                            textAlign: { xs: "right", md: "left" },
                                          }}
                                        >
                                          <Typography sx={{ ...CSSTiltle1 }} >
                                            {item?.item_name}
                                          </Typography>
                                          {item.department_name && (
                                            <Typography
                                              sx={{ ...CSSSubTiltle1 }}
                                            >
                                              {item.department_name}

                                            </Typography>
                                          )}

                                        </Box>
                                      </ColumnAT1>
                                      <ColumnAT1 data-label={props?.tab_identified_lab?.columns?.status?.column_display_name_1} >
                                        {item === undefined ? "" : item?.status} </ColumnAT1>
                                      <ColumnAT1 data-label={props?.tab_identified_lab?.columns?.action?.column_display_name_1} >
                                        <React.Fragment>
                                          {IdentifiedTab?.segment_update_allowed && (
                                            <Tooltip arrow title="Edit" sx={{ mx: 0.5 }}  >
                                              <IconButton variant="soft" color="primary"
                                                // onClick={() => setShowDetails({
                                                //   checkKey: key,
                                                //   indexRow: index,
                                                //   rowData: item,
                                                // })
                                                onClick={() => {
                                                  const matchedRow = value.find(v => v.lab_name && v.referral_location_name); // Or refine this condition
                                                  const matchedIndex = watchItems?.findIndex(
                                                    item =>
                                                      item.lab_name === matchedRow?.lab_name &&
                                                      item.referral_location_name === matchedRow?.referral_location_name
                                                  );

                                                  setShowDetails({
                                                    checkKey: key,
                                                    indexRow: Number(matchedIndex),
                                                    rowData: matchedRow ?? {},
                                                  });
                                                }}

                                              // }
                                              >
                                                <EditIcon fontSize="small" />
                                              </IconButton>
                                            </Tooltip>)}
                                          {IdentifiedTab?.segment_cancel_allowed && (
                                            <Tooltip arrow title="Revoke" sx={{ mx: 0.5 }} >
                                              <IconButton
                                                variant="soft"
                                                color="danger"
                                                ref={
                                                  singleRevokeService.removeIndex === itemIndex &&
                                                    singleRevokeService.keyString === key
                                                    ? singleRevokeRefId?.setReference : null
                                                }
                                                // ref={singleRevokeRefId?.setReference}
                                                onClick={() => {
                                                  const itemIndex = items_Data.findIndex((x) => x?.item_name === item?.item_name && x.lab_name === item.lab_name
                                                  );
                                                  if (itemIndex === -1) return;
                                                  setSingleRevokeService({
                                                    ...singleRevokeService,
                                                    isPopper: true,
                                                    removeIndex: itemIndex,
                                                    keyString: key,
                                                  });
                                                }}
                                              >
                                                <MoveDownIcon fontSize="small" />

                                              </IconButton>

                                            </Tooltip>
                                          )}
                                        </React.Fragment>
                                      </ColumnAT1>
                                    </tr>
                                  )
                                })}
                              </tbody>

                            </Table>

                          </Sheet>
                          {singleRevokeService.keyString === key && singleRevokeService.isPopper && (
                            <>
                              <Backdrop sx={{ zIndex: 999 }} open={true} />
                              < Bms_single_revoke_floating_seg
                                singleRevokeService={singleRevokeService}
                                handleOnSingleRevokeClose={handleOnSingleRevokeClose}
                                handleSingleRevokeCallback={handleSingleRevokeCallback}
                                handleOnSingleRevokeBtn={handleOnSingleRevokeBtn}
                              />
                            </>
                          )}
                          {showDetails.checkKey === key && showDetails.rowData && UpdateTab?.segment_view_allowed && (
                            <Slide
                              direction="right"
                              in={true}
                              mountOnEnter
                              unmountOnExit
                              easing="ease-in-out"
                              timeout={{ enter: 600, exit: 300 }} >
                              <Box>
                                <Grid container mt={1} spacing={1}>
                                  {props?.tab_update_single_item?.columns?.department_name?.column_visibility && (
                                    <Grid xs={12} sm={4}
                                      sx={{ order: props?.tab_update_single_item?.columns?.department_name?.column_sequence_no, }} >
                                      <Stack
                                        direction="row"
                                        alignItems="center"
                                        spacing={1}
                                      >
                                        <Typography sx={{ ...CSSTiltle1 }} >
                                          {props?.tab_update_single_item?.columns?.department_name?.column_display_name_1}:
                                        </Typography>
                                        <Typography sx={{ ...CSSSubTiltle1 }} >{showDetails.rowData.department_name}</Typography>
                                      </Stack>
                                    </Grid>
                                  )}
                                  {props?.tab_update_single_item?.columns
                                    ?.item_name?.column_visibility && (
                                      <Grid xs={12} sm={4}>
                                        <Stack
                                          direction="row"
                                          alignItems="center"
                                          spacing={1}
                                        >
                                          <Typography
                                            sx={{ ...CSSTiltle1 }}
                                          >
                                            {
                                              props?.tab_update_single_item
                                                ?.columns?.item_name
                                                ?.column_display_name_1
                                            }
                                            :
                                          </Typography>
                                          <Typography
                                            sx={{ ...CSSSubTiltle1 }}
                                          >
                                            {showDetails.rowData?.item_name}
                                          </Typography>
                                        </Stack>
                                      </Grid>
                                    )}
                                  {props?.tab_update_single_item?.columns
                                    ?.current_status?.column_visibility && (
                                      <Grid xs={12} sm={4}>
                                        <Stack
                                          direction="row"
                                          alignItems="center"
                                          spacing={1}
                                        >
                                          <Typography
                                            sx={{ ...CSSTiltle1 }}
                                          >
                                            {
                                              props?.tab_update_single_item
                                                ?.columns?.current_status
                                                ?.column_display_name_1
                                            }
                                            :
                                          </Typography>
                                          <Typography
                                            sx={{ ...CSSSubTiltle1 }}
                                          >
                                            {showDetails.rowData.status}
                                          </Typography>
                                        </Stack>
                                      </Grid>
                                    )}
                                </Grid>
                                <Grid container spacing={0.5}>
                                  <Grid xs={12} sm={12} md={12}>
                                    <Divider />
                                  </Grid>
                                  {props?.tab_update_single_item?.columns
                                    ?.atc_lab_name?.column_visibility && (
                                      <Grid
                                        xs={12}
                                        md={6}
                                        sm={6}
                                        sx={{
                                          order:
                                            props?.tab_update_single_item?.columns
                                              ?.atc_lab_name?.column_sequence_no,
                                        }}
                                      >
                                        <AutoCompleteRF<ICommodity>
                                          name={`items_Data[${showDetails.indexRow}].atc_lab_name_tbl`}
                                          sx={{
                                            paddingLeft:
                                              showDetails.rowData.atc_lab_name_tbl?.referral_location_name &&
                                                showDetails.rowData.atc_lab_name_tbl?.referral_location_name !== ""
                                                ? "3px"
                                                : undefined,
                                          }}
                                          label={props?.tab_item_details?.columns?.atc_lab_name.column_display_name_1}
                                          placeholder={"-- Select -- "}
                                          startDecorator={
                                            currentAtcLabName?.atc_lab_name_tbl?.referral_location_name && (
                                              <Typography
                                                title="Location Name"
                                                variant="soft"
                                                color="primary"
                                                level="body-sm"
                                                sx={{
                                                  border: "none",
                                                  borderTopLeftRadius: "5px",
                                                  borderBottomLeftRadius: "5px",
                                                  display: "flex",
                                                  justifyContent: "center",
                                                  alignItems: "center",
                                                  height: "100%",
                                                  paddingLeft: "6px",
                                                  paddingRight: "6px",
                                                }}
                                              >
                                                {currentAtcLabName?.atc_lab_name_tbl?.referral_location_name}
                                              </Typography>
                                            )
                                          }

                                          optionList={
                                            refferal_to?.data?.sort(
                                              (a: ICommodity, b: ICommodity) =>
                                                -b?.referral_location_name?.localeCompare(a?.referral_location_name)
                                            ) ?? []
                                          }
                                          getOptionLabel={(option: ICommodity) =>
                                            `${option.lab_name}`
                                          }
                                          isOptionEqualToValue={(
                                            option: ICommodity,
                                            value: ICommodity
                                          ) =>
                                            option.lab_name === value.lab_name &&
                                            option?.referral_to_id === value?.referral_to_id
                                          }
                                          groupBy={(option: ICommodity) => option.referral_location_name}
                                          slotProps={{
                                            listbox: {
                                              sx: {
                                                padding: 0,
                                              },
                                            },
                                          }}
                                          renderGroup={(params: AutocompleteRenderGroupParams) => (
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
                                                {params?.group?.toLowerCase()}
                                              </Typography>

                                              <GroupItems>{params?.children}</GroupItems>
                                            </li>
                                          )}
                                          renderOption={(propss: any, option: ICommodity) => (
                                            <AutocompleteOption {...propss} key={option.referral_to_id}>
                                              {option.lab_name}
                                            </AutocompleteOption>
                                          )}
                                          defaultValue={null}
                                        ></AutoCompleteRF>
                                      </Grid>
                                    )}
                                  {props?.tab_update_single_item?.columns
                                    ?.dt_request_date?.column_visibility && (
                                      <Grid
                                        xs={12}
                                        md={6}
                                        sm={6}
                                        sx={{
                                          order:
                                            props?.tab_update_single_item?.columns
                                              ?.dt_request_date
                                              ?.column_sequence_no,
                                        }}
                                      >
                                        <DateTimePickerRF
                                          formatMode={"ISO"}
                                          label={
                                            props?.tab_update_single_item?.columns
                                              ?.dt_request_date
                                              ?.column_display_name_1
                                          }
                                          name={`items_Data[${showDetails.indexRow}].requested_date`}
                                          formControlSx={{
                                            "& .MuiInput-root": {
                                              width: "100%",
                                            },
                                          }}
                                        ></DateTimePickerRF>
                                      </Grid>
                                    )}
                                  {props?.tab_update_single_item?.columns?.btn_dismiss?.column_visibility && (
                                    <Grid
                                      xs={12}
                                      sx={{
                                        order:
                                          props?.tab_update_single_item?.columns
                                            ?.btn_dismiss?.column_sequence_no,
                                      }}
                                    >
                                      <Stack
                                        direction={"row"}
                                        justifyContent={"flex-end"}
                                        spacing={1}
                                      >
                                        {props?.tab_update_single_item?.columns?.btn_dismiss?.column_visibility && UpdateTab?.segment_delete_allowed && (
                                          <Button
                                            variant="soft"
                                            color="danger"
                                            startDecorator={
                                              <ClearIcon fontSize="small" />
                                            }
                                            onClick={() => handleCloseOverlay()}
                                            title={
                                              props?.tab_update_single_item
                                                ?.columns?.btn_dismiss
                                                ?.column_tool_tip ?? ""
                                            }
                                          >
                                            {
                                              props?.tab_update_single_item
                                                ?.columns?.btn_dismiss
                                                ?.column_display_name_1
                                            }
                                          </Button>
                                        )}
                                        {props?.tab_update_single_item?.columns?.btn_update?.column_visibility && UpdateTab?.segment_update_allowed && (
                                          <Button
                                            variant="soft"
                                            onClick={() => handleCloseOverlay()}
                                            startDecorator={
                                              <SaveIcon fontSize="small" />
                                            }
                                            title={
                                              props?.tab_update_single_item
                                                ?.columns?.btn_update
                                                ?.column_tool_tip ?? ""
                                            }
                                          >
                                            {
                                              props?.tab_update_single_item
                                                ?.columns?.btn_update
                                                ?.column_display_name_1
                                            }
                                          </Button>
                                        )}
                                      </Stack>
                                    </Grid>
                                  )}
                                </Grid>
                              </Box>
                            </Slide>
                          )}
                        </LayoutSet2>
                        {/* {singleRevokeBtnPopover} */}
                      </>
                    ) :

                      (
                        <LayoutSet2
                          title={
                            <Stack about={"accordionToolbarContainer"}>
                              <Checkbox
                                size="sm"
                                label={props.tab_unidentified_lab?.tab_display_name_1}
                                onChange={(e) => {
                                  const isChecked = e.target.checked;

                                  value.forEach((item) => {
                                    const itemIndex = items_Data.findIndex(
                                      (i) => i?.item_name === item?.item_name && i.lab_name === item.lab_name
                                    );

                                    if (itemIndex !== -1) {
                                      setValue(`items_Data.${itemIndex}.is_checked`, isChecked, {
                                        shouldDirty: true,
                                        shouldTouch: true,
                                      });
                                    }
                                  });
                                }}
                                checked={value.every((x) =>
                                  watchItems?.find(
                                    (i) => i?.item_name === x?.item_name && i.lab_name === x.lab_name
                                  )?.is_checked === true
                                )}
                                indeterminate={
                                  value.some((x) =>
                                    watchItems?.find(
                                      (i) => i?.item_name === x?.item_name && i.lab_name === x.lab_name
                                    )?.is_checked === true
                                  ) &&
                                  !value.every((x) =>
                                    watchItems?.find(
                                      (i) => i?.item_name === x?.item_name && i.lab_name === x.lab_name
                                    )?.is_checked === true
                                  )
                                }
                              />


                            </Stack>
                          }
                          toolbar={
                            <Alert variant="soft" size="sm" color="success">
                              Count : {value?.length}
                            </Alert>
                          }
                        >
                          <Grid container sx={containerSpacing2CSS}>
                            {props?.tab_item_details?.columns?.atc_lab_name?.column_visibility && (
                              <Grid xs={12} md={5} sm={5}
                              >
                                <AutoCompleteRF<ICommodity>

                                  sx={{
                                    paddingLeft:
                                      multiLabWatch?.referral_location_name && multiLabWatch?.referral_location_name !== "" ? "3px" : undefined,
                                  }}
                                  name="atc_lab_name_multi"
                                  label={props?.tab_item_details?.columns?.atc_lab_name.column_display_name_1}
                                  placeholder={"-- Select -- "}
                                  startDecorator={
                                    multiLabWatch?.referral_location_name && (
                                      <Typography
                                        title="Location Name"
                                        variant="soft"
                                        color="primary"
                                        level="body-sm"
                                        sx={{
                                          border: "none",
                                          borderTopLeftRadius: "5px",
                                          borderBottomLeftRadius: "5px",
                                          display: "flex",
                                          justifyContent: "center",
                                          alignItems: "center",
                                          height: "100%",
                                          paddingLeft: "6px",
                                          paddingRight: "6px",
                                        }}
                                      >
                                        {multiLabWatch?.referral_location_name}
                                      </Typography>
                                    )
                                  }

                                  optionList={
                                    refferal_to?.data?.sort(
                                      (a: ICommodity, b: ICommodity) =>
                                        -b?.referral_location_name?.localeCompare(a?.referral_location_name)
                                    ) ?? []
                                  }
                                  getOptionLabel={(option: ICommodity) =>
                                    `${option.lab_name}`
                                  }
                                  isOptionEqualToValue={(
                                    option: ICommodity,
                                    value: ICommodity
                                  ) =>
                                    option.lab_name === value.lab_name &&
                                    option?.referral_to_id === value?.referral_to_id
                                  }
                                  groupBy={(option: ICommodity) => option.referral_location_name}
                                  slotProps={{
                                    listbox: {
                                      sx: {
                                        padding: 0,
                                      },
                                    },
                                  }}
                                  renderGroup={(params: AutocompleteRenderGroupParams) => (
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
                                        {params?.group?.toLowerCase()}
                                      </Typography>

                                      <GroupItems>{params?.children}</GroupItems>
                                    </li>
                                  )}
                                  renderOption={(propss: any, option: ICommodity) => (
                                    <AutocompleteOption {...propss} key={option.referral_to_id}>
                                      {option.lab_name}
                                    </AutocompleteOption>
                                  )}
                                  defaultValue={null}
                                ></AutoCompleteRF>

                              </Grid>
                            )}
                            {props?.tab_item_details?.columns?.dt_request_date.column_visibility && (
                              <Grid xs={10} md={5} sm={5}
                              >
                                <DateTimePickerRF
                                  label={props?.tab_item_details?.columns?.dt_request_date.column_display_name_1}
                                  name={"dt_request_date_time_multi"} formControlSx={{
                                    "& .MuiInput-root": {
                                      width: "100%",
                                    },
                                  }}
                                ></DateTimePickerRF>
                              </Grid>

                            )}
                            <Grid xs={2} md={2} sm={2}>
                              <Stack
                                marginTop={2}
                                spacing={2}
                                direction="row"
                                height={"26px"}
                              >
                                <IconButton
                                  sx={{ padding: "5px 10px" }}
                                  variant="soft"
                                  color="danger"
                                  onClick={handleOnClear
                                  }
                                  size="sm"
                                >
                                  <ClearAllIcon></ClearAllIcon>
                                </IconButton>
                              </Stack>
                            </Grid>

                          </Grid>


                          <Sheet sx={{ overflow: "auto" }}>
                            {(isrefferalDataLoading || isTableUpdating) ? (
                              <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '200px' }}>
                                <CircularProgress size="md" />
                              </Box>
                            ) : (
                              <Table
                                //  stickyHeader
                                className="list_table"
                                size="sm"
                                aria-label="striped table"
                                stripe={"odd"}
                                borderAxis="xBetween"
                                sx={CSSTableHeader1}
                              >
                                <thead>
                                  <tr>
                                    {props?.tab_unidentified_lab?.columns?.sl_no?.column_visibility && (
                                      <ColumnTH1 scope="col" sx={{ width: "30px", }}   >
                                        {props?.tab_unidentified_lab?.columns?.sl_no.column_display_name_1}
                                      </ColumnTH1>
                                    )}
                                    {props?.tab_unidentified_lab?.columns?.item_name?.column_visibility && (
                                      <ColumnTH1 scope="col" sx={{ width: "120px", }} >
                                        {props?.tab_unidentified_lab?.columns?.item_name?.column_display_name_1}
                                      </ColumnTH1>
                                    )}
                                    {props?.tab_unidentified_lab?.columns?.atc_lab_name?.column_visibility && (
                                      <ColumnTH1 scope="col" sx={{ width: "200px", }}  >
                                        {props?.tab_unidentified_lab?.columns?.atc_lab_name?.column_display_name_1}
                                      </ColumnTH1>
                                    )}
                                    {props?.tab_unidentified_lab?.columns?.action?.column_visibility && (
                                      <ColumnTH1 scope="col" sx={{ width: "30px" }} >
                                        {props?.tab_unidentified_lab?.columns?.action?.column_display_name_1}
                                      </ColumnTH1>
                                    )}
                                  </tr>
                                </thead>
                                <tbody >
                                  {value?.map((item, index) => {
                                    const itemIndex = items_Data.findIndex((x) => x?.item_name === item?.item_name && x.lab_name === item.lab_name);
                                    const currentAtcLabNameline = watch(`items_Data[${itemIndex}]` as any);
                                    const referral = refferalDetails?.data?.find(
                                      (r: { billing_line_id: number | null; }) => r.billing_line_id === item.billing_line_id
                                    );

                                    const isInfoCase = referral?.action === "info" && referral?.is_referable === 0;
                                    // console.log("isInfoCase", isInfoCase, referral, currentAtcLabNameline)
                                    return (
                                      <tr key={item.id}>
                                        <ColumnAT1 data-label={props?.tab_unidentified_lab?.columns?.sl_no?.column_display_name_1} >
                                          <Box
                                            sx={{
                                              display: "flex",
                                              flexDirection: "column",
                                              alignItems: { xs: "flex-end", md: "flex-start" },
                                              gap: 0,
                                              textAlign: { xs: "right", md: "left" },
                                            }}>
                                            <CheckboxRF
                                              disabled={isInfoCase ? true : false}
                                              key={itemIndex}
                                              name={`items_Data[${itemIndex}].is_checked`}
                                              label={`${index + 1}`}
                                              checked={watchItems?.[itemIndex]?.is_checked || false}
                                              onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                                setValue(`items_Data.${itemIndex}.is_checked`, e.target.checked, {
                                                  shouldDirty: true,
                                                  shouldTouch: true,
                                                });
                                              }}
                                            />
                                          </Box>
                                        </ColumnAT1>
                                        <ColumnAT1
                                          data-label={
                                            props?.tab_unidentified_lab?.columns
                                              ?.item_name?.column_display_name_1
                                          }
                                        >
                                          <Box
                                            sx={{
                                              display: "flex",
                                              flexDirection: "column",
                                              alignItems: { xs: "flex-end", md: "flex-start" },
                                              gap: 0.1,
                                              textAlign: { xs: "right", md: "left" },
                                            }}
                                          >
                                            <Typography sx={{ ...CSSTiltle1 }} >
                                              {item?.item_name}
                                            </Typography>
                                            {item.department_name && (
                                              <Typography
                                                sx={{ ...CSSSubTiltle1 }}
                                              >
                                                {item.department_name}

                                              </Typography>
                                            )}

                                          </Box>
                                        </ColumnAT1>

                                        <ColumnAT1
                                          data-label={
                                            props?.tab_unidentified_lab?.columns
                                              ?.atc_lab_name?.column_display_name_1
                                          }
                                        >
                                          <AutoCompleteRF<ICommodity>
                                            name={`items_Data[${itemIndex}].atc_lab_name_tbl`}
                                            onChange={(_: React.SyntheticEvent<Element, Event>, selectedValue: ICommodity | null) => {
                                              setValue(`items_Data.${itemIndex}.atc_lab_name_tbl`, selectedValue, {
                                                shouldValidate: true,
                                                shouldDirty: true,
                                                shouldTouch: true,
                                              });
                                            }}
                                            disabled={isInfoCase ? true : false}
                                            sx={{
                                              paddingLeft:
                                                currentAtcLabNameline?.atc_lab_name_tbl?.referral_location_name &&
                                                  currentAtcLabNameline?.atc_lab_name_tbl?.referral_location_name !== ""
                                                  ? "3px"
                                                  : undefined,
                                            }}
                                            placeholder={"-- Select -- "}
                                            startDecorator={
                                              currentAtcLabNameline?.atc_lab_name_tbl?.referral_location_name && (
                                                <Typography
                                                  title="Location Name"
                                                  variant="soft"
                                                  color="primary"
                                                  level="body-sm"
                                                  sx={{
                                                    border: "none",
                                                    borderTopLeftRadius: "5px",
                                                    borderBottomLeftRadius: "5px",
                                                    display: "flex",
                                                    justifyContent: "center",
                                                    alignItems: "center",
                                                    height: "100%",
                                                    paddingLeft: "6px",
                                                    paddingRight: "6px",
                                                  }}
                                                >
                                                  {currentAtcLabNameline?.atc_lab_name_tbl?.referral_location_name}
                                                </Typography>
                                              )
                                            }

                                            optionList={
                                              refferal_to?.data?.sort(
                                                (a: ICommodity, b: ICommodity) =>
                                                  -b?.referral_location_name?.localeCompare(
                                                    a?.referral_location_name
                                                  )
                                              ) ?? []
                                            }
                                            getOptionLabel={(option: ICommodity) =>
                                              `${option?.lab_name ?? ""}`
                                            }
                                            isOptionEqualToValue={(
                                              option: ICommodity,
                                              value: ICommodity
                                            ) =>
                                              option.lab_name === value.lab_name &&
                                              option?.referral_location_name ===
                                              value?.referral_location_name
                                            }
                                            groupBy={(option: ICommodity) =>
                                              option.referral_location_name
                                            }
                                            slotProps={{
                                              listbox: {
                                                sx: {
                                                  padding: 0,
                                                },
                                              },
                                            }}
                                            renderGroup={(
                                              params: AutocompleteRenderGroupParams
                                            ) => (
                                              <li key={params.key}>
                                                <Typography
                                                  level="title-sm"
                                                  variant="soft"
                                                  sx={{
                                                    position: "sticky",
                                                    top: "-1px",
                                                    padding: "4px 10px",
                                                    color:
                                                      "var(--Main-Header-Background)",
                                                    fontWeight: "bold",
                                                    fontSize: "13px",
                                                    textTransform: "capitalize",
                                                    zIndex: 1,
                                                  }}
                                                >
                                                  {params?.group?.toLowerCase()}
                                                </Typography>

                                                <GroupItems>
                                                  {params?.children}
                                                </GroupItems>
                                              </li>
                                            )}
                                            renderOption={(
                                              propss: Omit<
                                                React.HTMLAttributes<HTMLLIElement>,
                                                "color"
                                              >,
                                              option: ICommodity
                                            ) => (
                                              <AutocompleteOption
                                                {...propss}
                                                key={option.referral_to_location_id}
                                              >
                                                {option.lab_name}
                                              </AutocompleteOption>
                                            )}
                                          ></AutoCompleteRF>
                                        </ColumnAT1>
                                        <ColumnAT1
                                          data-label={
                                            props?.tab_unidentified_lab?.columns
                                              ?.action?.column_display_name_1
                                          }
                                        >
                                          {UnIdentifiedTab?.segment_delete_allowed && (
                                            // <Stack direction="row" spacing={0.2} alignItems="center">
                                            <React.Fragment>
                                              <Tooltip
                                                arrow
                                                title="Undo"
                                                sx={{ mx: 0.5 }}
                                              >
                                                <IconButton
                                                  onClick={() => {
                                                    updateProgress(itemIndex, {
                                                      ...item,
                                                      atc_lab_name_tbl: null,
                                                      requested_date: null
                                                    });

                                                  }}
                                                  variant="soft"
                                                  color="primary"
                                                >
                                                  <UndoIcon fontSize="small" />
                                                </IconButton>
                                              </Tooltip>
                                              {isInfoCase && (
                                                <Tooltip title={referral?.message || "No message"} arrow sx={{ mx: 0.5 }}>
                                                  <IconButton size="sm"
                                                    // variant="soft"
                                                    color="danger"
                                                    sx={{
                                                      p: 0,
                                                      m: 0,
                                                      minWidth: 0,
                                                    }}>
                                                    <InfoIcon color="error" fontSize="small" />
                                                  </IconButton>
                                                </Tooltip>
                                              )}
                                            </React.Fragment>
                                          )}
                                        </ColumnAT1>
                                      </tr>
                                    )
                                  })}
                                </tbody>
                              </Table>)}
                          </Sheet>


                        </LayoutSet2>

                      )
                    }
                  </Grid>
                );
              }
              )}
          </Grid>
        </Grid>
      </LayoutSet1>
      {multiRevokeBtnPopOver}
    </FormProvider >
  );
};
export default React.memo(Bms_item_details_seg);
Bms_item_details_seg.displayName = "Bms_item_details_seg";
