export interface IInsertExceptionLog {
    message_code: string;
    custom_error_message: string;
    section_name: string | null;
    segment_name: string | null;
    system_error_message: string;
    functionName: string;
    web_page_url: string;
    location_id: number;
    org_id: number;
    error_severity?: IErrorSeverity
}


export interface IErrorSeverity {
    SERVER_ERROR:
    {
        title: string;

        description: string
    }
    ,
    LOADING_ERROR: {
        title: string;

        description: string
    }
    UNKNOWN_ERROR: {
        title: string;

        description: string
    }

}
export const ErrorSeverity: IErrorSeverity = {
    SERVER_ERROR: {
        title: "Error",
        description: "Server error occurred. Please try again later or Contact AcuTech Solutions for assistance."
    },
    LOADING_ERROR: {
        title: "Loading Error",
        description: "An error occurred while loading data. Please try again later or Contact AcuTech Solutions for assistance."
    },
    UNKNOWN_ERROR: {
        title: "Unknown Error",
        description: "An error occurred."
    }
}