const express = require('express');
const cors = require('cors');
const {createTodo, updateTodo, deleteTodo} = require('./types')
const { Todo } = require('./db')
const app = express();
const PORT = 3000;

app.use(express.json());

//hello world
app.get('/', (req, res) => {
    res.json({message: "hello world"})
    console.log('hello world to you as well!')
})

//Read
app.get('/todos', async (req, res) => {
    const todos = await Todo.find({});
    res.status(200).json({
        todos
    });
   })

//Create
app.post('/todo', async (req, res) => {
    const createPayload = req.body;
    const parsedPayload = createTodo.safeParse(createPayload);
    if (!parsedPayload.success) {
        res.status(411).json({
            message: 'bro you send wrong inputs'
        })
        return;
    }
    await Todo.create({
        title: createPayload.title,
        description: createPayload.description,
        //set completed: false as default in schema; saves creating this obj
        completed: false
    });
    res.json({
        message: 'todo created, u happy now?'
    })
})

//Update
app.put('/completed', async (req, res) => {
    const updatePayload = req.body;
    const parsedPayload = updateTodo.safeParse(updatePayload);
    if (!parsedPayload.success) {
        res.status(411).json({
            message: 'bro you send wrong inputs'
        })
        return;
    }
    await Todo.updateOne({_id: updatePayload.id}, {completed: true})
    res.status(200).json({
        message: 'todo marked as completed!'
    })
})


//Delete
app.delete('/delete', async (req, res) => {
    const deletePayload= req.body;
    const parsedPayload = deleteTodo.safeParse(deletePayload);
    if (!parsedPayload.success) {
        res.status(411).json({
            message: 'bro you send wrong inputs'
        })
        return;
    }
    await Todo.deleteOne({_id: deletePayload.id})
    res.status(200).json({
        message: 'todo deleted!'
    })
})


app.listen(PORT, () => {
    console.log(`listening on port ${PORT}`)
})
