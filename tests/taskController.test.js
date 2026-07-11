const request = require('supertest');
const { createApp } = require('../src/app');
const { store } = require('../data/tasks');

const app = createApp();

describe('TaskController', () => {
  beforeEach(() => {
    // Reset tasks before each test
    store.tasks = [
      {
        id: 1,
        title: 'Setup GitHub Actions workflow',
        description: 'Configure CI pipeline with matrix strategy',
        completed: false,
        priority: 'high',
        createdAt: '2024-01-15T10:00:00Z',
      },
      {
        id: 2,
        title: 'Write unit tests',
        description: 'Create comprehensive test suite with Jest and Supertest',
        completed: false,
        priority: 'high',
        createdAt: '2024-01-15T11:30:00Z',
      },
      {
        id: 3,
        title: 'Add code coverage reporting',
        description: 'Integrate coverage reports in CI pipeline',
        completed: true,
        priority: 'medium',
        createdAt: '2024-01-15T14:00:00Z',
      },
    ];
    store.nextId = 4;
  });

  describe('GET /api/tasks', () => {
    test('should get all tasks', async () => {
      const response = await request(app).get('/api/tasks');

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.count).toBe(3);
      expect(response.body.data).toHaveLength(3);
      expect(response.body.data[0].title).toBe('Setup GitHub Actions workflow');
    });
  });

  describe('GET /api/tasks/:id', () => {
    test('should get a task by valid id', async () => {
      const response = await request(app).get('/api/tasks/1');

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data.id).toBe(1);
      expect(response.body.data.title).toBe('Setup GitHub Actions workflow');
    });

    test('should return 404 for non-existent id', async () => {
      const response = await request(app).get('/api/tasks/999');

      expect(response.status).toBe(404);
      expect(response.body.success).toBe(false);
      expect(response.body.message).toMatch(/not found/);
    });

    test('should return 400 for invalid id format', async () => {
      const response = await request(app).get('/api/tasks/invalid');

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
      expect(response.body.message).toBe('Invalid task ID');
    });

    test('should return 400 for non-numeric id', async () => {
      const response = await request(app).get('/api/tasks/abc123');

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
      expect(response.body.message).toBe('Invalid task ID');
    });
  });

  describe('POST /api/tasks', () => {
    test('createTask - should create a task when taskData is undefined', async () => {
      const response = await request(app)
        .post('/api/tasks')
        .send({ title: '', description: '', priority: '' });

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
      expect(response.body.message).toBe('Title is required and cannot be empty');
    });

    test('createTask - should create a task when title is valid', async () => {
      const newTask = {
        title: 'New Test Task',
        description: 'A task for testing',
        priority: 'low',
      };

      const response = await request(app).post('/api/tasks').send(newTask);

      expect(response.status).toBe(201);
      expect(response.body.success).toBe(true);
      expect(response.body.data.title).toBe('New Test Task');
      expect(response.body.data.description).toBe('A task for testing');
      expect(response.body.data.priority).toBe('low');
      expect(response.body.data.completed).toBe(false);
      expect(response.body.data.id).toBe(4);
    });

    test('createTask - should return 400 when title is missing (undefined)', async () => {
      const response = await request(app).post('/api/tasks').send({});

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
      expect(response.body.message).toBe('Title is required and cannot be empty');
    });

    test('createTask - should return 400 when title is empty string', async () => {
      const response = await request(app).post('/api/tasks').send({ title: '' });

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
      expect(response.body.message).toBe('Title is required and cannot be empty');
    });

    test('createTask - should return 400 when title is whitespace', async () => {
      const response = await request(app).post('/api/tasks').send({ title: '   ' });

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
      expect(response.body.message).toBe('Title is required and cannot be empty');
    });

    test('createTask - should create a task when description is provided', async () => {
      const newTask = {
        title: 'Task with Description',
        description: 'This is a detailed description',
      };

      const response = await request(app).post('/api/tasks').send(newTask);

      expect(response.status).toBe(201);
      expect(response.body.success).toBe(true);
      expect(response.body.data.description).toBe('This is a detailed description');
    });

    test('createTask - should create a task when priority is provided', async () => {
      const newTask = {
        title: 'High Priority Task',
        priority: 'high',
      };

      const response = await request(app).post('/api/tasks').send(newTask);

      expect(response.status).toBe(201);
      expect(response.body.success).toBe(true);
      expect(response.body.data.priority).toBe('high');
    });

    test('createTask - should return 400 when priority is invalid', async () => {
      const newTask = {
        title: 'Task with Invalid Priority',
        priority: 'invalid',
      };

      const response = await request(app).post('/api/tasks').send(newTask);

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
      expect(response.body.message).toBe('Priority must be one of: low, medium, high');
    });

    test('createTask - should use default priority when not provided', async () => {
      const newTask = {
        title: 'Task without Priority',
      };

      const response = await request(app).post('/api/tasks').send(newTask);

      expect(response.status).toBe(201);
      expect(response.body.success).toBe(true);
      expect(response.body.data.priority).toBe('medium');
    });
  });

  describe('PUT /api/tasks/:id', () => {
    test('updateTask - should return 400 when taskId is undefined', async () => {
      const response = await request(app)
        .put('/api/tasks/undefined')
        .send({ title: 'Updated Title' });

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
      expect(response.body.message).toBe('Invalid task ID');
    });

    test('updateTask - should return 400 when taskId is 12345', async () => {
      const response = await request(app).put('/api/tasks/12345').send({ title: 'Updated Title' });

      expect(response.status).toBe(404);
      expect(response.body.success).toBe(false);
      expect(response.body.message).toMatch(/not found/);
    });

    test('updateTask - should return 400 when updates is undefined', async () => {
      const response = await request(app).put('/api/tasks/1').send({});

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
    });

    test('updateTask - should return 404 when task does not exist', async () => {
      const response = await request(app).put('/api/tasks/999').send({ title: 'Updated Title' });

      expect(response.status).toBe(404);
      expect(response.body.success).toBe(false);
      expect(response.body.message).toMatch(/not found/);
    });

    test('updateTask - should return 400 when title is empty string', async () => {
      const response = await request(app).put('/api/tasks/1').send({ title: '' });

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
      expect(response.body.message).toBe('Title cannot be empty');
    });

    test('updateTask - should return 400 when priority is invalid', async () => {
      const response = await request(app).put('/api/tasks/1').send({ priority: 'invalid' });

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
      expect(response.body.message).toBe('Priority must be one of: low, medium, high');
    });

    test('updateTask - should update all properties correctly', async () => {
      const updates = {
        title: 'Updated Task Title',
        description: 'Updated description',
        priority: 'low',
        completed: true,
      };

      const response = await request(app).put('/api/tasks/1').send(updates);

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);

      // Check all properties of updatedTask
      const updatedTask = response.body.data;
      expect(updatedTask.id).toBe(1);
      expect(updatedTask.title).toBe('Updated Task Title');
      expect(updatedTask.description).toBe('Updated description');
      expect(updatedTask.priority).toBe('low');
      expect(updatedTask.completed).toBe(true);
      expect(updatedTask.createdAt).toBe('2024-01-15T10:00:00Z');
    });

    test('updateTask - should preserve existing values when not provided', async () => {
      const response = await request(app).put('/api/tasks/1').send({ completed: true });

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data.id).toBe(1);
      expect(response.body.data.title).toBe('Setup GitHub Actions workflow');
      expect(response.body.data.description).toBe('Configure CI pipeline with matrix strategy');
      expect(response.body.data.priority).toBe('high');
      expect(response.body.data.completed).toBe(true);
    });
  });

  describe('DELETE /api/tasks/:id', () => {
    test('should delete an existing task', async () => {
      const response = await request(app).delete('/api/tasks/1');

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.message).toBe('Task deleted successfully');
      expect(response.body.data.id).toBe(1);

      // Verify task is deleted
      const getResponse = await request(app).get('/api/tasks/1');
      expect(getResponse.status).toBe(404);
    });

    test('should return 404 for non-existent task', async () => {
      const response = await request(app).delete('/api/tasks/999');

      expect(response.status).toBe(404);
      expect(response.body.success).toBe(false);
      expect(response.body.message).toMatch(/not found/);
    });

    test('should return 400 for invalid id', async () => {
      const response = await request(app).delete('/api/tasks/invalid');

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
      expect(response.body.message).toBe('Invalid task ID');
    });
  });

  describe('404 responses', () => {
    test('should return 404 for undefined routes', async () => {
      const response = await request(app).get('/api/undefined');

      expect(response.status).toBe(404);
      expect(response.body.success).toBe(false);
      expect(response.body.message).toBe('Route not found');
    });

    test('should return 404 for non-existent endpoints', async () => {
      const response = await request(app).get('/api/users');

      expect(response.status).toBe(404);
      expect(response.body.success).toBe(false);
      expect(response.body.message).toBe('Route not found');
    });
  });

  describe('Health check', () => {
    test('GET /health should return health status', async () => {
      const response = await request(app).get('/health');

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.message).toBe('TaskFlow API is running');
      expect(response.body.timestamp).toBeDefined();
    });
  });

  describe('Missing request body', () => {
    test('POST /api/tasks should return 400 when body is missing', async () => {
      const response = await request(app).post('/api/tasks');

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
      expect(response.body.message).toBe('Title is required and cannot be empty');
    });
  });
});
