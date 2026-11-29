import { IBillingItemWithUom } from '@acutech_modules/BMS/bms_billing/Ibms_billing';
import Dexie, { type EntityTable } from 'dexie';


const EpreBillingItemDB = new Dexie('EpreBillingItemDB') as Dexie & {
  allBillingItems: EntityTable<IBillingItemWithUom,'id'>;
};

EpreBillingItemDB.version(1).stores({
  allBillingItems: '++id, item_id, item_name'
});

export { EpreBillingItemDB };

