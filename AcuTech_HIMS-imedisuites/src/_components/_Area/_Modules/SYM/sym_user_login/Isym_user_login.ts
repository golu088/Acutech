export interface ISystemInformation {
  Operating_System: OperatingSystem
  MachineName: string
  ProcessorCount: number
  UserDomainName: string
  UserName: string
}

export interface OperatingSystem {
  Platform: number
  ServicePack: string
  Version: string
  VersionString: string
}


export interface IActiveSession {
  user_login_id: number;
  user_id: number;
  session_id: string;
  in_server_time: string;
  out_server_time: Date;
  browser_name: string;
  os_name: string;
  device_type: string;
  ip_address: string;
}

