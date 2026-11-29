"use client";
import * as React from "react";
import LayoutSet2 from "../../../../../_Layouts/LayoutSet2";
import {
  Alert,
  AutocompleteOption,
  Button,
  ButtonGroup,
  Card,
  CardActions,
  CardContent,
  Chip,
  CircularProgress,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  Dropdown,
  Grid,
  IconButton,
  LinearProgress,
  ListItemDecorator,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
  Modal,
  ModalDialog,
  Option,
  Stack,
  Tooltip,
  Typography,
} from "@mui/joy";
import AutoCompleteRF from "@acutech_lib/AutoCompleteRF";
import Done from "@mui/icons-material/Done";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import {
  containerSpacing2CSS,
  inputEndDecorator2CSS,
} from "@acutech_appearance/customStyle";
import InputRF from "@acutech_lib/InputRF";
import SelectRF from "@acutech_lib/SelectRF";
import AddIcon from "@mui/icons-material/Add";
import ClearAllIcon from "@mui/icons-material/ClearAll";
import { SxProps } from "@mui/joy/styles/types";
import {
  IDrugUnit,
  IMedicationList,
  IMedicine,
} from "./iemr_medication_segment";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import ClickAwayListener from "react-click-away-listener";
import ModeIcon from "@mui/icons-material/Mode";
import DoNotDisturbOnIcon from "@mui/icons-material/DoNotDisturbOn";
import PreviewIcon from "@mui/icons-material/Preview";
import { useQuery } from "@tanstack/react-query";
import {
  GetDrugRoutesEP,
  GetMedicinesEP,
  GetSnomedEP,
} from "@acutech_WEP_GLOBAL/EMR/EMR_MedicineWEB/EMR_MedicineWEB";
import { GetUomEP } from "@acutech_WEP_GLOBAL/SYM/SYM_UomWEB/SYM_UomWEB";
import { IUom } from "@acutech_WEP_GLOBAL/SYM/SYM_UomWEB/ISYM_UomWEB";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import { IQuickCode } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/Isym_quick_codesWEB";
import ToggleButtonGroupRF from "@acutech_lib/ToggleButtonGroupRF";
import { IDrugRoute } from "@acutech_WEP_GLOBAL/EMR/EMR_MedicineWEB/IEMR_MedicineWEB";
import { toast } from "react-toastify";
import Emr_medication_item_list_sgm from "./emr_medication_item_list_sgm";
import { v4 as uuidv4 } from "uuid";
import {
  vsCheckAutoComplete,
  vsCheckSelect,
} from "@acutech_utils/validationSchema";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import Emr_medication_template_entry_popup_sgm from "./popoup/entry/emr_medication_template_entry_popup_sgm";
import {
  GetMedicineTemplateHeaderDetailsEP,
  GetMedicineTemplateListEP,
  InsertUpdateMedicineTemplateEP,
} from "@acutech_WEP_MASTER/EMR/emr_medicine_WEB/emr_medicine_WEB";
import {
  IGetMedicineTemplateList,
  IInsertUpdateMedicineTemplate,
  IMedicineTemplateHeader,
  IMedicineTemplateLines,
} from "@acutech_WEP_MASTER/EMR/emr_medicine_WEB/iemr_medicine_WEB";
import WarningRoundedIcon from "@mui/icons-material/WarningRounded";
import Emr_medication_template_view_popup_sgm from "./popoup/view/emr_medication_template_view_popup_sgm";
import { ITempDetails } from "./popoup/entry/emr_medication_template_entry_sgm";
import {
  IEprescriptionMedicine,
  IMedicineData,
  IMedicineRes,
} from "@acutech_WEP_FORMS/HCS/hcs_Edischarge_summaryWEB/Ihcs_Edischarge_summaryWEB";
import {
  IEEprescriptionTabDetails,
  IMedicationTabColumnDetails,
} from "@acutech_modules/EMR/Eprescription/IEPrescriptionFormRule";
import { SVG_Advice_Icon } from "../../../../_Svgs/CustomSvg";
import { GetCommonValueEP } from "@acutech_WEP_GLOBAL/EMR/emr_commonsWEB/emr_commonsWEB";
import * as allVs from "@acutech_utils/validationSchema";
import { GetDrugDefaultDosesListEP } from "@acutech_WEP_MASTER/EMR/emr_drug_default_dosageWEB/emr_drug_default_dosageWEB";
import { format } from "date-fns";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import CloseIcon from "@mui/icons-material/Close";
import DoneIcon from "@mui/icons-material/Done";

import {
  arrow,
  autoUpdate,
  flip,
  FloatingArrow,
  FloatingFocusManager,
  FloatingPortal,
  offset,
  shift,
  useClick,
  useDismiss,
  useFloating,
  useInteractions,
  useRole,
} from "@floating-ui/react";
import { iconSize_15px } from "@acutech_appearance/iconSize";

type FileldType =
  | "MEDICINE_TYPE"
  | "MEDICINE_NAME"
  | "DOSE"
  | "DOSE_UNIT"
  | "FREQUENCY"
  | "ROUTINE"
  | "MEAL"
  | "DURATION"
  | "DURATION_UNIT"
  | "DRUG_ROUTE"
  | "REMARKS"
  | "REASON"
  | "METHOD";


const buttonSx: SxProps = {
  minHeight: "24.8px",
  height: "24.8px",
  alignSelf: "flex-end",
};

type MenuButtonClickType = "RENAME" | "INACTIVE" | "VIEW";
interface ISynomedData {
  snomed_code: string;
  snomed_display_name: string;
  category: string;
}
interface ICheck {
  isManual: boolean;
  template_header_id: number;
}

const ARROW_WIDTH = 15;
const ARROW_HEIGHT = 10;

const SplitButtonGroup = React.memo(
  ({
    handleOnClick,
    handleMenuItemClick,
    checkCodeType,
    saveBnLoading,
    about,
  }: {
    handleOnClick: (isUpdate: boolean) => void;
    handleMenuItemClick: (buttonType: MenuButtonClickType) => void;
    checkCodeType: ICheck;
    saveBnLoading?: boolean;
    about: string;
  }) => {
    const [Buttonopen, setButtonOpen] = React.useState(false);

    const isManual = checkCodeType?.isManual;

    const handleOpenChange = React.useCallback(
      (event: React.SyntheticEvent | null, isOpen: boolean) => {
        setButtonOpen(isOpen);
      },
      []
    );

    const handleClose = React.useCallback(() => {
      setButtonOpen(false);
    }, []);

    const template_header_id = checkCodeType?.template_header_id ?? 0;

    return (
      <ButtonGroup
        about={about}
        size="sm"
        variant="solid"
        color="primary"
        sx={{
          maxHeight: "24.8px",
        }}
        aria-label="split button"
      >
        {isManual === true && (
          <Button
            title={
              isManual == true &&
                (template_header_id && template_header_id > 0) === true
                ? "Update Template"
                : "Save Template"
            }
            loading={saveBnLoading ?? false}
            onClick={() =>
              handleOnClick(
                isManual == true && template_header_id && template_header_id > 0
                  ? true
                  : false
              )
            }
          >
            {isManual == true &&
              (template_header_id && template_header_id > 0) === true
              ? "Update"
              : "Save"}
          </Button>
        )}

        {Number(template_header_id ?? 0) > 0 && (
          <Dropdown
            // about={about}
            open={Buttonopen}
            onOpenChange={handleOpenChange}
          >
            <MenuButton
              size="sm"
              data-last-child
              variant="solid"
              sx={{
                backgroundColor: "rgb(17 156 177)",
              }}
              color="primary"
            >
              <ArrowDropDownIcon fontSize="small" />
            </MenuButton>

            <Menu size="sm">
              <ClickAwayListener about={about} onClickAway={handleClose}>
                <MenuList
                  id="split-button-menu"
                  about={about}
                  size="sm"
                  sx={{
                    border: "none",
                    "& .MuiSvgIcon-root": {
                      fontSize: "18px",
                    },
                  }}
                >
                  <MenuItem
                    title="Rename Template"
                    about={about}
                    sx={{
                      height: "21px",
                    }}
                    onClick={(event) => handleMenuItemClick("RENAME")}
                  >
                    <ListItemDecorator
                      sx={{
                        "& .MuiSvgIcon-root": {
                          fontSize: "18px",
                        },
                      }}
                    >
                      <ModeIcon></ModeIcon>
                    </ListItemDecorator>{" "}
                    RENAME
                  </MenuItem>
                  <Divider></Divider>

                  <MenuItem
                    title="Inactive Template"
                    about={about}
                    sx={{
                      height: "21px",
                    }}
                    onClick={(event) => handleMenuItemClick("INACTIVE")}
                  >
                    <ListItemDecorator>
                      <DoNotDisturbOnIcon></DoNotDisturbOnIcon>
                    </ListItemDecorator>{" "}
                    INACTIVE
                  </MenuItem>
                  <Divider></Divider>

                  <MenuItem
                    title="View Template"
                    about={about}
                    sx={{
                      height: "21px",
                    }}
                    onClick={(event) => handleMenuItemClick("VIEW")}
                  >
                    <ListItemDecorator>
                      <PreviewIcon></PreviewIcon>
                    </ListItemDecorator>{" "}
                    VIEW
                  </MenuItem>
                </MenuList>
              </ClickAwayListener>
            </Menu>
          </Dropdown>
        )}
      </ButtonGroup>
    );
  }
);

