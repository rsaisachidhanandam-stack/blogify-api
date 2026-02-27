const express = require('express');
const cors = require('cors');
const mainRouter = require('./routes'); // uses src/routes/index.js

const app = express();
const PORT = process.env.PORT || 3000;

// middleware
app.use(cors());
app.use(express.json());

// versioned api
app.use('/api/v1', mainRouter);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
