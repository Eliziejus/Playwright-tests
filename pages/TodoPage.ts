import { Page, Locator } from '@playwright/test';

/**
 * Page Object Model for the Playwright Demo Todo App
 * URL: https://demo.playwright.dev/todomvc
 */
export class TodoPage {
  readonly page: Page;
  readonly inputField: Locator;
  readonly todoItems: Locator;
  readonly toggleAll: Locator;
  readonly clearCompleted: Locator;
  readonly activeFilter: Locator;
  readonly completedFilter: Locator;
  readonly allFilter: Locator;
  readonly todoCount: Locator;

  constructor(page: Page) {
    this.page = page;
    this.inputField = page.getByPlaceholder('What needs to be done?');
    this.todoItems = page.getByTestId('todo-item');
    this.toggleAll = page.getByLabel('Mark all as complete');
    this.clearCompleted = page.getByRole('button', { name: 'Clear completed' });
    this.activeFilter = page.getByRole('link', { name: 'Active' });
    this.completedFilter = page.getByRole('link', { name: 'Completed' });
    this.allFilter = page.getByRole('link', { name: 'All' });
    this.todoCount = page.getByTestId('todo-count');
  }

  async goto() {
    await this.page.goto('/todomvc');
  }

  async addTodo(text: string) {
    await this.inputField.fill(text);
    await this.inputField.press('Enter');
  }

  async addMultipleTodos(texts: string[]) {
    for (const text of texts) {
      await this.addTodo(text);
    }
  }

  async completeTodo(index: number) {
    await this.todoItems.nth(index).getByRole('checkbox').check();
  }

  async deleteTodo(index: number) {
    const item = this.todoItems.nth(index);
    await item.hover();
    await item.getByRole('button', { name: 'Delete' }).click();
  }

  async editTodo(index: number, newText: string) {
    await this.todoItems.nth(index).dblclick();
    const editInput = this.page.getByRole('textbox', { name: 'Edit' });
    await editInput.fill(newText);
    await editInput.press('Enter');
  }

  async getTodoText(index: number): Promise<string> {
    return await this.todoItems.nth(index).getByRole('textbox', { name: 'Edit' }).inputValue()
      .catch(() => this.todoItems.nth(index).locator('label').innerText());
  }

  async getTodoCount(): Promise<number> {
    return await this.todoItems.count();
  }
}
