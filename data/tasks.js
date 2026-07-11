const initialTasks = [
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

// Exported as part of module so tests can reset state between runs
const store = {
  tasks: [...initialTasks],
  nextId: 4,
};

function getAllTasks() {
  return [...store.tasks];
}

function getTaskById(id) {
  const task = store.tasks.find((t) => t.id === id);
  return task || null;
}

function createTask(taskData) {
  const newTask = {
    id: store.nextId++,
    title: taskData.title.trim(),
    description: taskData.description ? taskData.description.trim() : '',
    completed: false,
    priority: taskData.priority || 'medium',
    createdAt: new Date().toISOString(),
  };
  store.tasks.push(newTask);
  return newTask;
}

function updateTask(id, updates) {
  const taskIndex = store.tasks.findIndex((t) => t.id === id);
  if (taskIndex === -1) {
    return null;
  }

  const updatedTask = {
    ...store.tasks[taskIndex],
    title: updates.title ? updates.title.trim() : store.tasks[taskIndex].title,
    description: updates.description
      ? updates.description.trim()
      : store.tasks[taskIndex].description,
    priority: updates.priority || store.tasks[taskIndex].priority,
    completed:
      updates.completed !== undefined ? updates.completed : store.tasks[taskIndex].completed,
  };

  store.tasks[taskIndex] = updatedTask;
  return updatedTask;
}

function deleteTask(id) {
  const taskIndex = store.tasks.findIndex((t) => t.id === id);
  if (taskIndex === -1) {
    return false;
  }
  store.tasks.splice(taskIndex, 1);
  return true;
}

module.exports = {
  store,
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
};
