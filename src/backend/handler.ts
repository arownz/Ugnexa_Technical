import type {ViewerHandler} from './access';
// TODO: implement the endpoint. Login, permission, and routing are supplied.
export const listItems: ViewerHandler = async (_req,res)=>{
 res.status(501).json({error:'Not implemented'});
};
