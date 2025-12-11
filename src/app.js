import express, { request, response } from "express";
import bodyParser from "body-parser";
// * TODO
// * create TODO
// * update todo by Id
// * delete todo by Id
// * get todo by Id

// * id 
// * status = completed , in-ProgressEvent, canceled
// * name


const app = express()
app.use(bodyParser.json());
app.use(
    bodyParser.urlencoded({
        extended: true,
    }));
const todoList =[]


app.post('/todos',(request,response) => {
    // console.log('body data',request.body);
    todoList.push(request.body);
    response.send('Post todo');

});

app.put('/todos/:id',(request,response)=>{

const totoIndex = todoList.findIndex(
        (todo)=> todo.id === request.params.id
    );

    if (totoIndex === -1) {
        response.status(404).send('Todo not found');
        return;
    }
     todoList[totoIndex]= request.body
     response.send(todoList[totoIndex]);
})

app.patch('/todos/:id',(request,response)=>{
    const totoIndex = todoList.findIndex(
        (todo)=> todo.id === request.params.id
    );

    if (totoIndex === -1) {
        response.status(404).send('Todo not found');
        return;
    }
     todoList[totoIndex]= {...todoList[totoIndex],...request.body}
     response.send(todoList[totoIndex]);
})

app.get('/todos',(request,response) =>{
    response.send(todoList);
})

app.delete('/todos/:id',(request,response) =>{
    const totoIndex = todoList.findIndex((todo) => todo.id === request.params.id)
    if (totoIndex == -1){
        response.status(404).send("Todo not found")
        return;
    }
    todoList.splice(totoIndex,1);

      response.send(request.params.id);
})

//--- about port

app.listen(3000,() =>{
    console.log ('http://localhost:3000');
});