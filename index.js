const express = require('express');
const bodyParser = require('body-parser');
const genRoutes = require('./routes/gen');
const authRoutes = require('./routes/auth');
const hookRoutes = require('./routes/webhooks');

const app = express();
app.use(bodyParser.json());

app.get('/', (req, res) => res.send('DzMarketing AI Backend - OK'));

app.use('/api/gen', genRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/webhooks', hookRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, ()=> console.log('Server running on port', PORT));
