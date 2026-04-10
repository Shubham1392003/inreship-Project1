const Task = require('../models/Task');
const Joi = require('joi');

const taskSchema = Joi.object({
    title: Joi.string().required().messages({
        'string.empty': 'Task title cannot be empty',
        'any.required': 'Task title is required'
    }),
    description: Joi.string().allow(''),
    category: Joi.string().allow(''),
    dueDate: Joi.date().iso()
});

exports.createTask = async (req, res, next) => {
    try {
        const { error, value } = taskSchema.validate(req.body);
        if (error) {
            return res.status(400).json({ success: false, error: error.details[0].message });
        }

        const task = await Task.create(value);
        res.status(201).json({ success: true, data: task });
    } catch (error) {
        next(error);
    }
};

exports.getTasks = async (req, res, next) => {
    try {
        const tasks = await Task.find().sort({ createdAt: -1 });
        res.status(200).json({ success: true, count: tasks.length, data: tasks });
    } catch (error) {
        next(error);
    }
};

exports.updateTask = async (req, res, next) => {
    try {
        const { title, description, category, dueDate } = req.body;
        
        let updateData = {};
        if (title !== undefined) {
             if (title.trim() === '') {
                 return res.status(400).json({ success: false, error: 'Task title cannot be empty' });
             }
             updateData.title = title;
        }
        if (description !== undefined) updateData.description = description;
        if (category !== undefined) updateData.category = category;
        if (dueDate !== undefined) updateData.dueDate = dueDate;

        const task = await Task.findByIdAndUpdate(req.params.id, updateData, {
            new: true,
            runValidators: true
        });

        if (!task) {
            return res.status(404).json({ success: false, error: 'Task not found' });
        }

        res.status(200).json({ success: true, data: task });
    } catch (error) {
        next(error);
    }
};

exports.markComplete = async (req, res, next) => {
    try {
        const task = await Task.findById(req.params.id);
        
        if (!task) {
            return res.status(404).json({ success: false, error: 'Task not found' });
        }

        if (task.completed) {
            return res.status(400).json({ success: false, error: 'Task is already marked as completed' });
        }

        task.completed = true;
        await task.save();

        res.status(200).json({ success: true, data: task });
    } catch (error) {
        next(error);
    }
};

exports.deleteTask = async (req, res, next) => {
    try {
        const task = await Task.findByIdAndDelete(req.params.id);

        if (!task) {
            return res.status(404).json({ success: false, error: 'Task not found' });
        }

        res.status(200).json({ success: true, data: {} });
    } catch (error) {
        next(error);
    }
};