SplitButtonGroup.displayName = "SplitButtonGroup";

interface IDefaultValue {
  atc_medication_template: IGetMedicineTemplateList | null;
  atc_medication: IMedicine | null;
  txt_generic_name: string;
  atc_dose: string;
  ddl_drug_unit_id: number;
  ddl_frequency_code: string;
  tgl_btn_routine_codes: string[] | null;
  ddl_taken_code: string;
  txt_duration: string;
  ddl_duration_id: number;
  drug_route_id: number;
  txt_remarks: string;
  ddl_medicine_type: string;
  atc_reason: ISynomedData | null;
  atc_method: IQuickCode | null
}

const defaultValue: IDefaultValue = {
  atc_medication_template: null,
  atc_medication: null,
  txt_generic_name: "",
  atc_dose: "",
  ddl_drug_unit_id: 0,
  ddl_frequency_code: "",
  tgl_btn_routine_codes: [],
  ddl_taken_code: "",
  txt_duration: "",
  ddl_duration_id: 0,
  drug_route_id: 0,
  txt_remarks: "",
  ddl_medicine_type: "ALL",
  atc_method: null,
  atc_reason: null,
};

interface ISegment {
  isTempCreatePopupVisibility?: boolean;
  popup_template_data?: IGetMedicineTemplateList;
  isInactiveConfirmationDialogShow?: boolean;
  isInactiveLoading?: boolean;
  isViewPopupVisible?: boolean;
  isSaveLoading?: boolean;
  isHidePopUpVisible?: boolean;
  removeIndex?: number;
  itemName?: string;
}

interface IProps {
  defaultData: IMedicationList[];
  tab_medication?: IMedicationTabColumnDetails;
  disabled?: boolean;
  patientId?: number;
  prescriptionDate: string;
  isLoading: boolean
}

