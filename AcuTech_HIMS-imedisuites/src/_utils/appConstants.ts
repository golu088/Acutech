/*
 * @Author: Sandeep Kumar
 * @Date: 2023-09-26 17:22:30
 * @Last Modified by: Sandeep Kumar
 * @Last Modified time: 2024-09-06 18:53:06
 */
//@ts-nocheck
//@ts-ignore
// import { ApibaseAddress } from "../src/appConfig";
import startOfToday from "date-fns/startOfToday";
import differenceInDays from "date-fns/differenceInDays";
import parseISODate from "date-fns/parseISO";
import formatDate from "date-fns/format";
import Compressor from "compressorjs";
import { endOfDay, format, intervalToDuration, parse, set } from "date-fns";
import { ApiBaseAddress } from "../_app_config/acutech_system_config";
import { vGlobalAPIPath } from "@acutech_WEP/Base/baseEndPoints";
import { WithImplicitCoercion } from "buffer";
export const enumHttpData = Object.freeze({
  OK: 200,
});
const vGlobalDateFormat = "dd/MM/yyyy";
export const SQL_DATE_FORMAT = "yyyy-MM-dd";
export const SQL_DATE_TIME_FORMAT = "yyyy-MM-dd HH:mm:ss";
export const getImageFormat = (
  flag: string,

  id: number,
  type: string = "PRIMARY",
  user_id: number = 1,
  width: number = 32,
  height: number = 32,
  quality_code: string = "",
  quality: number = 0,
  size_code: string = "original",
  status: boolean = true,
  session_id: string = "",
  language_id: number = 0,
  location_id: number = 0,
  org_id: number = 5,
  installation_id: number = 0,
) => {

  return new URL(
    `${ApiBaseAddress}${vGlobalAPIPath}/v1/SYM/sym_images/GetImages?flag=${flag}&type=${type}&id=${id}&width=${width}&height=${height}&quality_code=${quality_code}&quality=${quality}&size_code=${size_code}&status=${status}&user_id=${user_id}&session_id=${session_id}&language_id=${language_id}&location_id=${location_id}&org_id=${org_id}&installation_id=${installation_id}`,
    //ApiBaseAddress
  ).toString();
};
export const getUrlParameter = (name: string) => {
  name = name.replace(/[\[]/, "\\[").replace(/[\]]/, "\\]");
  var regex = new RegExp("[\\?&]" + name + "=([^&#]*)");
  var results = regex.exec(location.search);
  return results === null
    ? ""
    : decodeURIComponent(results[1].replace(/\+/g, " "));
};
export const btoaImplementation = (
  str: string | WithImplicitCoercion<string> | boolean,
) => {
  console.log("str", str);
  try {
    return btoa(str as string);
  } catch (err) {
    return Buffer.from(str).toString("base64");
  }
};

export const atobImplementation = (str: string) => {
  console.log("str", str);
  try {
    return atob(str);
  } catch (err) {
    return Buffer.from(str, "base64").toString();
  }
};

export const exceedsDays = (
  date: string | Date | null | number,
  numberOfDays: number,
) => {
  var today = startOfToday();
  var diff = differenceInDays(today, date as Date | number);
  return diff > numberOfDays;
};

export const IsMobileOrEmail = (inputData: string) => {
  var IsMobile = true;
  if (/^([\w\.\-]+)@([\w\-]+)((\.(\w){2,3})+)$/.test(inputData)) {
    IsMobile = false;
  } else if (/^[0][1-9]\d{9}$|^[1-9]\d{9}$/.test(inputData)) {
    IsMobile = true;
  }
  return IsMobile;
};

export const JSON2QueryParam = (params: object) => {
  return (Object.keys(params) as string[])
    .map(
      (key: string) =>
        (key +
          "=" +
          (params as object[])[(key as unknown) as number]) as string,
    )
    .join("&");
};

export const isParseISODate = (params: object | string) => {
  //
  if (params) {
    return params instanceof Date ? params : parseISODate(params as string);
  } else {
    return params;
  }
};

