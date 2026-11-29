//@ts-ignore
//@ts-nocheck

/*
 * @Author: Sandeep Kumar 
 * @Date: 2024-07-25 13:43:49 
 * @Last Modified by:   Sandeep Kumar 
 * @Last Modified time: 2024-07-25 13:43:49 
 */

import { IErrorSeverity } from "@acutech_WEP_GLOBAL/SYM/sym_program_errorsWEB/Isym_program_errorsWEB";


export class CustomPageLoadError extends Error implements ICustomPageLoadError {
    constructor(error_severity: keyof IErrorSeverity, message_code: string, functionName: string, section_name: string, segment_name: string | null = null, system_error_message: string, custom_error_message: string, ...params) {
        // Pass remaining arguments (including vendor specific ones) to parent constructor
        super(...params);

        // Maintains proper stack trace for where our error was thrown (only available on V8)
        if (Error.captureStackTrace) {
            Error.captureStackTrace(this, CustomPageLoadError);
        }

        this.name = "PageLoadError";
        // Custom debugging information
        this.message_code = message_code;
        this.functionName = functionName;
        this.section_name = section_name;
        this.segment_name = segment_name;
        this.system_error_message = system_error_message;
        this.custom_error_message = custom_error_message;
        this.error_severity = error_severity;
        this.date = new Date();
    }
    functionName: string;
    date: Date;
    section_name: string | null;
    segment_name: string | null;
    system_error_message: string;
    custom_error_message: string | null;
    message_code: string;
    error_severity: keyof IErrorSeverity

}

interface ICustomPageLoadError {
    functionName: string;
    date: Date;
    section_name: string | null;
    segment_name: string | null;
    system_error_message: string; custom_error_message: string | null;
    message_code: string;
    error_severity: keyof IErrorSeverity
}