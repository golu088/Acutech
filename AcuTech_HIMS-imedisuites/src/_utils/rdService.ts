/* eslint-disable no-loop-func */
/**
 * RD Service (Registered Device Service) client for locally connected biometric devices
 * (Mantra MFS100 / MIS100V2, Iritech, EPI1000, Morpho, ...).
 *
 * The device's RD service runs on the client machine at `https://localhost:{11100..11120}`
 * and is called with the custom HTTP methods `RDSERVICE` / `DEVICEINFO` / `CAPTURE`.
 *
 * Flow:
 *   1. `discoverDevice()` scans ports 11100-11120, stores the discovered port / device URL
 *      in localStorage (`rd_device_port`, `rd_device_url`) and fetches the device info XML.
 *      Because the discovery is asynchronous, the result is reported through the optional
 *      `onComplete` callback instead of a return value.
 *   2. `getJSONCapture()` sends the CAPTURE request with the PidOptions XML (including the
 *      WADH = Base64(SHA-256(...)) signature) and returns the PID XML response Base64-encoded,
 *      or the string "error" on failure.
 */
import Base64 from "crypto-js/enc-base64";
import Utf8 from "crypto-js/enc-utf8";
import sha256 from "crypto-js/sha256";

export const RD_SCAN_PORT_START = 11100;
export const RD_SCAN_PORT_END = 11120;

var port = "";
var devInfoUrl = "";
var devcap = "";
var deviceInfoXml = "";

export interface RdDiscoverResult {
  success: boolean;
  port: string;
  deviceInfoXml: string;
  message?: string;
}

export type RdDiscoverCallback = (result: RdDiscoverResult) => void;

/** Creates an XHR for talking to the local RD service (with legacy IE11 ActiveXObject fallback). */
var createXhr = function (): XMLHttpRequest {
  var ua = window.navigator.userAgent;
  var msie = ua.indexOf("MSIE ");
  if (msie > 0 || !!ua.match(/Trident.*rv:11\./)) {
    // IE browser
    var ActiveXObject = (
      window as unknown as { ActiveXObject?: new (name: string) => XMLHttpRequest }
    ).ActiveXObject;
    if (ActiveXObject) {
      return new ActiveXObject("Microsoft.XMLHTTP");
    }
  }
  // other browsers
  return new XMLHttpRequest();
};

/**
 * Scans the RD service ports and fetches the device info of the first READY device found.
 * The outcome (success/failure + device info XML) is reported via `onComplete`.
 */