export const compressImage = async (config: Compressor.Options, file: File) => {
  return new Promise((resolve, reject) => {
    new Compressor(file, {
      ...config,
      // config.quality: 0.8,
      // config.maxWidth:4096,
      // config.convertSize:500000,
      success: (result) => {
        resolve(
          new File([result], file.name, {
            type: result.type,
          }),
        );
      },
      error: (error) => reject(error),
    });
  });
};

export const GlobalDateFormat = (params?: object) => {
  return vGlobalDateFormat;
};
export const GlobalDateTimeFormat = (params?: object) => {
  // return "dd MMM yyyy hh:mm aaa";
  // return "dd/MM/yyyy  hh:mm aaa"
  return "dd/MM/yyyy HH:mm";
};
export const GlobalTimeFormat = (params?: object) => {
  return "HH:mm";
};
export const MoneyTypeToNumber = (
  value: string | number | undefined | null,
  defaultValue?: number,
): string | number | undefined | null => {
  if (value && typeof value === "number") {
    return value;
  } else if (value && typeof value === "string") {
    return parseFloat((value as string).replace(",", "")) as number;
  }
  return value;
};

export const isParseDateFormatter = (
  params: object | string,
  format: string = vGlobalDateFormat,
) => {
  if (params) {
    return params instanceof Date
      ? formatDate(params, format)
      : formatDate(parseISODate(params as string), format);
  } else {
    return params;
  }
};

export const simulateCall = (phoneNumber: string) =>
  window.open(`tel:${phoneNumber}`, "_self");

export const calculateFullAge = (dob: Date | string) => {
  let birthDate: Date | string = dob;
  if (typeof dob === "string") {
    birthDate = parse(dob, "dd/MM/yyyy", new Date());
  }
  const { years, months, days } = intervalToDuration({
    start: birthDate as Date | number,
    end: new Date(),
  });
  return { years, months, days };
};

export const getCurrentDate: string = format(new Date(), "dd/MM/yyyy hh:mm a");

// Added by Pradum on 18 Jan 2024

export const checkIFNotNullANDNotEmpty = (str: string | null | undefined) => {
  return !(str === undefined || str === null || str === "");
};

export const checkIFNullANDEmpty = (str: string | null | undefined) => {
  return str === undefined || str === null || str === "";
};

//Added by sandeep, 07 March 2024
export function getBackgroundImage(srcSet = "") {
  const imageSet = srcSet
    .split(", ")
    .map((str) => {
      const [url, dpi] = str.split(" ");
      return `url("${url}") ${dpi}`;
    })
    .join(", ");
  return `image-set(${imageSet})`;
}

//Added by sandeep, 16 April 2024
export const fileToBase64 = (file: File) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = (error) => reject(error);
  });

// Added By Pradum On 06 May 2024
//modify By Raja Ray on 07 April 2025
export const numberToMoney = (
  number: number,
  isINRSymbolShow: boolean = false,
  minimumFractionDigits: number = 2,
  maximumFractionDigits: number = 2,
) => {
  if (!number) return "0.00";

  const formattedNumber = new Intl.NumberFormat("en-IN", {
    minimumFractionDigits,
    maximumFractionDigits,
    ...(isINRSymbolShow && { style: "currency", currency: "INR" }),
  }).format(number);

  return isINRSymbolShow
    ? formattedNumber.replace("₹", "₹\u00A0")
    : formattedNumber;
};

//Added by sandeep on 28 May 2024, Type should be object
// @ts-ignore
export const deepMerge = (target: object, source: object) => {
  const result = { ...target, ...source };
  for (const key of Object.keys(result)) {
    // @ts-ignore
    result[key] =
      typeof target[key] == "object" && typeof source[key] == "object"
        ? // @ts-ignore
        deepMerge(target[key], source[key])
        : // @ts-ignore
        structuredClone(result[key]);
  }
  return result;
};

//Added By sandeep on 24 Aug 2024, For CODE , etc
export const checkTransformCode = (str: string | null | undefined) => {
  if (str === undefined || str === null || str === "") {
    return str;
  } else {
    return str
      .toString()
      .trim()
      .toUpperCase();
  }
};

//Added by sandeep on 04 Sep 2024
export const generateKeyValuePair = async () => {
  const keyPair = await window.crypto.subtle.generateKey(
    {
      name: "RSA-OAEP",
      modulusLength: 2048,
      publicExponent: new Uint8Array([1, 0, 1]),
      hash: "SHA-256",
    },
    true,
    ["encrypt", "decrypt"],
  );
  return keyPair;
};

