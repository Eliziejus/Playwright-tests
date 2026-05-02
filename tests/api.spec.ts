import { test, expect } from '@playwright/test';

/**
 * API Testing examples using Playwright's built-in request context
 * Testing against a public API to demonstrate API testing skills
 */
test.describe('API Testing - JSONPlaceholder', () => {
  const BASE_API = 'https://jsonplaceholder.typicode.com';

  test('GET /todos - should return list of todos', async ({ request }) => {
    const response = await request.get(`${BASE_API}/todos`);

    expect(response.status()).toBe(200);

    const todos = await response.json();
    expect(Array.isArray(todos)).toBeTruthy();
    expect(todos.length).toBeGreaterThan(0);

    // Validate schema of first item
    const firstTodo = todos[0];
    expect(firstTodo).toHaveProperty('id');
    expect(firstTodo).toHaveProperty('title');
    expect(firstTodo).toHaveProperty('completed');
  });

  test('GET /todos/:id - should return single todo', async ({ request }) => {
    const response = await request.get(`${BASE_API}/todos/1`);

    expect(response.status()).toBe(200);

    const todo = await response.json();
    expect(todo.id).toBe(1);
    expect(typeof todo.title).toBe('string');
    expect(typeof todo.completed).toBe('boolean');
  });

  test('POST /todos - should create new todo', async ({ request }) => {
    const newTodo = {
      title: 'Learn Playwright automation',
      completed: false,
      userId: 1,
    };

    const response = await request.post(`${BASE_API}/todos`, {
      data: newTodo,
    });

    expect(response.status()).toBe(201);

    const created = await response.json();
    expect(created.title).toBe(newTodo.title);
    expect(created.completed).toBe(newTodo.completed);
    expect(created).toHaveProperty('id');
  });

  test('PUT /todos/:id - should update a todo', async ({ request }) => {
    const updatedTodo = {
      id: 1,
      title: 'Updated todo title',
      completed: true,
      userId: 1,
    };

    const response = await request.put(`${BASE_API}/todos/1`, {
      data: updatedTodo,
    });

    expect(response.status()).toBe(200);

    const result = await response.json();
    expect(result.title).toBe(updatedTodo.title);
    expect(result.completed).toBe(true);
  });

  test('DELETE /todos/:id - should delete a todo', async ({ request }) => {
    const response = await request.delete(`${BASE_API}/todos/1`);

    expect(response.status()).toBe(200);
  });

  test('GET /todos/9999 - should handle not found gracefully', async ({ request }) => {
    const response = await request.get(`${BASE_API}/todos/9999`);

    // JSONPlaceholder returns 404 for non-existent items
    expect(response.status()).toBe(404);
  });

  test('response time should be acceptable', async ({ request }) => {
    const startTime = Date.now();
    const response = await request.get(`${BASE_API}/todos/1`);
    const duration = Date.now() - startTime;

    expect(response.status()).toBe(200);
    expect(duration).toBeLessThan(3000); // max 3 seconds
  });
});
