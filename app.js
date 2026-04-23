// Your code here setup Express server

  const express = require('express');
  const chalk = require('chalk');
  const debug = require('debug')('app');
  const morgan = require('morgan');
  const path = require('path');

  const app = express();
  const port = 3000;
 
  app.use(morgan('combined'));
  app.use(express.static(path.join(__dirname, "./public/")));
  app.get('/', (req, res) => {
    res.send('Hello Learn With BorntoDev!');
  });

  app.listen(port, () => {
  debug("Listening on port", chalk.blue(":" + port));
    //console.log("Listening on port " + chalk.green(port));
  });