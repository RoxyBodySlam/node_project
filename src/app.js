import express, { request, response } from "express";

const app = express()

app.get('/test-express',(request,response) => {
//response.send('Hello Future skill learner');
response.json({
    name: 'Jeab',
    position:'Fullstack Develloper',
    company:'No'
});
});

app.listen(3000,() =>{
    console.log ('http://localhost:3000');
});