export const encryptData = async (
  data: string,
  keyPair: CryptoKeyPair,
  flag: string,
) => {
  const encrypted = await window.crypto.subtle.encrypt(
    {
      name: "RSA-OAEP",
    },
    keyPair.publicKey,
    new TextEncoder().encode(data),
  );
  //@ts-ignore
  //@ts-nocheck
  return btoa(String.fromCharCode(...new Uint8Array(encrypted)));
};

export const decryptData = async (
  encryptedData: string,
  keyPair: CryptoKeyPair,
  flag: string,
) => {
  const decrypted = await window.crypto.subtle.decrypt(
    {
      name: "RSA-OAEP",
    },
    keyPair.privateKey,
    new Uint8Array(
      atob(encryptedData)
        .split("")
        .map((c) => c.charCodeAt(0)),
    ),
  );
  return new TextDecoder().decode(decrypted);
};

// Added By Pradum On 06 March 2025
export const downloadPdf = ({
  pdfUrl,
  fileName,
}: {
  pdfUrl: string;
  fileName: string;
}) => {
  const link = document.createElement("a");
  link.href = pdfUrl;
  link.download = fileName + ".pdf";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(pdfUrl), 5000);
};

export const toCapitalizedCase = (str: string) => {
  return str.replace(/\b\w/g, (char) => char.toUpperCase());
};

// Added By Pradum On 06 May 2024
export const formatNumberWithPrefix = (
  num: number,
  minDigits: number = 2,
): string => {
  return num.toLocaleString("en-US", {
    minimumIntegerDigits: minDigits,
    useGrouping: false,
  });
};

// export const getInitials = (name) => {
//   const nameParts = name.split(" ");
//   const initials =
//     nameParts[0].charAt(0).toUpperCase() +
//     nameParts[nameParts.length - 1].charAt(0).toUpperCase();
//   return initials;
// };

export const getInitials = (name?: string) => {
  if (!name) return "";

  try {
    const words = name
      .trim()
      .split(" ")
      .filter(Boolean);

    if (words.length === 1) {
      return words[0][0];
    }

    return `${words[0][0]}${words[words.length - 1][0]}`;
  }
  catch (e) {
    return null;
  }

};

export const downloadImage = ({
  pdfUrl,
  fileName,
}: {
  pdfUrl: string;
  fileName: string;
}) => {
  const link = document.createElement("a");
  link.href = pdfUrl;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(pdfUrl), 5000);
};

//Added By Pradum On 23 April 2025
export const base64ToFile = (base64, filename = "temimg") => {
  const [header, data] = base64.split(",");
  const mime = header.match(/:(.*?);/)[1];
  const binary = atob(data);
  const array = Uint8Array.from(binary, (char) => char.charCodeAt(0));
  return new File([array], filename, { type: mime });
};

//Added By Pradum On 25 Jun 2025
export const emptyStringsToNull = (obj) => {
  if (Array.isArray(obj)) {
    return obj.map(emptyStringsToNull);
  } else if (obj !== null && typeof obj === "object") {
    return Object.fromEntries(
      Object.entries(obj).map(([key, value]) => [
        key,
        emptyStringsToNull(value),
      ]),
    );
  } else {
    return obj === "" ? null : obj;
  }
};

// Added By Pradum On 17 Sep 2025
export const applyDefault = <T>(
  list: T[] | undefined,
  code: string | undefined,
  codeKey: keyof T,
  valueKey: keyof T,
  fieldName: keyof IPatientBillDtDefVal,
  setValue: (name: any, value: any, opts?: any) => void,
) => {
  if (!list?.length || !code) return;

  const normalizedCode = code
    .toString()
    .trim()
    .toLowerCase();

  const obj = list.find((x: any) => {
    const val = x?.[codeKey];
    if (val === undefined || val === null || val === "") return false;

    return (
      val
        .toString()
        .trim()
        .toLowerCase() === normalizedCode
    );
  });

  if (obj) {
    setValue(fieldName, obj[valueKey], {
      shouldValidate: true,
      shouldDirty: true,
      shouldTouch: true,
    });
  }
};

