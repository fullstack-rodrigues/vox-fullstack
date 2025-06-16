import {Request, Response} from 'express';


export function loginUser(req: Request, res: Response) {

  const {user, password} = req.body;

  const usersResponse = require('./users.json');

  const userFound = usersResponse.users.find(item => item.user === user);

  if (userFound && userFound.password === password) {
    res.status(200).json({user: userFound.user});
  }
  else {
    res.sendStatus(403);
  }

}
