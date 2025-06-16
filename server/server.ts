
import * as express from 'express';
import {Application} from "express";
import { getCompanies } from './get-companies.route';
import { loginUser } from './login.route';


const bodyParser = require('body-parser');

const app: Application = express();

app.use(bodyParser.json());

const cors = require('cors');

app.use(cors({origin: true}));

app.route('/api/companies').get(getCompanies);
app.route('/api/login').post(loginUser);

const httpServer = app.listen(3000, () => {
  console.log("HTTP REST API Server running at http://localhost:" + httpServer.address()["port"]);
});