// Added By Pradum On 17 Sep 2025
export const applyDefaultObject = <T>(
  list: T[] | undefined,
  code: string | undefined,
  codeKey: keyof T,
  fieldName: keyof IPatientBillDtDefVal,
  setValue: (name: any, value: any, opts?: any) => void,
) => {
  if (!list || !code) return;
  const obj = list.find((x) => x[codeKey] === code);
  if (obj) {
    setValue(fieldName, obj, { shouldValidate: true });
  }
};

// Added By Pradum On 26 Nov 2025
const sqlFormat = (value, fmt) => {
  if (!value) return null;

  try {
    const dateObj = value instanceof Date ? value : new Date(value);
    if (isNaN(dateObj.getTime())) return null;
    return format(dateObj, fmt);
  } catch {
    return value;
  }
};
// Added By Pradum On 26 Nov 2025
export const toSqlDateTime = (value) => sqlFormat(value, SQL_DATE_TIME_FORMAT);

// Added By Pradum On 26 Nov 2025
export const toSqlDate = (value) => sqlFormat(value, SQL_DATE_FORMAT);

// Added By Sakshi On 10 Dec 2025

export const FormatDateTIME = (
  params: Date | string | null | undefined,
  fmt: string = "yyyy-MM-dd HH:mm:ss",
): string | null => {
  if (!params) return null;

  const date = params instanceof Date ? params : new Date(params);

  // if (!isValid(date)) return null;

  return format(date, fmt);
};

export const combineDateTime = (dateStr: any, timeStr: any) => {
  if (!dateStr || !timeStr) return null;

  const d = new Date(dateStr);
  const t = new Date(timeStr);

  return format(
    set(d, {
      hours: t.getHours(),
      minutes: t.getMinutes(),
      seconds: t.getSeconds(),
    }),
    "yyyy-MM-dd HH:mm:ss",
  );
};
//added by lalit on 06 march 2026

export const maskValue = (
  value: string,
  type: "mobile" | "aadhaar" | "abha" | "abha_address" | "email",
) => {
  if (!value) return "";

  const digits = value;
  console.log("digits", digits, value);
  switch (type) {
    case "mobile": {
      if (digits.length <= 4) return digits;
      return "X".repeat(digits.length - 4) + digits.slice(-4);
    }
    case "aadhaar":
      return digits.length >= 4 ? "xxxxxxxx" + digits.slice(-4) : digits;

    case "abha":
      return digits.length >= 4 ? "xx-xxxx-xxxx-" + digits.slice(-4) : digits;

    case "abha_address":
      if (!value) return "";

      const [username, domain] = value.split("@");

      if (!username || !domain) return value;

      const visiblePart = username.slice(0, 3);
      const maskedPart = "x".repeat(Math.max(username.length - 3, 0));

      return `${visiblePart}${maskedPart}@${domain}`;
    case "email":
      if (!value) return "";

      const [eusername, edomain] = value.split("@");
      if (!eusername || !edomain) return value;

      const visible = eusername.slice(0, 3);
      const masked = "x".repeat(Math.max(eusername.length - 3, 0));

      return `${visible}${masked}@${edomain}`;
    default:
      return value;
  }
};


// Added By Pradum On 18 May 2026
export const fromSqlDateTime = (value) => {
  if (!value) return null;

  try {
    if (value instanceof Date) {
      return value;
    }

    return parse(
      value,
      SQL_DATE_TIME_FORMAT,
      new Date()
    );
  } catch {
    return null;
  }
};

export const AttendanceTimeFormat = (params?: object) => {
  return "HH:mm:ss";
};

export const GlobalDateTimeFormatWithSec = (params?: object) => {
  return "dd/MM/yyyy HH:mm:ss";
};

export const stripHtmlTags = (value?: string | null): string => {
  if (!value) return '';
  const hasTags = /<[^>]+>/.test(value);
  return hasTags ? value.replace(/<[^>]*>/g, '').trim() : value;
};



export const openTargetUrl = (
  targetUrl: string,
  isNewTab: boolean = false
) => {
  if (!targetUrl) return;

  if (isNewTab) {
    window.open(targetUrl, "_blank", "noopener,noreferrer");
  } else {
    window.location.href = targetUrl;
  }
};