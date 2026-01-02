require('dotenv').config();
const express = require('express');
require('./config/db');

const app = express();

app.use('/api', require('./routes/user.routes'));

app.listen(process.env.PORT, () =>
  console.log('Server running on port ' + process.env.PORT)
);
