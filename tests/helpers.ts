import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';
import request from 'supertest';
import {createApp,route} from '../src/backend/app';
import {TaskModel} from '../src/backend/model';
export {organizationA,organizationB} from '../src/backend/access';
let server:MongoMemoryServer;
export async function startDatabase(){server=await MongoMemoryServer.create({binary:{version:'7.0.24'},instance: {
  args: process.platform === 'win32' ? [] : ['--nounixsocket']
}});await mongoose.connect(server.getUri(),{dbName:'junior_exam'});}
export async function stopDatabase(){await mongoose.disconnect();await server?.stop();}
export async function resetDatabase(){await TaskModel.collection.deleteMany({});}
export function getAs(token='exam-a',query=''){return request(createApp()).get(route+query).set('Authorization','Bearer '+token);}
export async function seed(records: Parameters<typeof TaskModel.collection.insertMany>[0]) {await TaskModel.collection.insertMany(records);}
