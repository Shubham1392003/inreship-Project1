const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../src/app');
const Task = require('../src/models/Task');

describe('Task API', () => {
    beforeAll(async () => {
        // Connect to test database
        await mongoose.connect('mongodb://127.0.0.1:27017/todo-test-db');
    });

    afterAll(async () => {
        await mongoose.connection.dropDatabase();
        await mongoose.connection.close();
    });

    beforeEach(async () => {
        await Task.deleteMany();
    });

    it('should create a new task', async () => {
        const res = await request(app)
            .post('/api/tasks')
            .send({
                title: 'Test task',
                description: 'Test description',
                category: 'Work'
            });

        expect(res.statusCode).toEqual(201);
        expect(res.body.success).toBe(true);
        expect(res.body.data.title).toBe('Test task');
    });

    it('should not create a task with empty title', async () => {
        const res = await request(app)
            .post('/api/tasks')
            .send({
                title: '',
                description: 'Empty title task'
            });

        expect(res.statusCode).toEqual(400);
        expect(res.body.success).toBe(false);
    });

    it('should list all tasks', async () => {
        await Task.create({ title: 'Task 1' });
        await Task.create({ title: 'Task 2' });

        const res = await request(app).get('/api/tasks');

        expect(res.statusCode).toEqual(200);
        expect(res.body.data.length).toBe(2);
    });

    it('should mark task as completed', async () => {
        const task = await Task.create({ title: 'Pending task' });

        const res = await request(app).patch(`/api/tasks/${task._id}/complete`);

        expect(res.statusCode).toEqual(200);
        expect(res.body.data.completed).toBe(true);
    });

    it('should not mark an already completed task as complete', async () => {
        const task = await Task.create({ title: 'Done task', completed: true });

        const res = await request(app).patch(`/api/tasks/${task._id}/complete`);

        expect(res.statusCode).toEqual(400);
        expect(res.body.error).toBe('Task is already marked as completed');
    });

    it('should delete a task', async () => {
        const task = await Task.create({ title: 'Delete me' });

        const res = await request(app).delete(`/api/tasks/${task._id}`);

        expect(res.statusCode).toEqual(200);

        const taskExists = await Task.findById(task._id);
        expect(taskExists).toBeNull();
    });
});
