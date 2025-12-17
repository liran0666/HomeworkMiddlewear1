//meital and liran 50/2


const express = require('express');

const app = express();
const port = 3000;

app.use(express.json());

app.get('/users', (req, res) => {
  res.send('<h1>HomeWork1</h1> <p>The Requested Html Code</p>');
});
app.use('/users/hello1', (req, res) => {
  res.status(404).send('<h1>hello1</h1>');
});
app.use('/users/hello2', (req, res) => {
  res.send('<h1>hello2</h1>');
});
app.use('/', (req, res) => {
  res.send('<h1>404 not found</h1>');
});

app.listen(port, () => {
  console.log(`The application is running on port ${port}`);
});
