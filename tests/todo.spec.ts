import { test, expect } from '@playwright/test';
import { TodoPage } from '../pages/TodoPage';

test.describe('Todo App', () => {
  let todoPage: TodoPage;

  test.beforeEach(async ({ page }) => {
    todoPage = new TodoPage(page);
    await todoPage.goto();
  });

  test.describe('Adding todos', () => {
    test('should add a new todo item', async () => {
      await todoPage.addTodo('Buy groceries');

      await expect(todoPage.todoItems).toHaveCount(1);
      await expect(todoPage.todoItems.first()).toContainText('Buy groceries');
    });

    test('should add multiple todo items', async () => {
      const tasks = ['Buy groceries', 'Walk the dog', 'Read a book'];
      await todoPage.addMultipleTodos(tasks);

      await expect(todoPage.todoItems).toHaveCount(3);
    });

    test('should clear input field after adding a todo', async ({ page }) => {
      await todoPage.addTodo('Buy groceries');

      await expect(page.getByPlaceholder('What needs to be done?')).toBeEmpty();
    });

    test('should not add empty todo', async () => {
      await todoPage.inputField.press('Enter');

      await expect(todoPage.todoItems).toHaveCount(0);
    });
  });

  test.describe('Completing todos', () => {
    test('should mark a todo as completed', async () => {
      await todoPage.addTodo('Buy groceries');
      await todoPage.completeTodo(0);

      await expect(todoPage.todoItems.first()).toHaveClass(/completed/);
    });

    test('should show correct count after completing', async () => {
      await todoPage.addMultipleTodos(['Task 1', 'Task 2', 'Task 3']);
      await todoPage.completeTodo(0);

      await expect(todoPage.todoCount).toContainText('2');
    });

    test('should mark all todos as complete', async () => {
      await todoPage.addMultipleTodos(['Task 1', 'Task 2', 'Task 3']);
      await todoPage.toggleAll.check();

      const items = todoPage.todoItems;
      const count = await items.count();
      for (let i = 0; i < count; i++) {
        await expect(items.nth(i)).toHaveClass(/completed/);
      }
    });
  });

  test.describe('Filtering todos', () => {
    test.beforeEach(async () => {
      await todoPage.addMultipleTodos(['Active task', 'Completed task']);
      await todoPage.completeTodo(1);
    });

    test('should filter active todos', async () => {
      await todoPage.activeFilter.click();

      await expect(todoPage.todoItems).toHaveCount(1);
      await expect(todoPage.todoItems.first()).toContainText('Active task');
    });

    test('should filter completed todos', async () => {
      await todoPage.completedFilter.click();

      await expect(todoPage.todoItems).toHaveCount(1);
      await expect(todoPage.todoItems.first()).toContainText('Completed task');
    });

    test('should show all todos', async () => {
      await todoPage.activeFilter.click();
      await todoPage.allFilter.click();

      await expect(todoPage.todoItems).toHaveCount(2);
    });
  });

  test.describe('Editing todos', () => {
    test('should edit an existing todo', async () => {
      await todoPage.addTodo('Orignal task');
      await todoPage.editTodo(0, 'Updated task');

      await expect(todoPage.todoItems.first()).toContainText('Updated task');
    });
  });

  test.describe('Deleting todos', () => {
    test('should delete a todo item', async () => {
      await todoPage.addMultipleTodos(['Keep this', 'Delete this']);
      await todoPage.deleteTodo(1);

      await expect(todoPage.todoItems).toHaveCount(1);
      await expect(todoPage.todoItems.first()).toContainText('Keep this');
    });

    test('should clear all completed todos', async () => {
      await todoPage.addMultipleTodos(['Active', 'Completed']);
      await todoPage.completeTodo(1);
      await todoPage.clearCompleted.click();

      await expect(todoPage.todoItems).toHaveCount(1);
    });
  });
});
