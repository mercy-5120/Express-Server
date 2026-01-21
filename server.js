const express = require('express');
const app = express();
const port = 3000;

//get post delete put patch

//routes or pages or endpoints
app.get('/', (req, res) => {
    res.render('home.ejs');
});

app.get('/about', (req, res) => {
    res.send('about route/page!')
})

app.get('/users', (req, res) => {
    res.send('users route/page!')
})

app.get('/contact', (req, res) => {
    res.send('contact route/page!')
})

//starting the server
app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);//makes it a server. listens to http requests
})
