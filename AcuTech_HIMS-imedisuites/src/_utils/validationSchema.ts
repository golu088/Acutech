//@ts-ignore
//@ts-nocheck
/*
 * @Author: Sandeep Kumar
 * @Date: 2023-09-25 23:45:42
 * @Last Modified by: Sandeep Kumar
 * @Last Modified time: 2024-09-06 15:41:42
 */

import { calculateFullAge, checkIFNotNullANDNotEmpty } from "./appConstants";

const IndianMobilePhonepattern = /^\(?([6-9]{1})\)?[-. ]?([0-9]{9})$/;
const EmailPattern =
  /^([A-Za-z0-9_\-\.])+\@([A-Za-z0-9_\-\.])+\.([A-Za-z]{2,4})$/;
const AadharNumberPattern = /^[2-9]{1}[0-9]{3}[0-9]{4}[0-9]{4}$/;
const PanNumberPattern = /^([a-zA-Z]){5}([0-9]){4}([a-zA-Z]){1}?$/;
const IndianPassportNumberPattern = /^[A-Z][0-9]{8}$/;
const IndianDLNumberPattern =
  /^(([A-Z]{2}[0-9]{2})( )|([A-Z]{2}-[0-9]{2}))((19|20)[0-9][0-9])[0-9]{7}$/;
const IndianVoterIdPattern = /^([a-zA-Z]){3}([0-9]){7}?$/;
const IndianMobileOrLendlineNumberPattern =
  /^(?:\s+|)((0|(?:(\+|)91))(?:\s|-)*(?:(?:\d(?:\s|-)*\d{9})|(?:\d{2}(?:\s|-)*\d{8})|(?:\d{3}(?:\s|-)*\d{7}))|\d{10})(?:\s+|)/;
const LatLngPattern =
  /^[-+]?([1-8]?\d(\.\d+)?|90(\.0+)?),\s*[-+]?(180(\.0+)?|((1[0-7]\d)|([1-9]?\d))(\.\d+)?)$/;
const FaxPattern =
  /^(\+?\d{1,}(\s?|\-?)\d*(\s?|\-?)\(?\d{2,}\)?(\s?|\-?)\d{3,}\s?\d{3,})$/;