export function discoverDevice(onComplete?: RdDiscoverCallback): void {
  var deviceFound = false;
  var portsSettled = 0;
  var reported = false;
  var totalPorts = RD_SCAN_PORT_END - RD_SCAN_PORT_START + 1;

  var report = function (result: RdDiscoverResult) {
    if (reported) return;
    reported = true;
    if (onComplete) onComplete(result);
  };

  var scan_port_start = RD_SCAN_PORT_START;
  var scan_port_end = RD_SCAN_PORT_END;

  for (var scan_port = scan_port_start; scan_port <= scan_port_end; scan_port++) {
    getJSON_rdser(scan_port, function (err, data, prt) {
      portsSettled++;
      if (err !== null && err !== 0 && err !== 12029) {
        alert("Something went wrong: " + err);
      } else {
        if (
          String(data) !== "" &&
          !String(data).includes("NOTREADY") &&
          String(data).includes("READY")
        ) {
          deviceFound = true;
          var parser = new DOMParser();
          var xmlDoc = parser.parseFromString(String(data), "text/xml");
          var cells = xmlDoc.getElementsByTagName("Interface");
          for (var i = 0; i < cells.length; i++) {
            var id = cells[i].getAttribute("id");
            if (id === "CAPTURE") devcap = cells[i].getAttribute("path") ?? "";
            else if (id === "DEVICEINFO") devInfoUrl = cells[i].getAttribute("path") ?? "";
          }
          port = prt;
          window.localStorage.setItem("rd_device_port", port);
          window.localStorage.setItem("rd_device_url", devInfoUrl);
          getJSON_info(onComplete);
        }
      }
      // All ports answered and none of them was a READY RD service.
      if (!deviceFound && portsSettled === totalPorts) {
        report({
          success: false,
          port: "",
          deviceInfoXml: "",
          message:
            "No RD device found on ports " +
            scan_port_start +
            "-" +
            scan_port_end +
            ". Ensure the device RD service is running and that its certificate (https://localhost:11100) is trusted.",
        });
      }
    });
  }

  function getJSON_rdser(
    prt: number,
    callback: (err: number | null, data: string, prt: string) => void
  ): void {
    var url = "https://localhost:" + prt;
    var xhr = createXhr();
    var settled = false;
    var settle = function (err: number | null, data: string) {
      if (settled) return;
      settled = true;
      callback(err, data, String(prt));
    };
    xhr.open("RDSERVICE", url, true);
    xhr.onreadystatechange = function () {
      if (xhr.readyState === 4) {
        if (xhr.status === 200) {
          settle(null, xhr.responseText);
        } else {
          // Not a RD service / closed port - silently skip (err 0 is ignored by the caller).
          settle(0, "");
        }
      }
    };
    xhr.onerror = function () {
      settle(0, "");
    };
    xhr.send();
  }

  var getJSON_info = function (onComplete?: RdDiscoverCallback): void {
    var devicePort = window.localStorage.getItem("rd_device_port");
    var deviceUrl = window.localStorage.getItem("rd_device_url");
    if (!devicePort || !deviceUrl) {
      report({
        success: false,
        port: "",
        deviceInfoXml: "",
        message: "Device info URL is missing.",
      });
      return;
    }
    var url = "https://localhost:" + devicePort + deviceUrl;
    var xhr = createXhr();
    var settled = false;
    var settle = function (success: boolean) {
      if (settled) return;
      settled = true;
      if (success) {
        report({ success: true, port: port, deviceInfoXml: deviceInfoXml });
      } else {
        report({
          success: false,
          port: port,
          deviceInfoXml: "",
          message:
            "Error while connecting to RD device. Please ensure that device is connected.",
        });
      }
    };
    xhr.open("DEVICEINFO", url, true);
    xhr.onreadystatechange = function () {
      if (xhr.readyState === 4) {
        if (xhr.status === 200) {
          deviceInfoXml = String(xhr.response ?? "");
          settle(true);
        } else {
          settle(false);
        }
      }
    };
    xhr.onerror = function () {
      settle(false);
    };
    xhr.send();
  };
}

/** Currently discovered device info XML (empty string until a discovery succeeded). */
export var getDeviceInfoXml = function (): string {
  return deviceInfoXml;
};

/** Currently discovered RD service port (empty string until a discovery succeeded). */
export var getRdPort = function (): string {
  return port;
};

/**
 * Performs the CAPTURE request against the discovered RD service.
 * Returns the PID XML response Base64-encoded, or the string "error" on failure.
 * Kept synchronous (async = false) like the original implementation - the RD service
 * blocks the request until the capture completes or the device timeout is reached.
 */
export var getJSONCapture = function (dev?: string): string {
  var deviceType = "F";
  var devicePort = window.localStorage.getItem("rd_device_port");

  dev = dev ?? deviceInfoXml;
  if (!dev || !devcap || !devicePort) {
    return "error";
  }
  if (
    dev.includes("EPI1000") ||
    dev.includes("IRITECH") ||
    dev.includes("MIS100V2") ||
    dev.includes("MFS100")
  ) {
    deviceType = "I";
  } else {
    deviceType = "F";
  }
  if (dev.includes("MFS100")) {
    deviceType = "F";
  }

  var ra = deviceType;
  var rc = "Y";
  var lr = "Y";
  var de = "N";
  var pfr = "N";
  var text = "2.5" + ra + rc + lr + de + pfr;
  var wadh = Base64.stringify(sha256(text)); //Convert to SHA-256; and then to base64

  var url = "https://localhost:" + devicePort + devcap;
  //very important variable
  var InputXml =
    '<PidOptions ver="1.0">' +
    '<Opts env="P" fCount="1" fType="2" format="0" pidVer="2.0"  wadh="' +
    wadh +
    '" posh="UNKNOWN" timeout="10000"/>' +
    "</PidOptions>";

  var xhr = createXhr();
  xhr.open("CAPTURE", url, false);
  xhr.send(InputXml);
  if (xhr.status === 200) {

    return Base64.stringify(Utf8.parse(xhr.responseText));
  } else {
    return "error";
  }
};