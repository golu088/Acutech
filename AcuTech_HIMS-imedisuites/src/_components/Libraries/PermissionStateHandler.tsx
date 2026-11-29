"use client";

import React from "react";
import {
  Box,
  Typography,
  CircularProgress,
  Card,
  CardContent,
  Button,
  Stack,
  Sheet,
} from "@mui/joy";
import ErrorOutlineRounded from "@mui/icons-material/ErrorOutlineRounded";
import LockOutlined from "@mui/icons-material/LockOutlined";
import RefreshRounded from "@mui/icons-material/RefreshRounded";
import Loader1 from "../_Layouts/Loader1";

interface PermissionStateHandlerProps {
  isLoading: boolean;
  isError: boolean;
  isViewAllowed?: boolean;
  onRetry?: () => void;
  children: React.ReactNode;
}

const Wrapper = ({ children }: { children: React.ReactNode }) => (
  <Sheet
    sx={{
      minHeight: "calc(100vh - 70px)",
      width: "100%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background:
        "linear-gradient(135deg, #f5f7fa 0%, #e4ecf7 100%)",
    }}
  >
    {children}
  </Sheet>
);

export const PermissionStateHandler = ({
  isLoading,
  isError,
  isViewAllowed,
  onRetry,
  children,
}: PermissionStateHandlerProps) => {

  const handleRetry = () => {
    if (onRetry) {
      onRetry();
    } else {
      window.location.reload();
    }
  };

  if (isLoading) {
    return (
      <Loader1 msg="Checking Access..."></Loader1>
    );
  }

  if (isError) {
    return (
      <Wrapper>
        <Card
          variant="outlined"
          color="danger"
          sx={{
            p: 4,
            minWidth: 360,
          }}
        >
          <CardContent sx={{ display: 'flex', alignItems: 'center' }}>
            <ErrorOutlineRounded
              sx={{ fontSize: 56, mb: 1, alignSelf: 'center' }}
              color="error"
            />
            <Typography level="h3">Permission Error</Typography>
            <Typography level="body-sm" sx={{ mt: 1 }}>
              Unable to retrieve permission data.
            </Typography>

            <Button
              startDecorator={<RefreshRounded />}
              sx={{ mt: 3 }}
              variant="solid"
              color="danger"
              onClick={handleRetry}
            >
              Reload
            </Button>
          </CardContent>
        </Card>
      </Wrapper>
    );
  }

  if (isViewAllowed !== true && isLoading === false) {
    return (
      <Wrapper>
        <Card
          variant="soft"
          color="warning"
          sx={{
            p: 4,
            minWidth: 360,
          }}
        >
          <CardContent sx={{ display: 'flex', alignItems: 'center' }}>
            <LockOutlined
              sx={{ fontSize: 56, mb: 1, alignSelf: 'center' }}
              color="warning"
            />
            <Typography level="h3">Access Denied</Typography>
            <Typography level="body-sm" sx={{ mt: 1 }}>
              You do not have permission to access this page.
            </Typography>
          </CardContent>
        </Card>
      </Wrapper>
    );
  }

  return <>{children}</>;
};