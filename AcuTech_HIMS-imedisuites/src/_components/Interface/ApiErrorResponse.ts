export interface ApiErrorResponse {
  action: string;
  title: string;
  data: any;
  message: {
    isShow: boolean;
    toastType: string;
    description: string | null;
    errorCode: string;
    exception: string;
    severity: string;
    autoClose?: number;
  };
}