import { IMetaData } from '@acutech_WEP_GLOBAL/EMR/EMR_MetadataWEB/IEMR_MetadataWEB';
import Dexie, { type EntityTable } from 'dexie';

const MetaDataDB = new Dexie('GET_META_DATA') as Dexie & {
  metaDataList: EntityTable<IMetaData, 'metadata_id'>;
};
MetaDataDB.version(1).stores({
  metaDataList: '++id'
});

export { MetaDataDB };

