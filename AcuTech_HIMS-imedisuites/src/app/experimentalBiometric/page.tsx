"use client";

import * as React from "react";
import FingerprintIcon from "@mui/icons-material/Fingerprint";
import {
  Alert,
  Box,
  Button,
  Stack,
  Textarea,
  Typography,
} from "@mui/joy";
import {
  discoverDevice,
  getJSONCapture,
  RD_SCAN_PORT_END,
  RD_SCAN_PORT_START,
  type RdDiscoverResult,
} from "@acutech_utils/rdService";

type StatusColor = "neutral" | "success" | "warning" | "danger";

const Page = () => {
  const [discovering, setDiscovering] = React.useState(false);
  const [capturing, setCapturing] = React.useState(false);
  const [deviceFound, setDeviceFound] = React.useState(false);
  const [deviceXml, setDeviceXml] = React.useState("");
  const [pid, setPid] = React.useState("");
  const [status, setStatus] = React.useState(
    "Connect the biometric device, then click 'Discover Device' to find its RD service."
  );
  const [statusColor, setStatusColor] = React.useState<StatusColor>("neutral");

  const handleDiscoverDevice = () => {
    setDiscovering(true);
    setDeviceFound(false);
    setPid("");
    setDeviceXml("");
    setStatusColor("warning");
    setStatus(
      `Scanning RD service ports ${RD_SCAN_PORT_START}-${RD_SCAN_PORT_END} on https://localhost ...`
    );

    discoverDevice((result: RdDiscoverResult) => {
      setDiscovering(false);
      if (result.success) {
        setDeviceFound(true);
        setDeviceXml(result.deviceInfoXml);
        setStatusColor("success");
        setStatus(
          `Device discovered on port ${result.port}. Place the finger/iris on the device and click 'Capture'.`
        );
      } else {
        setDeviceFound(false);
        setStatusColor("danger");
        setStatus(
          result.message ??
          "No RD device found. Ensure the device RD service is running and its certificate is trusted."
        );
      }
    });
  };

  const handleCapture = () => {
    setCapturing(true);
    setPid("");
    setStatusColor("warning");
    setStatus("Capturing biometric... place the finger/iris on the device scanner.");

    // Yield a frame so the status paints before the (synchronous) CAPTURE request blocks the thread.
    window.setTimeout(() => {
      try {
        const response = getJSONCapture();
        setCapturing(false);
        if (!response || response === "error") {
          setStatusColor("danger");
          setStatus(
            "Capture failed. Ensure the device is connected and click 'Discover Device' again."
          );
          return;
        }
        setPid(response);
        setStatusColor("success");
        setStatus("Capture successful. PID (Base64) is shown in the textarea below.");
      } catch {
        setCapturing(false);
        setStatusColor("danger");
        setStatus("Capture failed with an unexpected error.");
      }
    }, 50);
  };

  const handleClear = () => {
    setPid("");
    setStatusColor("neutral");
    setStatus("Cleared. Ready for a new capture.");
  };

  return (
    <Stack spacing={2} sx={{ p: 3, maxWidth: 960, mx: "auto" }}>
      <Typography level="h4" startDecorator={<FingerprintIcon />}>
        Experimental Biometric (RD Services)
      </Typography>

      <Stack direction="row" spacing={2} useFlexGap flexWrap="wrap">
        <Button
          loading={discovering}
          startDecorator={<FingerprintIcon />}
          onClick={handleDiscoverDevice}
        >
          Discover Device
        </Button>
        <Button
          loading={capturing}
          disabled={!deviceFound || discovering}
          onClick={handleCapture}
        >
          Capture
        </Button>
        <Button color="neutral" variant="soft" onClick={handleClear}>
          Clear
        </Button>
      </Stack>

      <Alert color={statusColor} variant="soft">
        {status}
      </Alert>

      <Box>
        <Typography level="title-sm" sx={{ mb: 1 }}>
          PID (Base64)
        </Typography>
        <Textarea
          minRows={8}
          maxRows={16}
          value={pid}
          onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setPid(e.target.value)}
          placeholder="The captured PID (Base64 encoded PID XML) will appear here after a successful capture."
          slotProps={{ textarea: { style: { fontFamily: "monospace" } } }}
        />
      </Box>

      {deviceXml ? (
        <Box>
          <Typography level="title-sm" sx={{ mb: 1 }}>
            Device Info (XML)
          </Typography>
          <Textarea
            minRows={4}
            maxRows={10}
            value={deviceXml}
            readOnly
            slotProps={{ textarea: { style: { fontFamily: "monospace" } } }}
          />
        </Box>
      ) : null}
    </Stack>
  );
};

export default Page;