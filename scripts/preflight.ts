import { startDatabase,stopDatabase,seed,getAs,organizationA } from '../tests/helpers';
import { TaskModel } from '../src/backend/model';
try {
 await startDatabase();
 await seed([{organizationId:organizationA,title:'Setup check',completed:false,createdAt:new Date(),updatedAt:new Date()}]);
 if(await TaskModel.collection.countDocuments()!==1) throw new Error('Database seed failed');
 if((await getAs('invalid')).status!==401) throw new Error('Login fixture failed');
 if((await getAs('exam-denied')).status!==403) throw new Error('Permission fixture failed');
 console.log('PASS: MongoDB start/seed/read, mock login and permission fixture. Candidate TODOs are not graded by preflight.');
} finally {await stopDatabase();}
