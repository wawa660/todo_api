const mongoose = require('mongoose');

mongoose.connect('mongodb+srv://mohammedwajith1:wajithjmn123@cluster0.glvzncu.mongodb.net/todo-app')

const todoSchema = new mongoose.Schema({
    title: String,
    description: String,
    completed: Boolean
})

const Todo = mongoose.model('Todo', todoSchema);

module.exports = {
    Todo
}