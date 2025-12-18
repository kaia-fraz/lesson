/*  SIMPLE VERSION  

import express from 'express';


const app = express();
const port = process.env.PORT || 4000

app.get('/', (reg, res) => {
    res.send('Hello twinnammon!')
});
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`)
});*/

/* CALLING TXT FILE with async and promise

import express from 'express';
import fs from 'fs/promises'

const app = express();
const port = process.env.PORT || 4000

app.get('/', (req, res) => {
    res.send('hallo')
})

app.get('/time', (req, res) => {
    res.send(new Date().toString())
});

app.get('/file', async (req, res) => {
    try {
        const data = await fs.readFile('text.txt', 'utf8');
        res.type("text/plain") 
        res.send(data);
    }catch(err) {
        console.error(err)
        res.status(500).send("Could not read file");
    }
})

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`)
});
*/

/*OTHER WAY TO READ A FILE



*/


import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname  = path.dirname(__filename);

const port = process.env.PORT || 3000;
const app = express();

app.use(express.static('public'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.get('/', (req, res) => {
    res.send('Hello, Daniel! <br> Thank you Garrett');
});
// time
app.get('/currenttime/:from-:to', (req, res) => {
    let from = req.params.from;
    let to = req.params.to;
    let msg = `class begins ${from}, to ${to}`
    console.log(req.params);
    res.send(`${msg}`)
});
// text
app.get('/text', (req, res) => {
    res.sendFile(path.join(__dirname, 'text.txt'));
});

//unknown
app.get('/a{b}cd', (req, res) => {
    const userId= req.params.id;
    res.send('/.*fly$/')
})
//pie count
app.get('/{apple}pie/:count', (req, res) => {
    const count = req.params.count;
    res.send(`pies requested: ${count}`)
})
// unknown
app.get(/.*fly$/, function (req, res) {
    res.send('/.*fly$/')
})
//user
app.post('/user',(req, res) => {
    const name = req.body.username;
    const fName = req.body.firstname;
    const lName = req.body.lastname;
    const pass = req.body.password;
    res.send(`Username: ${name}, First Name: ${fName}, Last Name: ${lName}, Password: ${pass}`);
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
