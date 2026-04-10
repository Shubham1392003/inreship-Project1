const express = require('express');
const {
    createTask,
    getTasks,
    updateTask,
    markComplete,
    deleteTask
} = require('../controllers/taskController');

const router = express.Router();

router.route('/')
    .post(createTask)
    .get(getTasks);

router.route('/:id')
    .put(updateTask)
    .delete(deleteTask);

router.patch('/:id/complete', markComplete);

module.exports = router;
