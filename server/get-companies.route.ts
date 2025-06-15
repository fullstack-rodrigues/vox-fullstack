import {Request, Response} from 'express';

export function getCompanies(req: Request, res: Response) {
  setTimeout(() => {
    const data = require('./db.json')
    res.status(200).json(data);

  }, 1500);


}