const Emr_medication_segment = ({
  ref,
  defaultData,
  tab_medication,
  disabled = false,
  patientId,
  prescriptionDate,
  isLoading
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  const columns = tab_medication?.columns;
  const [isPrefill, setIsPrefill] = React.useState<boolean>();

  const formMethods = useForm<IDefaultValue>({
    defaultValues: defaultValue,
  });

  const {
    getValues,
    reset,
    handleSubmit,
    watch,
    setValue,
    control,
    setFocus,
    setError,
    formState: { isValid: fromIsValid },
  } = formMethods;

  const templateWatch = watch("atc_medication_template");

  const [segmentProperty, setSegmentProperties] = React.useState<ISegment>({
    isHidePopUpVisible: false,
    removeIndex: 0,
  });

  const arrowRef = React.useRef(null);

  const { refs, floatingStyles, context, middlewareData } = useFloating({
    open: segmentProperty?.isHidePopUpVisible,
    middleware: [
      offset(5),
      flip({ fallbackAxisSideDirection: "end", crossAxis: true }),
      shift(),
      arrow({
        element: arrowRef,
      }),
    ],
    whileElementsMounted: autoUpdate,
  });

  const org_popover_click = useClick(context);
  const org_popover_dismiss = useDismiss(context);
  const org_popover_role = useRole(context);

  const { getReferenceProps, getFloatingProps } = useInteractions([
    org_popover_click,
    org_popover_dismiss,
    org_popover_role,
  ]);

  const medicineRef = React.useRef<HTMLInputElement>(null);

  const [isAutoFilling, setIsAutoFilling] = React.useState(false);

  const [itemList, setItemList] = React.useState<IMedicationList[]>();
  const [
    selectedRow,
    setSelectedRow,
  ] = React.useState<IMedicationList | null>();
  const [dose, setDose] = React.useState<string>();

  const [checkCodeType, setCheckCodeType] = React.useState<ICheck>({
    isManual: false,
    template_header_id: 0,
  });

  React.useEffect(() => {
    if (defaultData) {
      if (defaultData) {
        setItemList(defaultData);
      }
    }
  }, [defaultData]);

  const { data: drugUnit } = useQuery({
    queryKey: ["drugUnit"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetCommonValueEP("DRUG_UNIT", 1, null, 3, 0, 1, 5, true);
    },
  });

  const medcineWatch = watch("ddl_medicine_type");

  console.log("medcineWatch-pkk", medcineWatch);

  const { data: medicineList } = useQuery({
    queryKey: ["medicine_list", medcineWatch],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const medType = medcineWatch && medcineWatch !== '' && medcineWatch !== "ALL" ? medcineWatch : null
      return await GetMedicinesEP("", 5, 1, true, 0, medType ?? "");
    },
  });



  const { data: snomedList } = useQuery({
    queryKey: ["snomedList"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const medType = medcineWatch && medcineWatch !== '' && medcineWatch !== "ALL" ? medcineWatch : null
      return await GetSnomedEP(true);
    },
  });

  const { data: durationList } = useQuery({
    queryKey: ["duration_list"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetUomEP("TTM");
    },
  });

  const { data: frequencyList } = useQuery({
    queryKey: ["frequency_list"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetQuickCodesEP("MEDICINE_FREQUENCY", true, 5, 1);
    },
  });

  const { data: routineList } = useQuery({
    queryKey: ["frequency_time"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetQuickCodesEP("MEDICINE_ROUTINE", true, 5, 1);
    },
  });

  const { data: doseList } = useQuery({
    queryKey: ["dose_list"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetQuickCodesEP("MEDICINE_DOSE", true, 5, 1);
    },
  });

  const { data: medicineTakenList } = useQuery({
    queryKey: ["medicine_taken_list"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetQuickCodesEP("MEDICINE_TAKEN", true, 5, 1);
    },
  });

  const { data: drugRouteList } = useQuery({
    queryKey: ["drug_route_list"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetDrugRoutesEP(true, 3, 5, 1);
    },
  });

  const {
    data: medcineTemplateList,
    refetch: medcineTemplateRefetch,
  } = useQuery({
    queryKey: ["medcineTemplateList"],
    queryFn: async () => {
      return await GetMedicineTemplateListEP(
        "",
        0,
        "",
        true,
        3,
        0,
        null,
        0,
        5,
        1
      );
    },
  });

  React.useEffect(() => {
    setDefaultValue();
  }, [columns, durationList?.data]);

  const setDefaultValue = () => {
    if (columns) {
      const vDuration = columns?.ddl_duration_unit?.column_default_value;
      const vFrequency = columns?.ddl_frequency?.column_default_value;

      const vMeal = columns?.ddl_meal?.column_default_value;
      const vDose = columns?.ddl_dose_unit?.column_default_value;

      // if (vDose && vDose !== '') {
      //     const doseObj: IDrugUnit = drugUnit?.data?.find((x: IDrugUnit) => x?.code === vDose);
      //     setValue("ddl_drug_unit_id", doseObj?.id ?? 0);
      // }

      if (vFrequency && vFrequency !== "") {
        setValue("ddl_frequency_code", vFrequency);
      }

      if (vMeal && vMeal !== "") {
        setValue("ddl_taken_code", vMeal);
      }

      if (vDuration && vDuration !== "") {
        const durationObj: IUom = durationList?.data?.find(
          (x: IUom) => x?.uom_code === vDuration
        );
        setValue("ddl_duration_id", durationObj?.uom_id);
      }
    }
  };

  const templateHeaderWatch: IGetMedicineTemplateList | null = watch(
    "atc_medication_template"
  );

  const { data: tempMediciceList, refetch: tempMediciceListRefetch } = useQuery(
    {
      queryKey: [
        "tempMediciceList",
        templateHeaderWatch?.medicine_template_header_id,
      ],
      enabled: templateHeaderWatch?.medicine_template_header_id !== undefined,
      queryFn: async () => {
        const tempHeaderId = Number(
          templateHeaderWatch?.medicine_template_header_id ?? 0
        );
        return await GetMedicineTemplateHeaderDetailsEP(
          "",
          tempHeaderId,
          true,
          3,
          0,
          "",
          1,
          5,
          1
        );
      },
    }
  );

  const { data: methodList } = useQuery({
    queryKey: ["EMR_MEDICATION_METHODS"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const res = await GetQuickCodesEP("EMR_MEDICATION_METHODS", true, 5, 1);
      return res?.data;
    },
  });

  React.useEffect(() => {
    const headerData: IMedicineTemplateHeader = tempMediciceList?.data as IMedicineTemplateHeader;
    const tempLines: IMedicineTemplateLines[] = headerData?.medicine_template_lines as IMedicineTemplateLines[];

    if (tempLines && tempLines?.length > 0) {
      tempLines &&
        tempLines?.map((temMedLine: IMedicineTemplateLines) => {
          if (
            temMedLine?.medicine_template_line_id &&
            temMedLine?.medicine_template_line_id > 0
          ) {
            insertItemToListFromTemplate(temMedLine);
          }
        });
    }
  }, [tempMediciceList?.data]);

  React.useEffect(() => {
    const columnDefVal = columns?.chk_btn_auto_fill?.column_default_value;
    const isChecked =
      columnDefVal &&
        columnDefVal != null &&
        !isNaN((columnDefVal as unknown) as number)
        ? Boolean(columnDefVal)
        : false;
    setIsPrefill(isChecked ?? false);
  }, [columns]);

  const frequenctWatch = watch("ddl_frequency_code");
  const isDefaultSetupLoading = React.useRef(false);

  React.useEffect(() => {
    if (isDefaultSetupLoading.current) return;

    if (frequenctWatch === "Once") {
      setValue("tgl_btn_routine_codes", ["MORNING"]);
    } else if (frequenctWatch === "Twice") {
      setValue("tgl_btn_routine_codes", ["MORNING", "NIGHT"]);
    } else if (frequenctWatch === "Thrice") {
      setValue("tgl_btn_routine_codes", [
        "MORNING",
        "AFTERNOON",
        "NIGHT",
      ]);
    }
  }, [frequenctWatch]);

  const checkIsManualItemExists = (template_header_id: number) => {
    const isManual = itemList?.some(
      (item: IMedicationList) => item?.row_code_type === "MANUAL"
    );
    setCheckCodeType((prev) => ({
      ...prev,
      isManual: isManual as boolean,
      template_header_id: template_header_id ?? 0,
    }));
  };

  React.useEffect(() => {
    if (itemList) {
      checkIsManualItemExists(templateWatch?.medicine_template_header_id ?? 0);
    }
  }, [itemList, templateWatch]);

  const insertItemToListFromTemplate = (temMedLine: IMedicineTemplateLines) => {
    let vDose = {};

    const fDose =
      doseList?.data &&
      doseList?.data?.find((x: IQuickCode) => {
        return x?.value?.toString() === temMedLine?.dose_qty?.toString();
      });

    if (fDose && fDose?.description) {
      vDose = {
        dose_code: fDose?.value,
        dose_description: fDose?.description,
      };
    } else {
      vDose = {
        dose_code: temMedLine?.dose_qty?.toString(),
        dose_description: temMedLine?.dose_qty?.toString(),
      };
    }

    const vDrugUnit: IDrugUnit =
      drugUnit?.data &&
      (drugUnit?.data?.find(
        (x: IDrugUnit) => x.id === temMedLine?.dose_qty_unit
      ) as IDrugUnit);

    const vDrFrequency: IQuickCode =
      frequencyList?.data &&
      frequencyList?.data?.find(
        (x: IQuickCode) => x.value === temMedLine?.dose_frequency_code
      );
    const vWhenTake: IQuickCode =
      medicineTakenList?.data &&
      medicineTakenList?.data?.find(
        (x: IQuickCode) => x.value === temMedLine?.meal
      );
    const vDuration: IUom =
      durationList?.data &&
      durationList?.data?.find(
        (x: IUom) => x.uom_id === temMedLine?.dose_duration_unit
      );
    const vDrugRoute: IDrugRoute =
      drugRouteList?.data &&
      drugRouteList?.data?.find(
        (x: IDrugRoute) => x.drug_route_id === temMedLine?.drug_route_id
      );

    const routine_codes = temMedLine?.routine_codes?.split(",");

    const routines: IQuickCode[] | undefined =
      routine_codes &&
      routine_codes?.map((data: string) => {
        const tempRoutine: IQuickCode =
          routineList?.data &&
          routineList?.data?.find(
            (x: IQuickCode) => x?.value?.toString() === data?.toString()
          );
        return tempRoutine;
      });

    const vMedType: IQuickCode =
      medicineType?.data &&
      medicineType?.data?.find(
        (x: IQuickCode) => x.value === temMedLine?.medicine_type_code
      );

    const vItem: IMedicationList = {
      patient_medication_id: temMedLine?.patient_medication_id ?? 0,
      medicine_template_line_id: temMedLine?.medicine_template_line_id ?? 0,
      medicine_template_header_id: temMedLine?.medicine_template_header_id,
      status: true,
      medicine: temMedLine?.medicine as unknown as IMedicine,
      generic_name: "",
      row_code: temMedLine?.medicine_template_line_id?.toString() ?? uuidv4(),
      row_code_type: "AUTOMETIC",
      dose: vDose,
      drug_unit: {
        drug_unit_id: vDrugUnit?.id,
        drug_unit_description: vDrugUnit?.value && vDrugUnit?.value !== ""
          ? vDrugUnit?.value
          : vMedType?.description ?? "",
      },
      frequency: {
        frequency_code: vDrFrequency?.value,
        frequency_description: vDrFrequency?.description ?? "",
      },
      routine: {
        routine_list: routines,
        routine_label: routines && routines?.length > 0
          ? routines?.map((item) => item?.description).join(", ")
          : "",
        routine_values: routines && routines?.length > 0
          ? routines?.map((item) => item?.value).join(",")
          : "",
      },
      when_to_take: {
        take_code: vWhenTake?.value,
        take_description: vWhenTake?.description ?? "",
      },
      duration: {
        duration_value: temMedLine?.dose_duration,
        duration_unit_id: vDuration?.uom_id,
        duration_display_name: vDuration?.uom_display_name,
      },
      drug_route: {
        drug_route_id: vDrugRoute?.drug_route_id,
        drug_route_description: vDrugRoute?.drug_route_desc,
      },
      remarks: temMedLine?.remarks,
      atc_reason: temMedLine?.atc_reason,
      atc_method: temMedLine?.atc_method
    };

    console.log("vItem--", vItem);

    if (vItem) {
      const founedItem: IMedicationList | undefined =
        itemList &&
        itemList.find(
          (x: IMedicationList) =>
            x.medicine_template_line_id ===
            temMedLine?.medicine_template_line_id
        );

      if (founedItem && founedItem?.medicine_template_line_id > 0) {
        const selectedObjIndex: number = itemList?.findIndex(
          (x: IMedicationList) =>
            x.medicine_template_line_id ===
            temMedLine?.medicine_template_line_id
        ) as number;

        if (itemList && itemList?.length > 0) {
          itemList[selectedObjIndex] = vItem;
        }
      } else {
        setItemList((prev) => (prev ? [vItem, ...prev] : [vItem]));
      }
      medicineRef.current && medicineRef.current?.focus();
    }
  };


  const onHandleAdd = async () => {
    await handleSubmit(
      (param: IDefaultValue) => {
        if (!dose || dose == "") {
          setError("atc_dose", {
            type: "onChange",
            message: "Dose Can't Be Empty.",
          });
          setFocus("atc_dose");
          toast.error("Dose Can't Be Empty.");
          return;
        }
        insertItemToList(param);

        setTimeout(() => {
          setFocus("ddl_medicine_type");
        }, 152);
      },
      (param: FieldErrors<IDefaultValue>) => {
        const fieldError = (Object.keys(param)[0] as unknown) as IDefaultValue;
        const eProperty = (fieldError as unknown) as keyof FieldErrors<
          IDefaultValue
        >;
        toast.error(param[eProperty]?.message);
      }
    )();
  };

  const insertItemToList = async (param: IDefaultValue) => {
    const vDrugUnit: IDrugUnit =
      drugUnit?.data &&
      (drugUnit?.data?.find(
        (x: IDrugUnit) => x.id === param?.ddl_drug_unit_id
      ) as IDrugUnit);
    const vDrFrequency: IQuickCode =
      frequencyList?.data &&
      frequencyList?.data?.find(
        (x: IQuickCode) => x.value === param?.ddl_frequency_code
      );
    const vWhenTake: IQuickCode =
      medicineTakenList?.data &&
      medicineTakenList?.data?.find(
        (x: IQuickCode) => x.value === param?.ddl_taken_code
      );
    const vDuration: IUom =
      durationList?.data &&
      durationList?.data?.find(
        (x: IUom) => x.uom_id === param?.ddl_duration_id
      );
    const vDrugRoute: IDrugRoute =
      drugRouteList?.data &&
      drugRouteList?.data?.find(
        (x: IDrugRoute) => x.drug_route_id === param?.drug_route_id
      );

    const vMedType: IQuickCode =
      medicineType?.data &&
      medicineType?.data?.find(
        (x: IQuickCode) => x.value === param?.atc_medication?.medicine_type_code
      );


    const routines:
      | IQuickCode[]
      | undefined = param?.tgl_btn_routine_codes?.map((data: string) => {
        const tempRoutine: IQuickCode =
          routineList?.data &&
          routineList?.data?.find(
            (x: IQuickCode) => x?.value?.toString() === data?.toString()
          );


        return tempRoutine;
      });

    const rowCode = selectedRow?.row_code;

    let vDose = {};

    const fDose =
      doseList?.data &&
      doseList?.data?.find((x: IQuickCode) => {
        return x?.description?.toString() === dose;
      });

    if (fDose && fDose?.description) {
      vDose = {
        dose_code: fDose?.value,
        dose_description: fDose?.description,
      };
    } else {
      vDose = {
        dose_code: dose,
        dose_description: dose,
      };
    }

    const vItem: IMedicationList = {
      patient_medication_id: selectedRow?.patient_medication_id ?? 0,
      medicine_template_line_id: selectedRow?.medicine_template_line_id ?? 0,
      medicine_template_header_id:
        selectedRow?.medicine_template_header_id ?? 0,
      status: true,
      medicine: param?.atc_medication as IMedicine,
      generic_name: param?.txt_generic_name,
      row_code: selectedRow && rowCode && rowCode !== "" ? rowCode : uuidv4(),
      row_code_type: "MANUAL",
      dose: vDose,
      drug_unit: {
        drug_unit_id: vDrugUnit?.id,
        drug_unit_description: vDrugUnit?.value ?? vMedType?.description ?? "",
      },
      frequency: {
        frequency_code: vDrFrequency?.value,
        frequency_description: vDrFrequency?.description ?? "",
      },
      routine: {
        routine_list: routines,
        routine_label:
          routines && routines?.length > 0
            ? routines?.map((item) => item?.description).join(", ")
            : "",
        routine_values:
          routines && routines?.length > 0
            ? routines?.map((item) => item?.value).join(",")
            : "",
      },
      when_to_take: {
        take_code: vWhenTake?.value,
        take_description: vWhenTake?.description ?? "",
      },
      duration: {
        duration_value: param?.txt_duration,
        duration_unit_id: vDuration?.uom_id,
        duration_display_name: vDuration?.uom_display_name,
      },
      drug_route: {
        drug_route_id: vDrugRoute?.drug_route_id,
        drug_route_description: vDrugRoute?.drug_route_desc,
      },
      remarks: param?.txt_remarks,
      atc_reason: param?.atc_reason as ISynomedData,
      atc_method: param?.atc_method
    };

    const checkDuplicate = itemList?.find(
      (x: IMedicationList) =>
        x?.medicine?.item_id === vItem?.medicine?.item_id &&
        x?.dose?.dose_code === vItem?.dose?.dose_code &&
        x?.drug_unit?.drug_unit_id === vItem?.drug_unit?.drug_unit_id &&
        x?.frequency?.frequency_code === vItem?.frequency?.frequency_code
    );

    if (
      Number(selectedRow?.medicine?.item_id ?? 0) < 1 &&
      checkDuplicate &&
      checkDuplicate?.medicine?.item_id
    ) {
      toast.error(`This Medicine Already Exists.`);
    } else {
      if (vItem) {
        if (
          selectedRow?.medicine?.item_id &&
          selectedRow?.medicine?.item_id > 0
        ) {
          const selectedObjIndex: number = itemList?.findIndex(
            (x: IMedicationList) => x?.row_code === rowCode
          ) as number;

          if (itemList && itemList?.length > 0) {
            itemList[selectedObjIndex] = vItem;
          }
        } else {
          setItemList((prev) => (prev ? [vItem, ...prev] : [vItem]));
        }
        medicineRef.current && medicineRef.current?.focus();
        onHandleClearAll();
      }
    }
  };

  const onHandleRowSelected = (item: IMedicationList) => {
    setSelectedRow(item);
    const temValue = getValues().atc_medication_template;

    const fDose =
      doseList?.data &&
      doseList?.data?.find((x: IQuickCode) => {
        return (
          x?.description?.toString() ===
          item?.dose?.dose_description?.toString()
        );
      });

    let defaultDose = "";

    if (fDose && fDose?.description) {
      defaultDose = fDose?.description;
    } else {
      defaultDose = item?.dose?.dose_description ?? "";
    }

    reset({
      ...defaultValue,
      atc_medication: item?.medicine,
      txt_generic_name: item?.generic_name,
      ddl_medicine_type: item?.medicine?.medicine_type_code ?? "",
      ddl_drug_unit_id: item?.drug_unit?.drug_unit_id,
      ddl_frequency_code: item?.frequency?.frequency_code ?? "",
      tgl_btn_routine_codes: item?.routine?.routine_values
        ? item?.routine?.routine_values.split(",")
        : [],
      ddl_taken_code: item?.when_to_take?.take_code ?? "",
      txt_duration: item?.duration?.duration_value,
      ddl_duration_id: item?.duration?.duration_unit_id ?? 0,
      drug_route_id: item?.drug_route?.drug_route_id ?? 0,
      txt_remarks: item?.remarks,
      atc_medication_template: temValue,
      atc_dose: defaultDose == "0" ? "" : defaultDose,
      atc_reason: item?.atc_reason,
      atc_method: item?.atc_method,
    });
    setDose(defaultDose);
  };

  const onHandleClearAll = React.useCallback(() => {
    const temValue = getValues().atc_medication_template;
    reset({ ...defaultValue, atc_medication_template: temValue });
    setSelectedRow(null);
    setDose("");
    setDefaultValue();
  }, [columns, durationList?.data]);

  const handleOnClick = React.useCallback(
    (isUpdate: boolean) => {
      if (isUpdate === true) {
        updateLines();
      } else {
        setSegmentProperties((prev) => ({
          ...prev,
          isTempCreatePopupVisibility: true,
        }));
      }
    },
    [itemList]
  );


  const updateLines = async () => {
    setSegmentProperties((prev) => ({ ...prev, isSaveLoading: true }));

    const vValues = getValues();

    const medicationTemplate = vValues?.atc_medication_template;

    const medicine_template_header_id =
      medicationTemplate?.medicine_template_header_id ?? 0;

    const refId = uuidv4();

    if (medicine_template_header_id > 0) {
      const medicineList = itemList?.map(
        (x: IMedicationList, index: number) => ({
          reference_id: uuidv4(),
          template_reference_id: refId,
          medicine_template_line_id: x?.medicine_template_line_id ?? 0,
          medicine_template_header_id: medicine_template_header_id,
          sequence_no: index,
          item_id: x?.medicine?.item_id ?? 0,
          dose_qty: x?.dose?.dose_code ?? 0,
          dose_qty_unit: x?.drug_unit?.drug_unit_id,
          drug_route_id: x?.drug_route?.drug_route_id,
          dose_frequency_code: x?.frequency?.frequency_code,
          dose_duration: x?.duration?.duration_value,
          dose_duration_unit: x?.duration?.duration_unit_id,
          precautions: null,
          remarks: x?.remarks,
          dose_summary: null,
          sos: x?.frequency?.frequency_code === "SOS" ? true : false,
          routine_codes: x?.routine?.routine_values,
          meal: x?.when_to_take?.take_code,
          status: x?.status ?? true,
          atc_reason: x?.atc_reason,
          atc_method: x?.atc_method,
        })
      );
      const jsonFilter = { flag: "LINE_ONLY" };

      const data: IInsertUpdateMedicineTemplate = {
        json_template_header: JSON.stringify([]),
        json_template_line: JSON.stringify(medicineList),
        status: true,
        user_id: 1,
        session_id: null,
        language_id: null,
        location_id: 3,
        org_id: 5,
        installation_id: 1,
        json_filter: JSON.stringify(jsonFilter),
      };

      try {
        const res = await InsertUpdateMedicineTemplateEP(data);
        const action = res ? (res?.action as string) : "";

        if (action) {
          if (action === "success") {
            toast.success(res.title);
          } else {
            toast[action as "success"](res.title);
          }
        } else {
          toast.error("Something went wrong. Please try again");
        }
      } catch (e) {
        toast.error("Something went wrong. Please try again");
      } finally {
        setSegmentProperties((prev) => ({ ...prev, isSaveLoading: false }));
      }
    } else {
      toast.info("Template header not founded.");
    }
  };

  const handleMenuItemClick = React.useCallback((type: MenuButtonClickType) => {
    const vValue = getValues();

    if (type === "RENAME") {
      setSegmentProperties((prev) => ({
        ...prev,
        isTempCreatePopupVisibility: true,
        popup_template_data: vValue?.atc_medication_template as IGetMedicineTemplateList,
      }));
    } else if (type === "INACTIVE") {
      setSegmentProperties((prev) => ({
        ...prev,
        isInactiveConfirmationDialogShow: true,
      }));
    } else if (type === "VIEW") {
      setSegmentProperties((prev) => ({
        ...prev,
        isViewPopupVisible: true,
      }));
    }
  }, []);

  const onHandleClickOk = React.useCallback(() => {
    inactiveTemplate();
  }, []);

  const inactiveTemplate = async () => {
    setSegmentProperties((prev) => ({ ...prev, isInactiveLoading: true }));
    const templateRefId = uuidv4();

    const template = getValues().atc_medication_template;

    if (!template) {
      return;
    }

    const templateDetails: ITempDetails[] = [
      {
        reference_id: templateRefId,
        medicine_template_header_id: template?.medicine_template_header_id ?? 0,
        medicine_template_name: template?.medicine_template_name,
        medicine_template_display_name:
          template?.medicine_template_display_name,
        medicine_template_code: template?.medicine_template_code,
        description: template?.description,
        available_for_emp_ids: null,
        status: false,
      },
    ];

    const data: IInsertUpdateMedicineTemplate = {
      json_template_header: JSON.stringify(templateDetails),
      json_template_line: JSON.stringify([]),
      status: true,
      user_id: 1,
      session_id: null,
      language_id: null,
      location_id: 3,
      org_id: 5,
      installation_id: 1,
      json_filter: "",
    };

    try {
      const res = await InsertUpdateMedicineTemplateEP(data);
      const action = res ? (res?.action as string) : "";

      if (action === "success") {
        refetchTemplateList();
        setSegmentProperties((prev) => ({
          ...prev,
          isInactiveConfirmationDialogShow: false,
        }));
        toast.success(res.title);
      } else {
        toast[action as "success"](res.title);
      }
    } catch {
      toast.error("Something went wrong. Please try again");
    } finally {
      setSegmentProperties((prev) => ({ ...prev, isInactiveLoading: false }));
      refetchTemplateList();
    }
  };

  const refetchTemplateList = React.useCallback(() => {
    medcineTemplateRefetch();
    setValue("atc_medication_template", null);
  }, []);

  React.useImperativeHandle(ref, () => ({
    getData: async () => {
      const res = await getMedicineList();

      return res;
    },
    reset: async () => {
      onHandleClearAll();
    },
  }));

  const getMedicineList = () => {
    let param: IMedicineRes = {
      is_validated: true,
      data: undefined,
    };

    if (itemList && itemList?.length > 0) {
      const resData: IMedicineData[] = itemList?.map((x: IMedicationList) => {
        //Added by Sandeep on 19 Sep 2024
        let doseLabel = null;
        try {
          if (
            x?.dose?.dose_code &&
            x?.drug_unit?.drug_unit_description &&
            x?.frequency?.frequency_code &&
            x?.duration?.duration_value &&
            x?.duration.duration_display_name
          ) {
            doseLabel = `${x?.dose?.dose_code}  ${x?.drug_unit?.drug_unit_description} x ${x?.frequency?.frequency_description} - ${x?.duration?.duration_value} ${x?.duration.duration_display_name}`;
          }
        } catch (es) {
          console.log(`🚀 Comment by Sandeep ~ doseLabel`, "catch", es);
        }

        console.log("doseLabel-", doseLabel);

        return {
          patient_medication_id: x?.patient_medication_id ?? 0,
          medicine: x?.medicine,
          drug_route_id: x?.drug_route?.drug_route_id,
          dose_qty: x?.dose?.dose_code,
          dose_qty_unit: x?.drug_unit?.drug_unit_id,
          dose_frequency_code: x?.frequency?.frequency_code,
          dose_duration: x?.duration?.duration_value,
          dose_duration_unit: x?.duration?.duration_unit_id,
          doseSummary: doseLabel,
          remarks: x?.remarks,
          routine_codes: x?.routine?.routine_values,
          meal: x?.when_to_take?.take_code,
          atc_reason: x?.atc_reason,
          method_code: x?.atc_method?.value,
        };

      }) as IMedicineData[];

      if (resData && resData?.length > 0) {
        const dupicateMedicine: IMedicineData[] = findDuplicateMedicineNames(
          resData as IMedicineData[]
        );

        if (
          dupicateMedicine &&
          dupicateMedicine?.length > 0 &&
          dupicateMedicine[0]
        ) {
          const dupicateItem = resData?.find(
            (x) =>
              x?.medicine?.item_id === dupicateMedicine[0].medicine?.item_id
          );
          toast.error(
            `This Medicine [ ${dupicateItem?.medicine?.medicine_name} ] Already Exists`
          );
          param = {
            is_validated: false,
            data: undefined,
          };
        } else {
          param = {
            is_validated: true,
            data: resData,
          };
        }
      }
    }

    return param;
  };

  const findDuplicateMedicineNames = (medications: IMedicineData[]) => {
    const seen = new Set();
    const duplicates: IMedicineData[] = [];

    medications.forEach((med) => {
      const key = `${med.medicine.item_id}-${med.dose_qty}-${med.dose_qty_unit}-${med.dose_frequency_code}`;
      if (seen.has(key)) {
        duplicates.push(med);
      } else {
        seen.add(key);
      }
    });

    return duplicates;
  };

  const removeItemByIndex = (removeIndex: number) => {
    if (itemList) {
      let newArray = itemList
        ?.slice(0, removeIndex)
        .concat(itemList.slice(removeIndex + 1));
      if (newArray) {
        newArray?.map((x, index) => {
          newArray[index] = { ...x, row_code_type: "MANUAL" };
        });
        setItemList(() => [...newArray]);
      }
    }
  };
  console.log("item_list", itemList)

  const { data: medicineType } = useQuery({
    queryKey: ["medicibeType"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetQuickCodesEP("MEDICINE_FORM_TYPE", true, 5, 1);
    },
  });

  const fieldValidations = React.useCallback(
    (flag: FileldType) => {
      const defaultReturn = undefined;

      switch (flag) {
        case "MEDICINE_TYPE": {
          return columns?.ddl_medicine_type?.column_visibility &&
            columns?.ddl_medicine_type?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.ddl_medicine_type
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.ddl_medicine_type?.column_display_name_1,
                columns?.ddl_medicine_type?.column_not_null
              ),
            }
            : defaultReturn;
        }
        case "MEDICINE_NAME": {
          return columns?.atc_medicine_name?.column_visibility &&
            columns?.atc_medicine_name?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.atc_medicine_name
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.atc_medicine_name?.column_display_name_1,
                columns?.atc_medicine_name?.column_not_null
              ),
            }
            : defaultReturn;
        }
        case "DOSE": {
          return columns?.atc_dose?.column_visibility &&
            columns?.atc_dose?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.atc_dose
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.atc_dose?.column_display_name_1,
                columns?.atc_dose?.column_not_null
              ),
            }
            : defaultReturn;
        }
        case "DOSE_UNIT": {
          return columns?.ddl_dose_unit?.column_visibility &&
            columns?.ddl_dose_unit?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.ddl_dose_unit
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.ddl_dose_unit?.column_display_name_1,
                columns?.ddl_dose_unit?.column_not_null
              ),
            }
            : defaultReturn;
        }
        case "FREQUENCY": {
          return columns?.ddl_frequency?.column_visibility &&
            columns?.ddl_frequency?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.ddl_frequency
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.ddl_frequency?.column_display_name_1,
                columns?.ddl_frequency?.column_not_null
              ),
            }
            : defaultReturn;
        }
        case "ROUTINE": {
          return columns?.ddl_routine?.column_visibility &&
            columns?.ddl_routine?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.ddl_routine
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.ddl_routine?.column_display_name_1,
                columns?.ddl_routine?.column_not_null
              ),
            }
            : defaultReturn;
        }
        case "MEAL": {
          return columns?.ddl_meal?.column_visibility &&
            columns?.ddl_meal?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.ddl_meal
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.ddl_meal?.column_display_name_1,
                columns?.ddl_meal?.column_not_null
              ),
            }
            : defaultReturn;
        }
        case "DURATION": {
          return columns?.txt_duration?.column_visibility &&
            columns?.txt_duration?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.txt_duration
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.txt_duration?.column_display_name_1,
                columns?.txt_duration?.column_not_null
              ),
            }
            : defaultReturn;
        }
        case "DURATION_UNIT": {
          return columns?.ddl_duration_unit?.column_visibility &&
            columns?.ddl_duration_unit?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.ddl_duration_unit
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.ddl_duration_unit?.column_display_name_1,
                columns?.ddl_duration_unit?.column_not_null
              ),
            }
            : defaultReturn;
        }
        case "DRUG_ROUTE": {
          return columns?.ddl_drug_route?.column_visibility &&
            columns?.ddl_drug_route?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.ddl_drug_route
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.ddl_drug_route?.column_display_name_1,
                columns?.ddl_drug_route?.column_not_null
              ),
            }
            : defaultReturn;
        }
        case "REMARKS": {
          return columns?.txt_remarks?.column_visibility &&
            columns?.txt_remarks?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.txt_remarks
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.txt_remarks?.column_display_name_1,
                columns?.txt_remarks?.column_not_null
              ),
            }
            : defaultReturn;
        }
        case "REASON": {
          return columns?.atc_reason?.column_visibility &&
            columns?.atc_reason?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.atc_reason
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.atc_reason?.column_display_name_1,
                columns?.atc_reason?.column_not_null
              ),
            }
            : defaultReturn;
        }
        case "METHOD": {
          return columns?.atc_method?.column_visibility &&
            columns?.atc_method?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.atc_method
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.atc_method?.column_display_name_1,
                columns?.atc_method?.column_not_null
              ),
            }
            : defaultReturn;
        }

        default: {
          return defaultReturn;
        }
      }
    },
    [columns]
  );

  const atcMedicineWatch = watch("atc_medication");

  console.log('columns?.ddl_medicine_type-', columns?.ddl_medicine_type);


  React.useEffect(() => {
    if (isPrefill === true && atcMedicineWatch) {
      if (!selectedRow) {
        getDrugSetupStartTransition("DIRECT");
      } else {
        if (selectedRow?.medicine?.item_id !== atcMedicineWatch?.item_id) {
          setSegmentProperties((prev) => ({
            ...prev,
            isHidePopUpVisible: true,
            removeIndex: 0,
            itemName: atcMedicineWatch?.medicine_name ?? "",
          }));
        }
      }
    }
  }, [atcMedicineWatch]);

  const getDrugSetupStartTransition = (source: "POPUP" | "DIRECT") => {
    React.startTransition(() => {
      getDrugDefaultSetup({
        medicine_id: atcMedicineWatch?.medicine_id ?? 0,
        source: source,
      });
    });
  };

  const getDrugDefaultSetup = async ({
    medicine_id,
    source,
  }: {
    medicine_id: number;
    source: "POPUP" | "DIRECT";
  }) => {
    try {
      setIsAutoFilling(true);

      const date =
        prescriptionDate && prescriptionDate !== ""
          ? format(new Date(prescriptionDate as string), "yyyy-MM-dd")
          : new Date();

      const jsonFilter = {
        patient_id: patientId ?? 0,
        ref_date: date,
      };

      const res = await GetDrugDefaultDosesListEP(
        medicine_id,
        true,
        5,
        1,
        JSON.stringify(jsonFilter)
      );

      const data = res?.data;

      setTimeout(() => {
        if (data) {
          const arr = data?.tgl_btn_routine_codes?.split(",");

          isDefaultSetupLoading.current = true;

          setValue("atc_dose", data?.atc_dose ?? defaultValue?.atc_dose);

          setValue(
            "ddl_frequency_code", data?.ddl_frequency_code ?? defaultValue?.ddl_frequency_code
          );

          setValue(
            "tgl_btn_routine_codes",
            arr ?? defaultValue?.tgl_btn_routine_codes
          );
          setValue(
            "ddl_taken_code",
            data?.ddl_taken_code ?? defaultValue?.ddl_taken_code
          );
          setValue(
            "txt_duration",
            data?.txt_duration ?? defaultValue?.txt_duration
          );

          const durationObj = durationList?.data?.find((x: IUom)=>x?.uom_code === data?.ddl_duration_uom_code ) as IUom;

          setValue(
            "ddl_duration_id",
            durationObj.uom_id ?? defaultValue?.ddl_duration_id
          );
          setValue(
            "drug_route_id",
            data?.drug_route_id ?? defaultValue?.drug_route_id
          );
          setValue("txt_remarks", data?.txt_remarks ?? defaultValue?.txt_remarks);

          const reasonObj= snomedList?.data?.find((x:ISynomedData)=>x?.snomed_code === data?.reason_snomed_code);
          setValue("atc_reason", reasonObj);


          const methodObj = methodList?.find((x:IQuickCode)=>x?.value === data?.method_code);
          setValue("atc_method", methodObj);


        } else {
          isDefaultSetupLoading.current = false;
          if (source === "POPUP") {
            toast.warning(
              "Default Setup Not Available Against " +
              selectedRow?.medicine?.medicine_name
            );
          } else {
            clearAndSetDefaultDrug();
          }
        }
      }, 150)


    } catch (error) {
      toast.error("An error occurred while getting the default setup.");
    } finally {
      setIsAutoFilling(false);
    }
  };

  const clearAndSetDefaultDrug = () => {
    setValue("atc_dose", "");
    setValue("ddl_frequency_code", defaultValue?.ddl_frequency_code);
    setValue("tgl_btn_routine_codes", defaultValue?.tgl_btn_routine_codes);
    setValue("ddl_taken_code", defaultValue?.ddl_taken_code);
    setValue("txt_duration", defaultValue?.txt_duration);
    setValue("ddl_duration_id", defaultValue?.ddl_duration_id);
    setValue("drug_route_id", defaultValue?.drug_route_id);
    setValue("txt_remarks", defaultValue?.txt_remarks);
    setValue("atc_reason", defaultValue?.atc_reason);
    setValue("atc_method", defaultValue?.atc_method);


    setDefaultValue();
  };

  const onHandleClosePopOver = () => {
    setSegmentProperties((prev) => ({
      ...prev,
      isHidePopUpVisible: false,
      removeIndex: 0,
      itemName: "",
    }));
  };

  // React.useEffect(() => {
  //   if (atcMedicineWatch && atcMedicineWatch.medicine_type_code) {
  //     const currentType = getValues("ddl_medicine_type");

  //     if (!currentType || currentType === "") {
  //       setValue("ddl_medicine_type", atcMedicineWatch.medicine_type_code, {
  //         shouldValidate: true,
  //         shouldDirty: true,
  //       });
  //     }
  //   }
  // }, [atcMedicineWatch]);

  return (
    <React.Fragment>
      <FormProvider {...formMethods}>
        <LayoutSet2
          widgetIcon={
            <SVG_Advice_Icon
              fontColor="#077263"
              fontSize="xs"
            ></SVG_Advice_Icon>
          }
          toolbarSx={{
            flexGrow: 1,
          }}
          title={tab_medication?.tab_display_name_1}
          expanded={true}
          toolbar={
            <React.Fragment>
              {disabled !== true && (
                <Grid
                  container
                  spacing={{ xs: "0", sm: 1 }}
                  xs={12}
                  about="accordionToolbarContainer"
                  sx={{
                    display: "flex",
                    justifyContent: "flex-end",
                  }}
                >
                  {columns?.chk_btn_auto_fill?.column_visibility === true && (
                    <Grid
                      about="accordionToolbarContainer"
                      xs={12}
                      sm={"auto"}
                      md={"auto"}
                      sx={{
                        display: "flex",
                      }}
                    >
                      <Chip
                        variant={isPrefill ? "solid" : "outlined"}
                        sx={{
                          maxHeight: "24.8px",
                          "& .MuiChip-action": {
                            borderColor: "teal",
                          },
                        }}
                        startDecorator={
                          isPrefill === true && (
                            <Done
                              fontSize="small"
                              sx={{
                                color: "white",
                              }}
                            />
                          )
                        }
                        onClick={() => {
                          setIsPrefill(!isPrefill);
                        }}
                      >
                        {columns?.chk_btn_auto_fill?.column_display_name_1 ??
                          "Auto Fill"}
                      </Chip>
                    </Grid>
                  )}

                  {medcineTemplateList?.data &&
                    medcineTemplateList?.data?.length > 0 && (
                      <React.Fragment>
                        {columns?.lbl_template?.column_visibility && (
                          <Grid
                            about="accordionToolbarContainer"
                            xs={12}
                            sm={"auto"}
                            md={"auto"}
                            sx={{
                              display: "flex",
                            }}
                          >
                            <FormLabelAT
                              sx={{
                                minWidth: "82px",
                              }}
                            >
                              Template :{" "}
                            </FormLabelAT>
                          </Grid>
                        )}

                        {columns?.atc_template?.column_visibility && (
                          <Grid
                            about="accordionToolbarContainer"
                            xs={12}
                            sm={"auto"}
                            md={"auto"}
                            sx={{
                              marginBottom: { xs: "10px", sm: "0px" },
                            }}
                          >
                            <AutoCompleteRF<IGetMedicineTemplateList>
                              name="atc_medication_template"
                              about="accordionToolbarContainer"
                              optionList={
                                medcineTemplateList?.data
                                  ? medcineTemplateList?.data
                                  : []
                              }
                              getOptionLabel={(
                                option: IGetMedicineTemplateList
                              ) => `${option.medicine_template_display_name}`}
                              slotProps={{
                                listbox: {
                                  about: "accordionToolbarContainer",
                                },
                              }}
                              isOptionEqualToValue={(
                                option: IGetMedicineTemplateList,
                                value: IGetMedicineTemplateList
                              ) =>
                                option.medicine_template_display_name ===
                                value.medicine_template_display_name &&
                                option.medicine_template_code ===
                                value.medicine_template_code
                              }
                              renderOption={(
                                propss: Omit<
                                  React.HTMLAttributes<HTMLLIElement>,
                                  "color"
                                >,
                                option: IGetMedicineTemplateList
                              ) => (
                                <AutocompleteOption
                                  about="accordionToolbarContainer"
                                  {...propss}
                                  key={option.medicine_template_display_name}
                                >
                                  {option.medicine_template_display_name}
                                </AutocompleteOption>
                              )}
                              defaultValue={null}
                            ></AutoCompleteRF>
                          </Grid>
                        )}
                      </React.Fragment>
                    )}

                  {columns?.menu_template?.column_visibility &&
                    itemList &&
                    itemList?.length > 0 && (
                      <Grid
                        about="accordionToolbarContainer"
                        xs={12}
                        sm={"auto"}
                        md={"auto"}
                        sx={{
                          display: "flex",
                          justifyContent: { xs: "center", md: "left" },
                        }}
                      >
                        <SplitButtonGroup
                          about="accordionToolbarContainer"
                          checkCodeType={checkCodeType}
                          saveBnLoading={
                            segmentProperty?.isSaveLoading ?? false
                          }
                          handleOnClick={handleOnClick}
                          handleMenuItemClick={handleMenuItemClick}
                        ></SplitButtonGroup>
                      </Grid>
                    )}
                </Grid>
              )}
            </React.Fragment>
          }
        >
          <Grid
            container
            sx={{
              ...containerSpacing2CSS,
              pointerEvents: disabled === true ? "none" : undefined,
            }}
          >
            {disabled !== true && (
              <React.Fragment>
                {columns?.ddl_medicine_type?.column_visibility && (
                  <Grid xs={12} sm={4} md={1.2}>
                    <SelectRF
                      name="ddl_medicine_type"
                      rules={fieldValidations("MEDICINE_TYPE")}
                      label={columns?.ddl_medicine_type?.column_display_name_1}
                    >
                      <Option value={'ALL'}>
                        -Select-
                      </Option>
                      {medicineType?.data &&
                        medicineType?.data?.map((x: IQuickCode) => (
                          <Option key={x?.quick_code_value_id} value={x?.value}>
                            {x?.description}
                          </Option>
                        ))}
                    </SelectRF>
                  </Grid>
                )}

                {columns?.atc_medicine_name?.column_visibility && (
                  <Grid
                    xs={12}
                    sm={8}
                    md={3.2}
                    ref={
                      segmentProperty.removeIndex === 0
                        ? refs.setReference
                        : null
                    }
                  >
                    <Stack
                      sx={{
                        flexDirection: "row",
                        justifyContent: "space-between",
                      }}
                    >
                      <FormLabelAT>
                        {columns?.atc_medicine_name?.column_display_name_1}
                      </FormLabelAT>

                      {isAutoFilling === true && (
                        <LinearProgress
                          color="primary"
                          thickness={16}
                          sx={{
                            maxWidth: "80px",
                          }}
                          variant="outlined"
                        >
                          <Typography
                            textColor="common.white"
                            sx={{
                              fontSize: "10px",
                              color: "#086b79",
                              fontWeight: "400",
                              mixBlendMode: "darken",
                            }}
                          >
                            Auto Filing
                          </Typography>
                        </LinearProgress>
                      )}
                    </Stack>
                    <AutoCompleteRF<IMedicine>
                      name="atc_medication"
                      rules={fieldValidations("MEDICINE_NAME")}
                      eleAutoCompleteRef={medicineRef}
                      isRequired={true}
                      isVirtualization={true}
                      optionList={(medicineList?.data as IMedicine[]) ?? []}
                      getOptionLabel={(option: IMedicine) =>
                        `${option?.medicine_name}`
                      }
                      isOptionEqualToValue={(
                        option: IMedicine,
                        value: IMedicine
                      ) => option?.medicine_name === value?.medicine_name}
                      renderOption={(
                        propss: Omit<
                          React.HTMLAttributes<HTMLLIElement>,
                          "color"
                        >,
                        option: IMedicine
                      ) => (
                        <AutocompleteOption
                          {...propss}
                          key={option?.medicine_id}
                        >
                          {option.medicine_name}
                        </AutocompleteOption>
                      )}
                      defaultValue={null}
                    ></AutoCompleteRF>
                  </Grid>
                )}

                {columns?.atc_dose?.column_visibility && (
                  <Grid xs={12} sm={6} md={1.2}>
                    <AutoCompleteRF
                      name="atc_dose"
                      rules={fieldValidations("DOSE")}
                      isRequired={true}
                      label={columns?.atc_dose?.column_display_name_1}
                      freeSolo
                      autoHighlight
                      autoSelect
                      getOptionLabel={(option: string) => option}
                      optionList={
                        doseList?.data?.map(
                          (option: IQuickCode) => option.description
                        ) ?? []
                      }
                      renderOption={(
                        propss: Omit<
                          React.HTMLAttributes<HTMLLIElement>,
                          "color"
                        >,
                        option: string
                      ) => (
                        <AutocompleteOption {...propss} key={option}>
                          {option}
                        </AutocompleteOption>
                      )}
                      onInputChange={(
                        event: React.SyntheticEvent<Element, Event>,
                        newValue: string
                      ) => {
                        setDose(newValue);
                      }}
                      onChange={(
                        event: React.SyntheticEvent,
                        newValue: string
                      ) => {
                        setDose(newValue);
                      }}
                      endDecorator={
                        columns?.ddl_dose_unit?.column_visibility && (
                          <SelectRF
                            name="ddl_drug_unit_id"
                            rules={fieldValidations("DOSE_UNIT")}
                            sx={{
                              ...inputEndDecorator2CSS,
                              maxWidth: "unset",
                            }}
                          >
                            {drugUnit?.data &&
                              drugUnit?.data?.map((x: IDrugUnit) => (
                                <Option key={x?.id} value={x?.id}>
                                  {x?.value}
                                </Option>
                              ))}
                          </SelectRF>
                        )
                      }
                      inputVal={dose}
                      defaultValue={dose}
                    ></AutoCompleteRF>
                  </Grid>
                )}

                {columns?.ddl_frequency?.column_visibility && (
                  <Grid xs={12} sm={6} md={1.5}>
                    <SelectRF
                      name="ddl_frequency_code"
                      rules={fieldValidations("FREQUENCY")}
                      label={columns?.ddl_frequency?.column_display_name_1}
                      onChange={() => {
                        isDefaultSetupLoading.current = false;
                      }}
                    >
                      {frequencyList?.data &&
                        frequencyList?.data?.map((x: IQuickCode) => (
                          <Option key={x?.quick_code_value_id} value={x?.value}>
                            {x?.description}
                          </Option>
                        ))}
                    </SelectRF>
                  </Grid>
                )}

                {columns?.ddl_routine?.column_visibility && (
                  <Grid xs={12} sm={6} md={2.8}>
                    <Stack
                      sx={{
                        flexDirection: "row",
                        flexWrap: "wrap",
                        width: "100%",
                        "& .MuiFormControl-root": {
                          width: "100%",
                        },
                      }}
                    >
                      <ToggleButtonGroupRF
                        name="tgl_btn_routine_codes"
                        rules={fieldValidations("ROUTINE")}
                        label={columns?.ddl_routine?.column_display_name_1}
                        isRequired
                        variant={"soft"}
                        color="primary"
                        togglesx={{
                          display: "flex",
                          flex: "1 1 auto",
                          "& .MuiButton-root": {
                            flexGrow: 1,

                          },
                        }}
                        size="sm"
                      >
                        {routineList?.data &&
                          routineList?.data?.map((x: IQuickCode) => (
                            <Button
                              title={x?.value}
                              size="sm"
                              key={x?.quick_code_value_id}
                              value={x?.value}
                              sx={{
                                flexGrow: 1,
                                fontSize: '11px'
                              }}
                            >
                              {x?.description}
                            </Button>
                          ))}
                      </ToggleButtonGroupRF>
                    </Stack>
                  </Grid>
                )}

                {columns?.ddl_meal?.column_visibility && (
                  <Grid xs={12} sm={6} md={2}>
                    <SelectRF
                      name="ddl_taken_code"
                      rules={fieldValidations("MEAL")}
                      label={columns?.ddl_meal?.column_display_name_1}
                    >
                      {medicineTakenList?.data &&
                        medicineTakenList?.data?.map((x: IQuickCode) => (
                          <Option key={x?.quick_code_value_id} value={x?.value}>
                            {x?.description}
                          </Option>
                        ))}
                    </SelectRF>
                  </Grid>
                )}

                {columns?.txt_duration?.column_visibility && (
                  <Grid xs={12} sm={6} md={2}>
                    <InputRF
                      name="txt_duration"
                      rules={fieldValidations("DURATION")}
                      label={columns?.txt_duration?.column_display_name_1}
                      isRequired={true}
                      sx={{
                        "& .MuiSelect-root": {
                          minWidth: "80px",
                        },
                      }}
                      endDecorator={
                        columns?.ddl_duration_unit?.column_visibility && (
                          <SelectRF
                            name="ddl_duration_id"
                            rules={fieldValidations("DURATION_UNIT")}
                          >
                            {durationList?.data &&
                              durationList?.data?.map((x: IUom) => (
                                <Option key={x?.uom_id} value={x?.uom_id}>
                                  {x?.uom_display_name}
                                </Option>
                              ))}
                          </SelectRF>
                        )
                      }
                    />
                  </Grid>
                )}

                {columns?.ddl_drug_route?.column_visibility && (
                  <Grid xs={12} sm={6} md={1.5}>
                    <SelectRF
                      name="drug_route_id"
                      rules={fieldValidations("DRUG_ROUTE")}
                      label={columns?.ddl_drug_route?.column_display_name_1}
                    >
                      {drugRouteList?.data &&
                        drugRouteList?.data?.map((x: IDrugRoute) => (
                          <Option
                            key={x?.drug_route_id}
                            value={x?.drug_route_id}
                          >
                            {x?.drug_route_desc}
                          </Option>
                        ))}
                    </SelectRF>
                  </Grid>
                )}

                {columns?.atc_reason?.column_visibility && (
                  <Grid xs={12} sm={6} md={2}>
                    <AutoCompleteRF<ISynomedData>
                      name="atc_reason"
                      isVirtualization={true}
                      isRequired={true}
                      rules={fieldValidations("REASON")}

                      label={columns?.atc_reason?.column_display_name_1}
                      optionList={(snomedList?.data as ISynomedData[]) ?? []}
                      getOptionLabel={(option: ISynomedData) =>
                        `${option?.snomed_display_name}`
                      }
                      isOptionEqualToValue={(option: ISynomedData, value: ISynomedData) =>
                        option?.snomed_display_name === value?.snomed_display_name
                      }
                      renderOption={(
                        propss: Omit<React.HTMLAttributes<HTMLLIElement>, "color">,
                        option: ISynomedData
                      ) => (
                        <AutocompleteOption {...propss} key={option?.snomed_code}>
                          {option.snomed_display_name}
                        </AutocompleteOption>
                      )}
                      defaultValue={null}
                      disabled={disabled}
                    ></AutoCompleteRF>
                  </Grid>
                )}

                {columns?.atc_method?.column_visibility && (
                  <Grid xs={12} sm={6} md={1.5}>
                    <AutoCompleteRF<IQuickCode>
                      name="atc_method"
                      isRequired={true}
                      rules={fieldValidations("METHOD")}
                      label={columns?.atc_method?.column_display_name_1}
                      optionList={(methodList as IQuickCode[]) ?? []}
                      getOptionLabel={(option: IQuickCode) =>
                        `${option?.description}`
                      }
                      isOptionEqualToValue={(option: IQuickCode, value: IQuickCode) =>
                        option?.description === value?.description
                      }
                      renderOption={(
                        propss: Omit<React.HTMLAttributes<HTMLLIElement>, "color">,
                        option: IQuickCode
                      ) => (
                        <AutocompleteOption {...propss} key={option?.value}>
                          {option.description}
                        </AutocompleteOption>
                      )}
                      defaultValue={null}
                      disabled={disabled}
                    ></AutoCompleteRF>
                  </Grid>
                )}

                {columns?.txt_remarks?.column_visibility && (
                  <Grid xs={12} sm={6} md={3}>
                    <InputRF
                      name="txt_remarks"
                      rules={fieldValidations("REMARKS")}
                      label={columns?.txt_remarks?.column_display_name_1}
                    />
                  </Grid>
                )}

                <Grid
                  xs={12}
                  sm={2}
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                  }}
                >
                  <Stack
                    sx={{
                      flexDirection: "row",
                      justifyContent: "space-around",
                      columnGap: "10px",
                      width: "100%",
                    }}
                  >
                    {columns?.btn_add?.column_visibility && (
                      <Tooltip arrow title="Add To List">
                        <IconButton
                          size="sm"
                          variant="soft"
                          sx={{
                            ...buttonSx,
                            paddingLeft: "10px",
                            paddingRight: "10px",
                          }}
                          onClick={onHandleAdd}
                        >
                          <AddIcon></AddIcon>{" "}
                          {(selectedRow?.medicine?.item_id ?? 0) > 0
                            ? columns?.btn_add?.column_display_name_2 ??
                            "Update"
                            : columns?.btn_add?.column_display_name_1}
                        </IconButton>
                      </Tooltip>
                    )}

                    {columns?.btn_clear?.column_visibility && (
                      <Tooltip arrow title="Clear All">
                        <IconButton
                          variant="soft"
                          color="danger"
                          sx={buttonSx}
                          onClick={onHandleClearAll}
                        >
                          <ClearAllIcon></ClearAllIcon>
                        </IconButton>
                      </Tooltip>
                    )}
                  </Stack>
                </Grid>
              </React.Fragment>
            )}
            {disabled === true &&
              (Number(itemList?.length ?? 0) < 1 && isLoading === false) && (
                <Grid xs={12} sx={{ display: 'flex', justifyContent: 'center' }}>
                  <Typography level="body-md" color="danger">Medicine Not Available.</Typography>
                </Grid>
              )}
            {itemList && itemList?.length > 0 && (
              <React.Fragment>
                {disabled !== true && (
                  <Grid xs={12} mt={"10px"}>
                    <Divider />
                  </Grid>
                )}

                <Grid xs={12}>
                  <Emr_medication_item_list_sgm
                    removeItemByIndex={removeItemByIndex}
                    medicationList={itemList}
                    onHandleRowSelected={onHandleRowSelected}
                    disabled={disabled}
                    selectedItemRow={selectedRow as IMedicationList}
                  ></Emr_medication_item_list_sgm>

                </Grid>
              </React.Fragment>
            )}
          </Grid>
        </LayoutSet2>
      </FormProvider>
      {segmentProperty?.isTempCreatePopupVisibility === true && (
        <Emr_medication_template_entry_popup_sgm
          itemList={itemList as IMedicationList[]}
          popup_template_data={segmentProperty?.popup_template_data}
          refetchTemplateList={refetchTemplateList}
          onHandleModalClose={() => {
            setSegmentProperties((prev) => ({
              ...prev,
              isTempCreatePopupVisibility: false,
            }));
          }}
        ></Emr_medication_template_entry_popup_sgm>
      )}
      <Modal
        open={segmentProperty?.isInactiveConfirmationDialogShow === true}
        onClose={() => {
          setSegmentProperties((prev) => ({
            ...prev,
            isInactiveConfirmationDialogShow: false,
          }));
        }}
      >
        <ModalDialog variant="outlined" role="alertdialog">
          <DialogTitle>
            <WarningRoundedIcon />
            Confirmation
          </DialogTitle>
          <Divider />
          <DialogContent>
            Are you sure you want to inactive this template?
          </DialogContent>
          <DialogActions>
            <Button
              loading={segmentProperty?.isInactiveLoading}
              variant="solid"
              color="primary"
              onClick={() => onHandleClickOk()}
            >
              YES
            </Button>
            <Button
              variant="plain"
              color="neutral"
              onClick={() =>
                setSegmentProperties((prev) => ({
                  ...prev,
                  isInactiveConfirmationDialogShow: false,
                }))
              }
            >
              NO
            </Button>
          </DialogActions>
        </ModalDialog>
      </Modal>

      {segmentProperty?.isViewPopupVisible === true && (
        <Emr_medication_template_view_popup_sgm
          onHandleModalClose={() => {
            setSegmentProperties((prev) => ({
              ...prev,
              isViewPopupVisible: false,
            }));
          }}
          templateHeaderId={
            templateHeaderWatch?.medicine_template_header_id ?? 0
          }
          medicineList={medicineList?.data ?? []}
          doseList={doseList?.data ?? []}
          drugUnit={drugUnit?.data ?? []}
          frequencyList={frequencyList?.data ?? []}
          medicineTakenList={medicineTakenList?.data ?? []}
          durationList={durationList?.data ?? []}
          drugRouteList={drugRouteList?.data ?? []}
          routineList={routineList?.data ?? []}
          medicineType={medicineType?.data ?? []}
        ></Emr_medication_template_view_popup_sgm>
      )}

      <Stack>
        {segmentProperty?.isHidePopUpVisible === true && (
          <FloatingFocusManager context={context} modal={false}>
            <FloatingPortal key={segmentProperty.removeIndex}>
              <div
                className="draggableCancel"
                style={{ zIndex: 999, ...floatingStyles }}
                ref={refs.setFloating}
                {...getFloatingProps()}
              >
                <Card
                  variant="soft"
                  color="primary"
                  size="sm"
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                    paddingTop: "0px",
                  }}
                >
                  <FloatingArrow
                    fill="#c7dff7"
                    ref={arrowRef}
                    context={context}
                    width={ARROW_WIDTH}
                    height={ARROW_HEIGHT}
                  />
                  <CardContent orientation="vertical">
                    <CardContent>
                      <Alert
                        size="sm"
                        variant="plain"
                        startDecorator={<WarningAmberIcon fontSize="small" />}
                        sx={{
                          maxWidth: "320px",
                          backgroundColor: "inherit",
                          padding: 0,
                        }}
                      >
                        <p>
                          {`Do You want to auto fill against `}
                          <strong>
                            {segmentProperty?.itemName ?? ""}
                            {" ?"}
                          </strong>
                        </p>
                      </Alert>
                    </CardContent>
                  </CardContent>

                  <CardActions
                    sx={{
                      display: "flex",
                      justifyContent: "flex-end",
                    }}
                  >
                    <Button
                      size="sm"
                      color="danger"
                      variant="soft"
                      onClick={onHandleClosePopOver}
                      startDecorator={<CloseIcon sx={{ ...iconSize_15px }} />}
                    >
                      No
                    </Button>
                    <Button
                      size="sm"
                      onClick={() => {
                        getDrugSetupStartTransition("POPUP");
                        onHandleClosePopOver();
                      }}
                      startDecorator={<DoneIcon sx={{ ...iconSize_15px }} />}
                    >
                      Yes
                    </Button>
                  </CardActions>
                </Card>
              </div>
            </FloatingPortal>
          </FloatingFocusManager>
        )}
      </Stack>
    </React.Fragment>
  );
};
export default React.memo(Emr_medication_segment);
Emr_medication_segment.displayName = "Emr_medication_segment";
