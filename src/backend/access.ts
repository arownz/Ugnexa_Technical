import type { Request, Response, NextFunction } from 'express';
import { Types } from 'mongoose';
export type Viewer = { organizationId: Types.ObjectId; canRead: boolean };
declare global { namespace Express { interface Request { viewer?: Viewer } } }
export type ViewerRequest = Request & { viewer: Viewer };
export type ViewerHandler = (req: ViewerRequest, res: Response) => void | Promise<void>;
export const organizationA = new Types.ObjectId('aaaaaaaaaaaaaaaaaaaaaaaa');
export const organizationB = new Types.ObjectId('bbbbbbbbbbbbbbbbbbbbbbbb');
// Fixed mock sessions for an isolated exam ONLY. Never use this as production authentication.
const sessions = new Map<string, Viewer>([
 ['Bearer exam-a',{organizationId:organizationA,canRead:true}],
 ['Bearer exam-b',{organizationId:organizationB,canRead:true}],
 ['Bearer exam-denied',{organizationId:organizationA,canRead:false}]
]);
export function mockLogin(req:Request,res:Response,next:NextFunction) {
 const viewer=sessions.get(req.get('authorization') ?? '');
 if(!viewer){res.set('WWW-Authenticate','Bearer').status(401).json({error:'Login required'});return;}
 req.viewer=viewer;next();
}
export function withReadPermission(handler:ViewerHandler) {
 return async (req:Request,res:Response) => {
  if(!req.viewer){res.status(401).json({error:'Login required'});return;}
  if(!req.viewer.canRead){res.status(403).json({error:'Permission required'});return;}
  await handler(req as ViewerRequest,res);
 };
}