const PinCodePattern = /^[1-9][0-9]{5}$/;
const WebsitePattern =
  /^((https?|ftp|smtp):\/\/)?(www.)?[a-z0-9]+\.[a-z]+(\/[a-zA-Z0-9#]+\/?)*$/;
const LattitudePattern =
  /^(\+|-)?(?:90(?:(?:\.0{1,6})?)|(?:[0-9]|[1-8][0-9])(?:(?:\.[0-9]{1,6})?))$/;
const LongitudePattern =
  /^(\+|-)?(?:180(?:(?:\.0{1,6})?)|(?:[0-9]|[1-9][0-9]|1[0-7][0-9])(?:(?:\.[0-9]{1,6})?))$/;
import { parse, isValid } from "date-fns";
export const v_required_1 = (value: string | undefined | null) =>
  (value?.length as number) > 0 || "Required 📧";
export const v_firstname_1 = (value: string | undefined | null) => {
  let valid = true;
  if (value == undefined || value?.length == 0) {
    return "First is required.";
  } else if (value?.length < 1) {
    return "Must be atleast 2 Chars.";
  }
  return valid;
};

export const v_lastname_1 = (value: string | undefined | null) => {
  let valid = true;
  if (value == undefined || value?.length == 0) {
    return "Lastname is required.";
  }
  return valid;
};

export const ValidMobileNumber = (value: string | undefined | null) => {
  if (IndianMobilePhonepattern.test(value as string) == true) {
    return true;
  } else {
    return false;
  }
};
export const ValidEmailId = (value: string | undefined | null) => {
  if (EmailPattern.test(value as string) == true) {
    return true;
  } else {
    return false;
  }
};

export const ValidPanNumber = (value: string | undefined | null) => {
  if (PanNumberPattern.test(value as string) == true) {
    return true;
  } else {
    return false;
  }
};
export const ValidAadharNumber = (value: string | undefined | null) => {
  if (AadharNumberPattern.test(value as string) == true) {
    return true;
  } else {
    return false;
  }
};
export const ValidPassportNumber = (value: string | undefined | null) => {
  if (IndianPassportNumberPattern.test(value as string) == true) {
    return true;
  } else {
    return false;
  }
};
export const ValidDLNumber = (value: string | undefined | null) => {
  if (IndianDLNumberPattern.test(value as string) == true) {
    return true;
  } else {
    return false;
  }
};
export const ValidVoterId = (value: string | undefined | null) => {
  if (IndianVoterIdPattern.test(value as string) == true) {
    return true;
  } else {
    return false;
  }
};
export const ValidMobileOrLendlineNumber = (
  value: string | undefined | null,
) => {
  if (IndianMobileOrLendlineNumberPattern.test(value as string) == true) {
    return true;
  } else {
    return false;
  }
};
export const ValidLatLng = (value: string | undefined | null) => {
  if (LatLngPattern.test(value as string) == true) {
    return true;
  } else {
    return false;
  }
};
export const ValidLattitude = (value: string | undefined | null) => {
  if (LattitudePattern.test(value as string) == true) {
    return true;
  } else {
    return false;
  }
};
export const ValidLongitude = (value: string | undefined | null) => {
  if (LongitudePattern.test(value as string) == true) {
    return true;
  } else {
    return false;
  }
};
export const ValidFax = (value: string | undefined | null) => {
  if (FaxPattern.test(value as string) == true) {
    return true;
  } else {
    return false;
  }
};
export const ValidPinCode = (value: string | undefined | null) => {
  if (PinCodePattern.test(value as string) == true) {
    return true;
  } else {
    return false;
  }
};
export const ValidWebsite = (value: string | undefined | null) => {
  if (WebsitePattern.test(value as string) == true) {
    return true;
  } else {
    return false;
  }
};

export const checkTextFielderequired = (value: string, label: string) => {
  console.log("checkTextFielderequired", value, label, typeof value);
  if (typeof value === "number") {
    const vValue: string = value as string;
    return (
      vValue.toString().trim().length !== 0 || `${label} can't be left blank`
    );
  }

  if (value) {
    return value.trim().length !== 0 || `${label} can't be left blank`;
  } else {
    return `${label} can't be left blank`;
  }
};

export const checkLength = (
  value: any,
  label: string,
  isRequired: boolean = true,
  len: number = 10,
) => {
  if (isRequired === true || value?.length > 0) {
    return value?.trim().length === len || `${label} should be ${len}`;
  }
  return true;
};

export const checkMobileFirstLetter = (
  value: any,
  label: string,
  isRequired: boolean = true,
) => {
  if (isRequired === true || value?.length > 0) {
    return /^[6-9]\d{9}$/.test(value as string) || `${label} start with 6-9`;
  }
  return true;
};
export const checkEmailPattern = (
  value: any,
  label: string,
  isRequired: boolean = true,
) => {
  if (isRequired === true || value?.length > 0) {
    return (
      /^[a-zA-Z0-9.!#$%&'*+\/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/.test(
        value,
      ) || `Enter Valid ${label} .`
    );
  }
};
export const vsCheckEmail = (
  label: string,
  isRequired: boolean = true,
  len?: number,
) => {
  // console.log("myrule", label);
  return {
    //  rules: {
    validate: {
      checkTextFielderequired: (value: string | undefined | null) =>
        isRequired ? checkTextFielderequired(value, label) : true,
      checkEmailPattern: (value: string | undefined | null) =>
        checkEmailPattern(value, label, isRequired),
    },
    //},
  };
};

export const vsTextFielderequired = (
  label: string,
  isRequired: boolean = true,
) => {
  // console.log("myrule", label);
  return {
    //  rules: {
    validate: {
      checkTextFielderequired: (value: string | undefined | null) =>
        isRequired ? checkTextFielderequired(value, label) : true,
    },
    //},
  };
};

export const vsCheckMobile = (
  label: string,
  isRequired: boolean = true,
  len?: number,
) => {
  // console.log("myrule", label);
  return {
    //  rules: {
    validate: {
      checkreq: (value: string | undefined | null) =>
        isRequired ? checkTextFielderequired(value, label) : true,
      checkLength: (value: string | undefined | null) =>
        checkLength(value, label, isRequired, len),
      checkFirstLetter: (value: string | undefined | null) =>
        checkMobileFirstLetter(value, label, isRequired),
    },
    //},
  };
};
export const vsCheckPhoneInput = (
  label: string,
  isRequired: boolean = true,
  len?: number,
) => {
  return {
    validate: {
      checkreq: (value: string | undefined | null) =>
        isRequired ? checkTextFielderequired(value?.value, label) : true,
      checkphone: (value: string | undefined | null) =>
        checkPhoneValid(value, label),

      checkLength: (value: string | undefined | null) =>
        checkLength(value?.value, label, isRequired, len),
      checkFirstLetter: (value: string | undefined | null) =>
        checkMobileFirstLetter(value.value, label, isRequired),
    },
    //},
  };
};

export const vsCheckABDMPhoneInput = (
  label: string,
  isRequired: boolean = true,
  len?: number,
) => {
  return {
    validate: {
      checkreq: (value: string | undefined | null) =>
        isRequired ? checkTextFielderequired(value, label) : true,
      checkphone: (value: string | undefined | null) =>
        checkPhoneValid(value, label),

      checkLength: (value: string | undefined | null) =>
        checkLength(value, label, isRequired, len),
      checkFirstLetter: (value: string | undefined | null) =>
        checkMobileFirstLetter(value, label, isRequired),
    },
    //},
  };
};
/**
Length=4-8 and alphanumeric no space no symbol
* @default 'isRequired:true'
 */
export const vsCheckCode = (label: string, isRequired: boolean = true) => {
  // console.log("myrule", label);
  return {
    validate: {
      checkreq: (value: string | undefined | null) =>
        isRequired ? checkTextFielderequired(value, label) : true,
      checkCodeLength: (value: string | undefined | null) =>
        checkCodeLength(value, label),
      checkcodePattern: (value: string | undefined | null) =>
        checkcodePattern(value, label),
    },
  };
};
export const checkCodeLength = (value: any, label: string) => {
  return (
    (value?.length >= 4 && value?.length <= 8) ||
    `${label} should be atleast 4 characters and not more than 8 characters.`
  );
};
export const checkCodeLength2 = (value: any, label: string) => {
  return (
    (value?.length >= 2 && value?.length <= 12) ||
    `${label} should be atleast 2 characters and not more than 12 characters.`
  );
};
export const vsCheckCode2 = (label: string, isRequired: boolean = true) => {
  // console.log("myrule", label);
  return {
    validate: {
      checkreq: (value: string | undefined | null) =>
        isRequired ? checkTextFielderequired(value, label) : true,
      checkCodeLength2: (value: string | undefined | null) =>
        checkCodeLength2(value, label),
      checkcodePattern: (value: string | undefined | null) =>
        checkcodePattern(value, label),
    },
  };
};
export const checkcodePattern = (value: any, label: string) => {
  return (
    /^[a-zA-Z0-9]*[a-zA-Z][a-zA-Z0-9]*$/.test(value as string) ||
    `${label} should be characters and digits Only and Space is not allowed.`
  );
};
export const vsCheckPackageName = (
  label: string,
  isRequired: boolean = true,
) => {
  // console.log("myrule", label);
  return {
    //  rules: {
    validate: {
      checkreq: (value: string | undefined | null) =>
        isRequired ? checkTextFielderequired(value, label) : true,
      checkNameLength: (value: string | undefined | null) =>
        checkNameLength(value, label),
      checkNamePattern: (value: string | undefined | null) =>
        checkNamePattern(value, label),
    },
    //},
  };
};
export const checkNameLength = (value: any, label: string) => {
  if (value?.length > 0) {
    return (
      (value?.length >= 2 && value?.length <= 75) ||
      `${label} should be min 2 chars and max 75 chars.`
    );
  }
  return true;
};
export const checkNamePattern = (value: any, label: string) => {
  return (
    /^[a-zA-Z0-9]*[a-zA-Z][a-zA-Z0-9\s]*$/.test(value as string) ||
    `${label} should be characters and digits only.`
  );
};
export const checkDescription = (value: any, label: string) => {
  return (
    value?.length !== "" ||
    value?.length > 260 ||
    `${label} should not be more than 260 characters.`
  );
};

export const checkDescriptionPattern = (value: any, label: string) => {
  return (
    value?.length < 0 ||
    value?.length < 260 ||
    /^[/^\s*$/.test(line)]*$/.test(value as string) ||
    `${label} can't be more than 260  chars.`
  );
};

export const checkNotes = (value: any, label: string) => {
  return (
    value?.length !== "" ||
    value?.length > 100 ||
    `${label} should not be more than 100 characters.`
  );
};

export const checkNotesPattern = (value: any, label: string) => {
  return (
    value?.length < 0 ||
    value?.length < 100 ||
    /^[/^\s*$/.test(line)]*$/.test(value as string) ||
    `${label} can't be more than 100  chars.`
  );
};

export const checkSelect = (value: any, label: string) => {
  return (
    (value !== undefined &&
      value !== null &&
      value !== "" &&
      Number(value) !== 0) ||
    `Select ${label} .`
  );
};
export const vsCheckSelect = (label: string, isRequired: boolean = true) => {
  // console.log("vsCheckSelect", label);
  return {
    validate: {
      checkSelect: (value: string | undefined | null) =>
        isRequired ? checkSelect(value, label) : true,
    },
  };
};

export const vsCheckFirstName = (label: string, isRequired: boolean = true) => {
  return {
    validate: {
      checkreq: (value: string | undefined | null) =>
        isRequired ? checkTextFielderequired(value, label) : true,
      // checkNameLength: (value: string | undefined | null) =>
      //   checkNameLength(value, label),
      checkFirstNamePattern: (value: string | undefined | null) =>
        checkFirstNamePattern(value, label),
    },
  };
};
export const vsCheckDiscription = (
  label: string,
  isRequired: boolean = true,
) => {
  return {
    validate: {
      checkreq: (value: string | undefined | null) =>
        isRequired ? checkTextFielderequired(value, label) : true,
      checkDescription: (value: string | undefined | null) =>
        checkDescription(value, label),
      checkDescriptionPattern: (value: string | undefined | null) =>
        checkDescriptionPattern(value, label),
    },
  };
};

export const vsCheckAddmissionNum = (
  label: string,
  isRequired: boolean = true,
) => {
  return {
    validate: {
      checkreq: (value: string | undefined | null) =>
        isRequired ? checkTextFielderequired(value, label) : true,
    },
  };
};

export const checkFirstNamePattern = (value: any, label: string) => {
  if (value?.length > 0) {
    return (
      /^[a-zA-Z]+$/.test(value as string) ||
      `${label} can't contain Space/Number or Symbol.`
    );
  }
  return true;
};

export const vsCheckSpacetName = (
  label: string,
  isRequired: boolean = true,
) => {
  // console.log("myruless", label);
  return {
    validate: {
      checkreq: (value: string | undefined | null) =>
        isRequired ? checkTextFielderequired(value, label) : true,
      checkNameLength: (value: string | undefined | null) =>
        checkNameLength(value, label),
      checkSpaceNamePattern: (value: string | undefined | null) =>
        checkSpaceNamePattern(value, label),
    },
  };
};
export const checkSpaceNamePattern = (value: any, label: string) => {
  return (
    /^[a-zA-Z][a-zA-Z ]+[a-zA-Z]$/.test(value as string) ||
    `${label} can't contain Number or Symbol.`
  );
};

export const vsCheckAdhar = (
  label: string,
  isRequired: boolean = true,
  len?: number,
) => {
  return {
    validate: {
      checkTextFielderequired: (value: string | undefined | null) =>
        isRequired ? checkTextFielderequired(value, label) : true,
      checkAdharLength: (value: string | undefined | null) =>
        checkAdharLength(value, label, len),
      checkAdharPattern: (value: string | undefined | null) =>
        checkAdharPattern(value, label),
    },
  };
};

const checkAdharLength = (value: any, label: string, len: number = 12) => {
  if (value?.length > 0) {
    return value?.length === len || `${label} should be ${len}`;
  }
  return true;
};
// [2-9]{1} represents the first digit should be any from 2-9.
// [0-9]{3} represents the next 3 digits after the first digit should be any digit from 0-9.
// \\s represents white space.
// [0-9]{4} represents the next 4 digits should be any from 0-9.
// \\s represents white space.
// [0-9]{4} represents the next 4 digits should be any from 0-9.
const checkAdharPattern = (value: any, label: string) => {
  return (
    /^[0-9]{4}[ -]?[0-9]{4}[ -]?[0-9]{4}$/.test(value as string) ||
    `${label} can't contain character or Symbol.`
  );
};

export const CheckGetAge = (
  value: any,
  minAge: number,
  isRequired: boolean,
) => {
  if (value !== undefined && value !== null) {
    let myAge = calculateFullAge(value);
    if (Number(myAge.years) >= 18) {
      return true;
    } else {
      return "Age should be 18 years";
    }
  }
};
export const vsCheckDate = (label: string, isRequired: boolean = true) => {
  return {
    validate: {
      checkDateField: (value: string | undefined | null) =>
        checkDateField(value, label),
      checkDateFieldRequired: (value: string | undefined | null) =>
        isRequired ? checkDateFieldRequired(value, label) : true,
    },
  };
};
export const checkDateFieldRequired = (value: any, label: string) => {
  return value !== null || isValid(value) || `${label} can't be left blank`;
};

export const checkDateField = (value: any, label: string) => {
  console.log("valueDate1", value);
  if (!value) {
    return true;
  }
  try {
    if (isValid(value)) {
      return true;
    } else {
      return `${label} is an invalid date`;
    }
  } catch (e) {
    return `${label} is an invalid date`;
  }
};

/**
 * Manish
 */
export const checkBuildingCodeLength = (value: any, label: string) => {
  return (
    (value?.length >= 4 && value?.length <= 12) ||
    `${label} should be atleast 4 characters and not more than 12 characters.`
  );
};
export const vsCheckBuildingCode = (
  label: string,
  isRequired: boolean = true,
) => {
  return {
    validate: {
      checkreq: (value: string | undefined | null) =>
        isRequired ? checkTextFielderequired(value, label) : true,
      checkBuildingCodeLength: (value: string | undefined | null) =>
        checkBuildingCodeLength(value, label),
      checkcodePattern: (value: string | undefined | null) =>
        checkcodePattern(value, label),
    },
  };
};
export const checkBuildingNameLength = (value: any, label: string) => {
  return (
    (value?.length >= 2 && value?.length <= 45) ||
    `${label} should be atleast 2 characters and not more than 45 characters.`
  );
};
export const vsCheckBuildingName = (
  label: string,
  isRequired: boolean = true,
) => {
  return {
    validate: {
      checkreq: (value: string | undefined | null) =>
        isRequired ? checkTextFielderequired(value, label) : true,
      checkBuildingNameLength: (value: string | undefined | null) =>
        checkBuildingNameLength(value, label),
    },
  };
};
export const checkFloorCodeLength = (value: any, label: string) => {
  return (
    (value?.length >= 2 && value?.length <= 12) ||
    `${label} should be atleast 2 characters and not more than 12 characters.`
  );
};
export const checkFloorDisplayLength = (value: any, label: string) => {
  return (
    (value?.length >= 2 && value?.length <= 15) ||
    `${label} should be atleast 2 characters and not more than 15 characters.`
  );
};

export const vsCheckFloorCode = (label: string, isRequired: boolean = true) => {
  return {
    validate: {
      checkTextFielderequired: (value: string | undefined | null) =>
        isRequired ? checkTextFielderequired(value, label) : true,
      checkFloorCodeLength: (value: string | undefined | null) =>
        checkFloorCodeLength(value, label),
    },
  };
};
export const vsCheckFloorDisplayName = (
  label: string,
  isRequired: boolean = true,
) => {
  return {
    validate: {
      checkTextFielderequired: (value: string | undefined | null) =>
        isRequired ? checkTextFielderequired(value, label) : true,
      checkFloorDisplayLength: (value: string | undefined | null) =>
        checkFloorDisplayLength(value, label),
    },
  };
};
export const checkSequenceNoLength = (value: any, label: string) => {
  // console.log("checkSequenceNoLength",value);
  return (value > 0 && value <= 999) || `${label} should be 1-999`;
};
export const vsCheckSquenceNo = (label: string, isRequired: boolean = true) => {
  return {
    validate: {
      checkTextFielderequired: (value: string | undefined | null) =>
        isRequired ? checkTextFielderequired(value, label) : true,
      checkSequenceNoLength: (value: string | undefined | null) =>
        checkSequenceNoLength(value, label),
    },
  };
};
export const checkContactPersonLength = (
  value: any,
  label: string,
  isRequired: boolean = true,
  len: number = 45,
) => {
  if (value?.length > 0) {
    return (
      (value?.length >= 2 && value?.length <= 45) ||
      `${label} should be atleast 2 characters and not more than 45 characters.`
    );
  }
  return true;
};
export const vsCheckContactPerson = (label: string, len?: number) => {
  return {
    validate: {
      checkContactPersonLength: (value: string | undefined | null) =>
        checkContactPersonLength(value, label),
    },
  };
};

export const checkRoomNoLength = (value: any, label: string) => {
  if (!value) return true;

  const str = String(value);

  // allowed chars check
  const validChars = /^[a-zA-Z0-9/-]+$/.test(str);

  // max length check
  const validLength = str.length <= 40;

  // no duplicate special chars
  const noDuplicateSlash = !str.includes("//");
  const noDuplicateHyphen = !str.includes("--");

  // no combined duplicate special chars
  const noMixedDuplicate = !str.includes("/-") && !str.includes("-/");

  if (!validChars) {
    return `${label} should be alpha numeric, only / and - allowed`;
  }

  if (!validLength) {
    return `${label} max 40 characters allowed`;
  }

  if (!noDuplicateSlash) {
    return `${label} should not contain duplicate /`;
  }

  if (!noDuplicateHyphen) {
    return `${label} should not contain duplicate -`;
  }

  if (!noMixedDuplicate) {
    return `${label} should not contain consecutive special characters`;
  }

  return true;
};

export const vsCheckRoomNo = (label: string, isRequired: boolean = true) => {
  return {
    validate: {
      checkreq: (value: string | undefined | null) =>
        isRequired ? checkTextFielderequired(value, label) : true,
      checkRoomNoLength: (value: string | undefined | null) =>
        checkRoomNoLength(value, label),
    },
  };
};
export const checkRoomNameLength = (value: any, label: string) => {
  return (
    (value?.length >= 2 && value?.length <= 40) ||
    `${label} should be atleast 2 characters and not more than 40 characters.`
  );
};

export const vsCheckRoomName = (label: string, isRequired: boolean = true) => {
  return {
    validate: {
      checkTextFielderequired: (value: string | undefined | null) =>
        isRequired ? checkTextFielderequired(value, label) : true,
      checkRoomNameLength: (value: string | undefined | null) =>
        checkRoomNameLength(value, label),
    },
  };
};

export const checkSMSCodeLength = (
  value: any,
  label: string,
  isRequired: boolean = true,
  len: number = 45,
) => {
  if (value?.length > 0) {
    return (
      (value?.length >= 2 && value?.length <= 8) ||
      `${label} should be atleast 2 characters and not more than 8 characters.`
    );
  }
  return true;
};
export const vsCheckSMSCode = (label: string, len?: number) => {
  return {
    validate: {
      checkSMSCodeLength: (value: string | undefined | null) =>
        checkSMSCodeLength(value, label),
    },
  };
};
export const checkNumericHighLowValueInteger = (
  value: any,
  label: string,
  len: number = 10,
) => {
  if (value?.length > 0) {
    return /^\d{0,5}$/.test(value as string) || `${label} should be 0-99999`;
  }
  return true;
};
export const vsNumericHighLowvalueInteger = (label: string, len?: number) => {
  return {
    validate: {
      checkNumericHighLowValueInteger: (value: string | undefined | null) =>
        checkNumericHighLowValueInteger(value, label),
    },
  };
};
export const vsNumericHighLowvalueDecimal = (label: string, len?: number) => {
  return {
    validate: {
      checkLowHighValueDecimalPattern: (value: string | undefined | null) =>
        checkLowHighValueDecimalPattern(value, label),
    },
  };
};
export const checkLowHighValueDecimalPattern = (value: any, label: string) => {
  return (
    /^\d{0,3}(\.\d{0,2})?$/.test(value as string) ||
    `${label} should be digits Only and before decimal 3 digits and after decimal 2 digits allowed.`
  );
};

export const checkResultTypeSelect = (value: any, label: string) => {
  if (value?.length > 0) {
    return `Select ${label} .`;
  }
};
export const vsCheckResultTypeSelect = (
  label: string,
  isRequired: boolean = true,
) => {
  return {
    validate: {
      checkResultTypeSelect: (value: string | undefined | null) =>
        checkResultTypeSelect(value, label),
    },
  };
};
export const checkAgeFromToLength = (value: any, label: string) => {
  return (value && value <= 999) || `${label} should be 0-999`;
};
export const checkAgeFromRequired = (value: any, label: string) => {
  return value?.length !== 0 || `${label} can't be left blank`;
};
export const vsCheckAgeFromTo = (label: string, isRequired: boolean = true) => {
  return {
    validate: {
      checkAgeFromRequired: (value: string | undefined | null) =>
        isRequired ? checkAgeFromRequired(value, label) : true,
      checkAgeFromToLength: (value: string | undefined | null) =>
        checkAgeFromToLength(value, label),
    },
  };
};

export const vsCheckLength = (
  label: string,
  isRequired: boolean = true,
  minimumLength: number = 0,
  maximumLength: number = 0,
  additional: boolean = false,
) => {
  console.log("tttttttt", label, isRequired);

  return {
    validate: {
      checkreq: (value: string | undefined | null) =>
        isRequired ? checkTextFielderequired(value, label) : true,
      checkMinMaxLength: (value: string | undefined | null) =>
        isRequired
          ? checkMinMaxLength(value, label, minimumLength, maximumLength)
          : true,
    },
  };
};

export const checkMinMaxLength = (
  value: any,
  label: string,
  minimumLength: number = 0,
  maximumLength: number = 0,
) => {
  return (
    (value?.length >= minimumLength && value?.length <= maximumLength) ||
    `${label} should be atleast ${minimumLength} characters and not more than ${maximumLength} characters.`
  );
};

export const checkDescription1 = (value: any, label: string) => {
  return (
    value?.length !== "" ||
    value?.length > 250 ||
    `${label} should not be more than 150 characters.`
  );
};

export const checkDescriptionPattern1 = (value: any, label: string) => {
  return (
    value?.length < 0 ||
    value?.length < 250 ||
    /^[/^\s*$/.test(line)]*$/.test(value as string) ||
    `${label} can't be more than 150  chars.`
  );
};

export const vsCheckDescription1 = (
  label: string,
  isRequired: boolean = true,
) => {
  console.log("vsCheckDescription1", label);
  return {
    validate: {
      checkDescription1: (value: string | undefined | null) =>
        isRequired ? checkSelect(value, label) : true,
      checkDescriptionPattern1: (value: string | undefined | null) =>
        checkDescriptionPattern1(value, label),
    },
  };
};

export const checkAutocompleteRequired = (value: any, label: string) => {
  if (Array.isArray(value)) {
    const a = value.length > 0 || `${label} can't be left blank`;
    console.log("Array.isArray(value)", value, value.length, a);
    return a;
  } else if (typeof value === "number") {
    return Number(value) < 1 || `${label} can't be left blank`;
  }

  return value || `${label} can't be left blank`;
};

//Added By Sandeep on 10 May 2024
export const vsCheckAutoComplete = (label: string, isRequired: boolean) => {
  return {
    validate: {
      checkreq: (value: string | undefined | null) =>
        isRequired ? checkAutocompleteRequired(value, label) : true,
    },
  };
};

export const checkCaptionLength = (
  value: any,
  label: string,
  isRequired: boolean = true,
  len: number = 80,
) => {
  if (isRequired === true || value?.length > 0) {
    return (
      value?.trim().length <= len ||
      `${label} can not be greater then ${len} characters`
    );
  }
  return true;
};
export const vsCheckCaption = (
  label: string,
  isRequired: boolean = true,
  len?: number,
) => {
  return {
    validate: {
      checkreq: (value: string | undefined | null) =>
        isRequired ? checkTextFielderequired(value, label) : true,
      checkLength: (value: string | undefined | null) =>
        checkCaptionLength(value, label, isRequired, len),
    },
  };
};

// export const checkMinMaxValue = (value: number, label: string, minimumValue: number = 1,) => {

//   return (
//     (value >= minimumValue) ||
//     `${label} should be atleast ${minimumValue}.`
//   );
// };
export const vsCheckMinValue = (
  label: string,
  isRequired: boolean = true,
  minimumValue: number = 1,
  additional: boolean = false,
) => {
  return {
    validate: {
      checkreq: (value: number) =>
        isRequired ? checkTextFielderequired(value, label) : true,
      checkMinMaxValue: (value: number) =>
        isRequired ? checkMinMaxValue(value, label, minimumValue) : true,
    },
  };
};

// Added By Pradum On 27 Jun 2024
export const validateFeetAndInch = (value: string): boolean => {
  const pattern = /^[0-9'.]+$/;
  return pattern.test(value);
};

export const validateNumber = (input: string): boolean => {
  const numberPattern = /^\d*\.?\d*$/;
  return numberPattern.test(input);
};

export const checkMinMaxValue = (
  value: number,
  label: string,
  minimumValue: number = 0,
  maximumValue: number = 100,
) => {
  return (
    (value > minimumValue && value <= maximumValue) ||
    `${label} should be more than ${minimumValue} and not more than ${maximumValue}`
  );
};

export const vsCheckMinMaxValue = (
  label: string,
  isRequired: boolean = true,
  minimumValue: number = 0,
  maximumValue: number = 100,
  additional: boolean = false,
) => {
  return {
    validate: {
      checkreq: (value: number) =>
        isRequired ? checkTextFielderequired(value, label) : true,
      checkMinMaxValue: (value: number) =>
        isRequired
          ? checkMinMaxValue(value, label, minimumValue, maximumValue)
          : true,
    },
  };
};

//Added by sandeep on 27 July 2024
export const checkPhoneValid = (value: string, label: string) => {
  // console.log('checkTextFielderequired', value, label, typeof (value));
  // if (typeof (value) === "number") {
  //   const vValue: string = value as string;
  //   return vValue.toString().trim().length !== 0 || `${label} can't be left blank`;
  // }

  if (value?.value && value.value.toString().trim().length > 0) {
    if (
      value.dialingCode === undefined ||
      value.dialingCode === null ||
      value.dialingCode === ""
    ) {
      return `Dialing Code of ${label} cannot be left blank`;
    } else if (
      value.type === undefined ||
      value.type === null ||
      value.type === ""
    ) {
      return `Phone type of ${label} cannot be left blank`;
    }
  }
  return true;
};

export const checkTextAreaLength500 = (
  value: any,
  label: string,
  isRequired: boolean = true,
  len: number = 500,
) => {
  if (isRequired === true || value?.length > 0) {
    return (
      value?.trim().length <= len ||
      `${label} can not be greater then ${len} characters`
    );
  }
  return true;
};
export const vsCheckTextArea500 = (
  label: string,
  isRequired: boolean = true,
  len?: number,
) => {
  return {
    validate: {
      checkreq: (value: string | undefined | null) =>
        isRequired ? checkTextFielderequired(value, label) : true,
      checkLength: (value: string | undefined | null) =>
        checkTextAreaLength500(value, label, isRequired, len),
    },
  };
};
export const checkTextAreaLength = (
  value: any,
  label: string,
  isRequired: boolean = true,
  len: number = 240,
) => {
  if (value?.length > 0) {
    return (
      value?.trim().length <= len ||
      `${label} can not be greater then ${len} characters`
    );
  }
  return true;
};
export const vsCheckTextArea = (
  label: string,
  isRequired: boolean = true,
  len?: number,
) => {
  return {
    validate: {
      checkreq: (value: string | undefined | null) =>
        value?.length > 0 ? checkTextFielderequired(value, label) : true,
      checkLength: (value: string | undefined | null) =>
        checkTextAreaLength(value, label, isRequired, len),
    },
  };
};

export const checkcodePattern1 = (value: any, label: string) => {
  const pattern = /^[a-zA-Z0-9!@#$%^&*()_+{}\[\]:;"'<>,.?\/\\`~|-]*$/;
  return (
    pattern.test(value as string) ||
    `${label} should be characters and digits Only and Space is not allowed.`
  );
};

export const vsCheckCode1 = (
  label: string,
  isRequired: boolean = true,
  checkCharacterPattern: boolean = true,
  checkDigitPattern: boolean = true,
  checkCombinedPattern: boolean = true,
) => {
  return {
    validate: {
      checkreq: (value: string | undefined | null) =>
        isRequired ? checkTextFielderequired(value, label) : true,
      checkCodeLength: (value: string | undefined | null) =>
        checkCodeLength(value, label),
      checkcodePattern1: (value: string | undefined | null) =>
        checkCombinedPattern ? checkcodePattern1(value, label) : true,
    },
  };
};

export const checkCommonPattern = (
  value: string | undefined | null,
  label: string,
) => {
  return (
    /^[a-zA-Z](?:[a-zA-Z0-9.!#$%&'*+/=?^_{|}~-]*[a-zA-Z0-9.!#$%&'*+/=?^_{|}~-])?(?: [a-zA-Z0-9.!#$%&'*+/=?^_{|}~-]*)*[a-zA-Z0-9.!#$%&'*+/=?^_{|}~-]$|^\s*$/.test(
      value as string,
    ) || `${label} can't contain Number or Symbol.`
  );
};
export const vsCheckCommonCaption1 = (
  label: string,
  isRequired: boolean = true,
  checkCommon: boolean = true,
) => {
  return {
    validate: {
      checkreq: (value: string | undefined | null) =>
        isRequired ? checkTextFielderequired(value, label) : true,
      checkCommonPattern: (value: string | undefined | null) =>
        checkCommon ? checkCommonPattern(value, label) : true,
    },
  };
};

export const checkReferenceNumber = (
  value: any,
  label: string,
  isRequired: boolean = true,
) => {
  if (isRequired === true || (value?.length > 0 && value !== undefined)) {
    return (
      /^[A-Za-z0-9]{4,}$/.test(value as string) ||
      `${label} should start with at least 4 characters`
    );
  }
  return true;
};
export const vsCheckNumber = (label: string, isRequired: boolean = true) => {
  return {
    validate: {
      checkReferenceNumber: (value: number) =>
        isRequired ? checkReferenceNumber(value, label) : true,
    },
  };
};

export const checkValidPinCode1 = (
  value: any,
  label: string,
  isRequired: boolean = true,
) => {
  if (isRequired === true || value?.length > 0) {
    return /^[1-9][0-9]{5}$/.test(value) || `${label} should be 6 digits only.`;
  }
};
export const vsCheckZipCode = (
  label: string,
  isRequired: boolean = true,
  len?: number,
) => {
  return {
    validate: {
      checkTextFielderequired: (value: string | undefined | null) =>
        isRequired ? checkTextFielderequired(value, label) : true,
      checkValidPinCode1: (value: string | undefined | null) =>
        checkValidPinCode1(value, label, isRequired),
    },
  };
};

export const checkURLPattern = (
  value: any,
  label: string,
  isRequired: boolean = true,
  len: number,
) => {
  const checkURL =
    /^((ftp|http|https):\/\/)?(www.)?(?!.*(ftp|http|https|www.))[a-zA-Z0-9_-]+(\.[a-zA-Z]+)+((\/)[\w#]+)*(\/\w+\?[a-zA-Z0-9_]+=\w+(&[a-zA-Z0-9_]+=\w+)*)?\/?$/;
  if (value?.length > 0) {
    return checkURL.test(value) || `Enter a proper ${label}.`;
  }
  return true;
};
export const vsCheckURL = (
  label: string,
  isRequired: boolean = true,
  len?: number,
) => {
  return {
    validate: {
      checkreq: (value: string | undefined | null) =>
        value?.length > 0 ? checkTextFielderequired(value, label) : true,
      checkURLPattern: (value: string | undefined | null) =>
        checkURLPattern(value, label, isRequired, len),
    },
  };
};

export const CheckPriceListNameLength = (
  value: any,
  label: string,
  isRequired: boolean = true,
  len: number = 40,
) => {
  if (value?.length > 0) {
    return (
      value?.trim().length <= len ||
      `${label} can not be greater then ${len} characters`
    );
  }
  return true;
};
export const vsCheckPriceListName = (
  label: string,
  isRequired: boolean = true,
  len?: number,
) => {
  return {
    validate: {
      checkTextFielderequired: (value: string | undefined | null) =>
        isRequired ? checkTextFielderequired(value, label) : true,
      CheckPriceListNameLength: (value: string | undefined | null) =>
        isRequired
          ? CheckPriceListNameLength(value, label, isRequired, len)
          : true,
    },
  };
};
export const CheckPriceListCodeLength = (
  value: any,
  label: string,
  isRequired: boolean = true,
  minlen: number = 4,
  maxLen: number = 12,
) => {
  if (value?.length > 0) {
    if (value.length <= minlen) {
      return (
        value?.trim().length >= minlen ||
        `${label} can not be less then ${minlen} characters`
      );
    } else if (value.length > minlen) {
      return (
        value?.trim().length <= maxLen ||
        `${label} can not be greater then ${maxLen} characters`
      );
    }
  }
  return true;
};
export const vsCheckPriceListCode = (
  label: string,
  isRequired: boolean = true,
  minlen?: number,
  maxLen: number,
) => {
  return {
    validate: {
      checkreq: (value: string | undefined | null) =>
        value?.length > 0 ? checkTextFielderequired(value, label) : true,
      checkLength: (value: string | undefined | null) =>
        CheckPriceListCodeLength(value, label, isRequired, minlen, maxLen),
    },
  };
};
export const CheckPriceListDisplayNameLength = (
  value: any,
  label: string,
  isRequired: boolean = true,
  len: number = 40,
) => {
  if (value?.length > 0) {
    return (
      value?.trim().length <= len ||
      `${label} can not be greater then ${len} characters`
    );
  }
  return true;
};
export const vsCheckPriceListDisplayName = (
  label: string,
  isRequired: boolean = true,
  len?: number,
) => {
  return {
    validate: {
      checkTextFielderequired: (value: string | undefined | null) =>
        value?.length > 0 ? checkTextFielderequired(value, label) : true,
      CheckPriceListDisplayNameLength: (value: string | undefined | null) =>
        CheckPriceListDisplayNameLength(value, label, isRequired, len),
    },
  };
};
//added by satendra 1/29/2025
export const checkValidAccountNumber = (
  value: any,
  label: string,
  isRequired: boolean = true,
) => {
  if (isRequired === true || value?.length > 0) {
    if (/^[a-zA-Z0-9]/.test(value) && /^[a-zA-Z0-9]+$/.test(value)) {
      if (/^[a-zA-Z0-9][0-9]{5,17}$/.test(value)) {
        return true;
      } else {
        return `${label} should start with a letter or number and be between 6 to 18 characters.`;
      }
    } else {
      return `${label} should start with a letter or number, and all other characters should be digits.`;
    }
  }
};
export const checkValidUPI = (
  value: any,
  label: string,
  isRequired: boolean = true,
) => {
  if (isRequired === true || value?.length > 0) {
    if (!value.includes("@")) {
      return `${label} Not valid UPI. '@' symbol is required.`;
    }
    const upiRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z][a-zA-Z.-]*$/;
    if (!upiRegex.test(value)) {
      return `${label}  The domain after '@' must not start with a number.`;
    }
    if (!upiRegex.test(value)) {
      return `${label}  between 8 and 10 digits, followed by '@' and a domain starting with a letter.`;
    }
    if (value.includes("@.") || value.includes(".@")) {
      return `${label} should not have a dot immediately after '@'.`;
    }
    return true;
  }
};
export const checkValidMICR = (
  value: any,
  label: string,
  isRequired: boolean = true,
) => {
  if (isRequired === true || value?.length > 0) {
    const micrRegex = /^[0-9]{9}$/;
    if (!micrRegex.test(value)) {
      return `${label} should be exactly 9 digits long.`;
    }

    return true;
  }
};
export const checkValidSWIFT = (
  value: any,
  label: string,
  isRequired: boolean = true,
) => {
  if (isRequired === true || value?.length > 0) {
    const swiftRegex = new RegExp(
      /^[A-Za-z]{4}[A-Za-z]{2}[A-Za-z0-9]{2}[A-Za-z0-9]{3}$/,
    );

    if (!swiftRegex.test(value)) {
      return `${label} is invalid. Please check the ${label}.`;
    }

    return true;
  }
};

export const checkValidIFSC = (
  value: any,
  label: string,
  isRequired: boolean = true,
) => {
  if (isRequired === true || value?.length > 0) {
    let regex = new RegExp(/^[A-Z]{4}0[A-Za-z0-9]{6}$/);
    if (!regex.test(value)) {
      return `${label} invalid. Please check IFSC CODE`;
    }

    return true;
  }
};

export const vsCheckValidAccountNumber = (
  label: string,
  isRequired: boolean = true,
  len?: number,
) => {
  return {
    validate: {
      checkTextFielderequired: (value: string | undefined | null) =>
        isRequired ? checkTextFielderequired(value, label) : true,
      checkValidAccountNumber: (value: string | undefined | null) =>
        checkValidAccountNumber(value, label, isRequired),
    },
  };
};
export const vsCheckValidUPI = (
  label: string,
  isRequired: boolean = true,
  len?: number,
) => {
  return {
    validate: {
      checkTextFielderequired: (value: string | undefined | null) =>
        isRequired ? checkTextFielderequired(value, label) : true,
      checkValidUPI: (value: string | undefined | null) =>
        checkValidUPI(value, label, isRequired),
    },
  };
};
export const vsCheckValidMICR = (
  label: string,
  isRequired: boolean = true,
  len?: number,
) => {
  return {
    validate: {
      checkTextFielderequired: (value: string | undefined | null) =>
        isRequired ? checkTextFielderequired(value, label) : true,
      checkValidMICR: (value: string | undefined | null) =>
        checkValidMICR(value, label, isRequired),
    },
  };
};
export const vsCheckValidSWIFT = (
  label: string,
  isRequired: boolean = true,
  len?: number,
) => {
  return {
    validate: {
      checkTextFielderequired: (value: string | undefined | null) =>
        isRequired ? checkTextFielderequired(value, label) : true,
      checkValidSWIFT: (value: string | undefined | null) =>
        checkValidSWIFT(value, label, isRequired),
    },
  };
};
export const vsCheckValidIFSC = (
  label: string,
  isRequired: boolean = true,
  len?: number,
) => {
  return {
    validate: {
      checkTextFielderequired: (value: string | undefined | null) =>
        isRequired ? checkTextFielderequired(value, label) : true,
      checkValidIFSC: (value: string | undefined | null) =>
        checkValidIFSC(value, label, isRequired),
    },
  };
};
// added by satendra on 26/02/2025
export const checkDollar = (
  value: any,
  label: string,
  isRequired: boolean = true,
) => {
  if (isRequired === true || value?.length > 0) {
    let regex = /\$/;
    if (regex.test(value)) {
      return `You can't enter $`;
    }

    return true;
  }
};
export const vsCheckValidDollar = (
  label: string,
  isRequired: boolean = true,
  len?: number,
) => {
  return {
    validate: {
      checkTextFielderequired: (value: string | undefined | null) =>
        isRequired ? checkTextFielderequired(value, label) : true,
      checkDollar: (value: string | undefined | null) =>
        checkDollar(value, label, isRequired),
    },
  };
};
export const checkSequenceNo = (value: any, label: string) => {
  const numericValue = Number(value);
  if (isNaN(numericValue) || numericValue <= 0 || numericValue > 999) {
    return `${label} should be 1-999`;
  }

  return true;
};
export const vsCheckSequenceNo = (
  label: string,
  isRequired: boolean = true,
  len?: number,
) => {
  return {
    validate: {
      checkSequenceNo: (value: string | undefined | null) =>
        checkSequenceNo(value, label, isRequired),
    },
  };
};

export const validateABHANumber = (
  value: string | undefined | null,
  label: string = "ABHA Number",
  isRequired: boolean = true,
  pattern: RegExp = /^\d{2}-\d{4}-\d{4}-\d{4}$/,
) => {
  if (isRequired && !value?.trim()) {
    return `${label} is required`;
  }

  if (value?.trim().length > 0) {
    return (
      pattern.test(value.trim()) ||
      `${label} must follow the pattern XX-XXXX-XXXX-XXXX`
    );
  }

  return true;
};

//Added by Sakshi  on 22 Apr 2025
export const vsCheckABHANumber = (
  label: string,
  isRequired: boolean = true,
  checkABHA: boolean = true,
) => {
  return {
    validate: {
      checkreq: (value: string | undefined | null) =>
        isRequired ? checkTextFielderequired(value, label) : true,
      validateABHANumber: (value: string | undefined | null) =>
        checkABHA ? validateABHANumber(value, label) : true,
    },
  };
};
//-----------------------------------------------------------
export const CheckMiddleLastNameLength = (
  value: any,
  label: string,
  isRequired: boolean = true,
  maxLen: number = 75,
  minlen: number = 2,
) => {
  console.log("isRequired---1", value);
  if (value?.length > 0) {
    if (value.length <= minlen) {
      return (
        value?.trim().length >= minlen ||
        `${label} can not be less then ${minlen} characters`
      );
    } else if (value.length > minlen) {
      return (
        value?.trim().length <= maxLen ||
        `${label} can not be greater then ${maxLen} characters`
      );
    }
  }
  return true;
};

export const vsMiddleLastNameRequired = (
  label: string,
  isRequired: boolean = true,
  maxLen?: number,
  minlen?: number,
) => {
  return {
    validate: {
      checkTextFielderequired: (value: string | undefined | null) =>
        value?.length > 0 ? checkTextFielderequired(value, label) : true,
      // CheckMiddleLastNameLength: (value: string | undefined | null) =>
      //   CheckMiddleLastNameLength(value, label, isRequired, maxLen, minlen),
    },
  };
};

export const CheckFullNameLength = (
  value: any,
  label: string,
  isRequired: boolean = true,
  maxLen: number = 115,
  minlen: number = 2,
) => {
  console.log("isRequired---1", value);
  if (value?.length > 0) {
    if (value.length <= minlen) {
      return (
        value?.trim().length >= minlen ||
        `${label} can not be less then ${minlen} characters`
      );
    } else if (value.length > minlen) {
      return (
        value?.trim().length <= maxLen ||
        `${label} can not be greater then ${maxLen} characters`
      );
    }
  }
  return true;
};
export const vsFullNameLengthRequired = (
  label: string,
  isRequired: boolean = true,
  maxLen?: number,
  minlen?: number,
) => {
  return {
    validate: {
      checkTextFielderequired: (value: string | undefined | null) =>
        value?.length > 0 ? checkTextFielderequired(value, label) : true,
      // CheckFullNameLength: (value: string | undefined | null) =>
      //   CheckFullNameLength(value, label, isRequired, maxLen, minlen),
    },
  };
};
export const CheckAddressLength = (
  value: any,
  label: string,
  isRequired: boolean = true,
  maxLen: number = 75,
  minlen: number = 2,
) => {
  if (value?.length > 0) {
    if (value.length <= minlen) {
      return (
        value?.trim().length >= minlen ||
        `${label} can not be less then ${minlen} characters`
      );
    } else if (value.length > minlen) {
      return (
        value?.trim().length <= maxLen ||
        `${label} can not be greater then ${maxLen} characters`
      );
    }
  }
  return true;
};
export const vsCheckAddressRequired = (
  label: string,
  isRequired: boolean = true,
  maxLen?: number,
  minlen?: number,
) => {
  return {
    validate: {
      checkTextFielderequired: (value: string | undefined | null) =>
        value?.length > 0 ? checkTextFielderequired(value, label) : true,
      CheckAddressLength: (value: string | undefined | null) =>
        CheckAddressLength(value, label, isRequired, maxLen, minlen),
    },
  };
};

export const vsCheckAddress1Required = (
  label: string,
  isRequired: boolean = true,
  maxLen?: number,
  minlen?: number,
) => {
  return {
    validate: {
      checkTextFielderequired: (value: string | undefined | null) =>
        isRequired ? checkTextFielderequired(value, label) : true,
      CheckAddressLength: (value: string | undefined | null) =>
        CheckAddressLength(value, label, isRequired, maxLen, minlen),
    },
  };
};
export const CheckLandMarkLength = (
  value: any,
  label: string,
  isRequired: boolean = true,
  maxLen: number = 180,
  minlen: number = 2,
) => {
  if (value?.length > 0) {
    if (value.length <= minlen) {
      return (
        value?.trim().length >= minlen ||
        `${label} can not be less then ${minlen} characters`
      );
    } else if (value.length > minlen) {
      return (
        value?.trim().length <= maxLen ||
        `${label} can not be greater then ${maxLen} characters`
      );
    }
  }
  return true;
};
export const vsCheckLandmarkRequired = (
  label: string,
  isRequired: boolean = true,
  maxLen?: number,
  minlen?: number,
) => {
  return {
    validate: {
      checkTextFielderequired: (value: string | undefined | null) =>
        value?.length > 0 ? checkTextFielderequired(value, label) : true,
      CheckAddressLength: (value: string | undefined | null) =>
        CheckAddressLength(value, label, isRequired, maxLen, minlen),
    },
  };
};

const CheckAbhaAddress = (
  value: any,
  label: string,
  isRequired: boolean = true,
  maxLen: number = 18,
  minlen: number = 8,
) => {
  if (value.length > 0 && value.length < 8) {
    return `${label} must be greater then ${minlen} characters`;
  } else if (value.length > 18) {
    return `${label} must be Less then ${maxLen} characters`;
  }
  const regex =
    /^(?![._])(?=[a-zA-Z0-9._]{8,18}$)(?!.*[._]{2})(?:(?!.*[._].*[._]).)*[a-zA-Z0-9]+([._]?[a-zA-Z0-9]+)*(?<![._])$/;
  if (value.length > 0 && !regex.test(value)) {
    return `${label} must be alphanumeric and can contain one dot or one underscore in the middle only.`;
  }
};

export const vsCheckAbhaAddressRequired = (
  label: string,
  isRequired: boolean = true,
  maxLen?: number,
  minlen?: number,
) => {
  return {
    validate: {
      checkTextFielderequired: (value: string | undefined | null) =>
        value?.length > 0 ? checkTextFielderequired(value, label) : true,
      CheckAbhaAddress: (value: string | undefined | null) =>
        CheckAbhaAddress(value, label, isRequired, maxLen, minlen),
    },
  };
};
const checkAadhaarNumber = (
  value: string,
  isRequired: boolean,
  label: string,
) => {
  if (value.length !== 12) {
    return "Please Enter a Valid Aadhaar Number!";
  }
  const aadhaarRegex = /^[2-9]{1}[0-9]{11}$/;
  if (!aadhaarRegex.test(value) && isRequired) {
    return "Please Enter a Valid Aadhaar Number!";
  }
};
export const vsCheckAadhaarNumberRequired = (
  label: string,
  isRequired: boolean = true,
  value: string,
) => {
  return {
    validate: {
      checkTextFielderequired: (value: string | undefined | null) =>
        isRequired ? checkTextFielderequired(value, label) : true,
      checkAadhaarNumber: (value: string | undefined | null) =>
        checkAadhaarNumber(value, isRequired, label),
    },
  };
};

const checkJSON = (value: string, isRequired: boolean, label: string) => {
  try {
    JSON.parse(value);
    return true;
  } catch (e) {
    return "Please Enter the correct JSON.";
  }
};

export const vscheckJSON = (label: string, isRequired: boolean = true) => {
  return {
    validate: {
      checkJSON: (value: string | undefined | null) => {
        if (value !== null && value !== "") {
          return checkJSON(value, isRequired, label);
        }
        return true;
      },
    },
  };
};

export const checkToggleRequired = (
  value: any,
  label: string,
  isRequired: boolean = true,
) => {
  if (isRequired === true) {
    if (Array.isArray(value)) {
      return value.length > 0 || `${label} can't be left blank`;
    }

    return value ? true : `${label} can't be left blank`;
  }

  return true;
};

export const vsCheckToggle = (label: string, isRequired: boolean = true) => {
  return {
    validate: {
      checkToggleRequired: (value: any) =>
        checkToggleRequired(value, label, isRequired),
    },
  };
};
export const checkPasswordPolicy = (
  password: string | undefined | null,
  username?: string,
  email?: string,
  mobileNumber?: string,
) => {
  if (!password) return true;

  if (password.length < 8) {
    return "Password must be atleast 8 characters long";
  }

  if (username && password.toLowerCase().includes(username.toLowerCase())) {
    return "Password cannot contain username";
  }

  if (email && password.toLowerCase().includes(email.toLowerCase())) {
    return "Password cannot contain email address";
  }

  if (mobileNumber) {
    const mobile = mobileNumber.replace(/\D/g, "");

    if (mobile && password.includes(mobile)) {
      return "Password cannot contain mobile number";
    }
  }

  // const uniqueChars = new Set(password).size;

  // if (uniqueChars < 4) {
  //   return "Password must contain at least 4 unique characters";
  // }

  return true;
};

export const vsCheckPassword = (
  label: string = "Password",
  username?: string,
  email?: string,
  mobileNumber?: string,
  isRequired: boolean = true,
) => {
  return {
    validate: {
      checkreq: (value: string | undefined | null) =>
        isRequired ? checkTextFielderequired(value, label) : true,

      checkPasswordPolicy: (value: string | undefined | null) =>
        checkPasswordPolicy(value, username, email, mobileNumber),
    },
  };
};

export const vsUserName = (
  label: string = "Username",
  isRequired: boolean = true,
) => {
  return {
    validate: {
      checkreq: (value: string | undefined | null) =>
        isRequired ? checkTextFielderequired(value, label) : true,

      checkMinLength: (value: string | undefined | null) =>
        !value || value.length >= 2
          ? true
          : `${label} must be at least 2 characters.`,

      checkMaxLength: (value: string | undefined | null) =>
        !value || value.length <= 20
          ? true
          : `${label} cannot exceed 20 characters.`,

      checkPattern: (value: string | undefined | null) =>
        !value || /^[a-zA-Z0-9._]+$/.test(value)
          ? true
          : `${label} can contain only letters, numbers, dot (.) and underscore (_).`,
    },
  };
};
