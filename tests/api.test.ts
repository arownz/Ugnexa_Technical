import {beforeAll,afterAll,beforeEach,it,expect} from 'vitest';
import {startDatabase,stopDatabase,resetDatabase,seed,getAs,organizationA,organizationB} from './helpers';
beforeAll(startDatabase);afterAll(stopDatabase);beforeEach(resetDatabase);
// seed([{organizationId: organizationA,title:'Example',completed:false,createdAt:new Date(),updatedAt:new Date()}]);
// getAs('exam-a') performs an authenticated request. Inspect response.status and response.body.
// Replace it.todo with it; seed both organizations and assert only A records return.
it.todo('the API returns only the active organization records');
