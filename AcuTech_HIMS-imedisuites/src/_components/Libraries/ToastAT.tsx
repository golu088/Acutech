import * as React from 'react';
import Typography from '@mui/joy/Typography';
import Button from '@mui/joy/Button';
import Stack from '@mui/joy/Stack';
import Box from '@mui/joy/Box';
import { toast, ToastOptions, Id } from 'react-toastify';

// Action option added by Sandeep on 26 May 2026

type ToastType = 'success' | 'error' | 'info' | 'warn';

type ActionVariant =
  | 'primary'
  | 'secondary'
  | 'success'
  | 'danger'
  | 'warning';

interface ToastActionButton {
  sequence?: number;
  label: string;
  variant?: ActionVariant;
  onClick: () => void;
}

type ToastInput =
  | string
  | {
    title?: string;
    description?: string;
    requireAction?: boolean;
    actions?: ToastActionButton[];
  };

type ToastFn = (
  message: ToastInput,
  options?: ToastOptions
) => void;

interface ToastAT {
  success: ToastFn;
  error: ToastFn;
  info: ToastFn;
  warn: ToastFn;
}

const getButtonColor = (
  variant: ActionVariant = 'primary'
):
  | 'primary'
  | 'neutral'
  | 'success'
  | 'danger'
  | 'warning' => {
  switch (variant) {
    case 'danger':
      return 'danger';

    case 'success':
      return 'success';

    case 'warning':
      return 'warning';

    case 'secondary':
      return 'neutral';

    default:
      return 'primary';
  }
};

const getDescriptionColor = (type: ToastType) => {
  switch (type) {
    case 'success':
      return 'success.softColor';

    case 'error':
      return 'danger.softColor';

    case 'warn':
      return 'warning.softColor';

    case 'info':
    default:
      return 'primary.softColor';
  }
};

const createToast =
  (type: ToastType): ToastFn =>
    (message, options) => {
      const data =
        typeof message === 'string'
          ? {
            title: message
          }
          : message;

      const {
        title,
        description,
        actions = [],
        requireAction = false
      } = data;

      const sortedActions = [...actions].sort(
        (a, b) => (a.sequence ?? 0) - (b.sequence ?? 0)
      );

      const isSingleAction = sortedActions.length === 1;

      let toastId: Id;

      const handleActionClick = (
        action: ToastActionButton
      ) => {
        action.onClick();

        if (requireAction) {
          toast.dismiss(toastId);
        }
      };

      const content = (
        <Stack
          direction={isSingleAction ? 'row' : 'column'}
          spacing={1}
          alignItems={
            isSingleAction ? 'center' : 'stretch'
          }
          justifyContent="space-between"
          sx={{ width: '100%' }}
        >
          <Box sx={{ flex: 1 }}>
            <Stack spacing={0.15}>
              {title && (
                <Typography
                  level="title-sm"
                  sx={{
                    fontSize: '11.5px',
                    fontWeight: 700,
                    lineHeight: 1.4,
                    color: 'inherit'
                  }}
                >
                  {title}
                </Typography>
              )}

              {description && (
                <Typography
                  level="body-xs"
                  sx={{
                    fontSize: '11px',
                    fontWeight: 500,
                    lineHeight: 1.2,
                    color: getDescriptionColor(type)
                  }}
                >
                  {description}
                </Typography>
              )}
            </Stack>
          </Box>

          {sortedActions.length > 0 && (
            <Stack
              direction="row"
              spacing={1}
              flexWrap="wrap"
              useFlexGap
              justifyContent={
                isSingleAction
                  ? 'flex-end'
                  : 'flex-start'
              }
            >
              {sortedActions.map((action, index) => (
                <Button
                  key={`${action.label}-${index}`}
                  size="sm"
                  variant="soft"
                  color={getButtonColor(action.variant)}
                  onClick={() =>
                    handleActionClick(action)
                  }
                  sx={{
                    minHeight: 'auto',
                    minWidth: 'auto',
                    fontSize: '11px',
                    fontWeight: 700,
                    px: 1,
                    py: 0.3,
                    whiteSpace: 'nowrap'
                  }}
                >
                  {action.label}
                </Button>
              ))}
            </Stack>
          )}
        </Stack>
      );


      switch (type) {
        case 'success':
          toastId = toast.success(content, {
            ...options,
            autoClose: requireAction
              ? false
              : options?.autoClose,
            closeOnClick: !requireAction,
            closeButton: true
          });
          break;

        case 'error':
          toastId = toast.error(content, {
            ...options,
            autoClose: requireAction
              ? false
              : options?.autoClose,
            closeOnClick: !requireAction,
            closeButton: true
          });
          break;

        case 'info':
          toastId = toast.info(content, {
            ...options,
            autoClose: requireAction
              ? false
              : options?.autoClose,
            closeOnClick: !requireAction,
            closeButton: true
          });
          break;

        case 'warn':
          toastId = toast.warn(content, {
            ...options,
            autoClose: requireAction
              ? false
              : options?.autoClose,
            closeOnClick: !requireAction,
            closeButton: true
          });
          break;
      }
    };

export const toastAT: ToastAT = {
  success: createToast('success'),
  error: createToast('error'),
  info: createToast('info'),
  warn: createToast('warn')
};