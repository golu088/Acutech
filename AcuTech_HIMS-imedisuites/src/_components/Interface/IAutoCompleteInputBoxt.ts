//@ts-nocheck
//@ts-ignore

import { UseFormSetValue } from "react-hook-form";

export enum IUserInputMethod {
  "AUTOCOMPLETE",
  "TRIBUTE",
}

export interface IKeyValuePair {
  key: string | number;
  value: string;
  item_id?: number | null;
}

export interface IInputLayout {
  label?: string | null | undefined;
  isEditableLabel?: boolean;
  For: string;
  Body?: string;
  list: [];
  selectedValue?: [] | string;
  keyValue?: {
    key: string;
    value: string;
  };
  onBlur?: (JSON) => void;
  selectedMode?: IUserInputMethod;
  toggleDisabled?: boolean;
  toggleHide?: boolean;
  onLabelChange?: (JSON) => void;
  toolbarHide?: boolean;
  isDateListVisible?: boolean;
  fieldItem?: IEDishchargeAdditionalField;
  defaultSpokenLanguage?: string | null;
  multiple?: boolean;
}
export interface IKeyValuePair {
  key: string | number;
  value: string;
  item_id?: number | null;
}
export interface IAutoCompleteInputBoxButtonsrops {
  listening: boolean;
  handleToggle: (
    event: React.MouseEvent<HTMLAnchorElement, MouseEvent>
  ) => void;
  eleAutoCompleteRef: React.MutableRefObject<any>;
  handleChangeMode: (
    event: React.MouseEvent<HTMLElement, MouseEvent>,
    value: any
  ) => void;
  mode: IUserInputMethod;
  toggleDisabled?: boolean;
  toggleHide?: boolean;
  resetTranscript: () => void;
  eleRef?: React.MutableRefObject<any>;
  label: string;
  isEditableLabel?: boolean;
  setLabelName?: any;
  toolbarHide: boolean;
  setFieldValue: UseFormSetValue;
}
