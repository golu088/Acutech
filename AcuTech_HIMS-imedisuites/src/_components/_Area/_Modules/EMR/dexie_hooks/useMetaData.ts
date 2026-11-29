import { IMetaData } from "@acutech_WEP_GLOBAL/EMR/EMR_MetadataWEB/IEMR_MetadataWEB";
import { MetaDataDB } from "../dexie_db/MetaDataDB";
import { useLiveQuery } from 'dexie-react-hooks';

interface IItemsInsert {
  action?: string
  res?: string | number | JSON | undefined;
}

export const useMetaData = () => {

  let result: IItemsInsert = {};

  const addMetaData = async (data?: IMetaData[]) => {
    try {
      const res = await MetaDataDB.metaDataList.bulkAdd(data ?? []);
      result = { action: 'success', res: res }
    } catch (e) {
      result = { action: 'error', res: undefined }
    }
    return result;
  };

  const getMetaDataList: IMetaData[] = useLiveQuery(() =>
    MetaDataDB.metaDataList.toArray()
  ) as IMetaData[]

  const clearMetaData = async () => {
    await MetaDataDB?.metaDataList.clear();
  }

  const countMetaData = async (): Promise<number> => {
    return await MetaDataDB?.metaDataList.count();
  }

  return {
    addMetaData: addMetaData,
    getMetaDataList: getMetaDataList,
    clearMetaData: clearMetaData,
    countMetaData: countMetaData
  };

}