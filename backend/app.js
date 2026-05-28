const express = require('express');
const app = express();
const cors = require('cors');
require("./connection");

const memberRouter = require('./routes/member');
app.use(cors());
app.use(express.json());

app.use('/member', memberRouter);

app.listen(3000, () => {
  console.log(
    'Server running on port 3000'
  );
});