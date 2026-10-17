import { startDatabase,stopDatabase,seed,organizationA,organizationB } from '../tests/helpers';
import { createApp,route } from '../src/backend/app';
await startDatabase();
await seed([{organizationId:organizationA,title:'Review report',completed:false,createdAt:new Date(),updatedAt:new Date()},{organizationId:organizationB,title:'Other organization',completed:true,createdAt:new Date(),updatedAt:new Date()}]);
const server=createApp().listen(3001,'127.0.0.1',()=>console.log('Exam API: http://127.0.0.1:3001'+route+' (mock token exam-a). Data is temporary.'));
async function stop(){server.close();await stopDatabase();process.exit(0);}
process.once('SIGINT',stop);process.once('SIGTERM',stop);
