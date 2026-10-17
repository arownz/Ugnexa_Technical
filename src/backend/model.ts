import {Schema,model,type Types} from 'mongoose';
// Supplied database shape; complete the schema rules, defaults and timestamps.
export interface ItemRecord {organizationId: Types.ObjectId;title:string;completed:boolean;createdAt:Date;updatedAt:Date}
const schema=new Schema<ItemRecord>({});
export const TaskModel=model<ItemRecord>('Task',schema);
