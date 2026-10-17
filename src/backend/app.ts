import express, {type ErrorRequestHandler} from 'express';
import { mockLogin, withReadPermission } from './access';
import { listItems } from './handler';
export const route = '/api/tasks';
export function createApp() {
 const app=express();app.set('query parser','simple');
 app.get(route,mockLogin,withReadPermission(listItems));
 const errors:ErrorRequestHandler=(_err,_req,res,_next)=>{res.status(500).json({error:'Unable to load items'});};
 app.use(errors);return app;
}
