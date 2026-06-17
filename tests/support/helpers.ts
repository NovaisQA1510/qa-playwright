import { expect, APIRequestContext } from '@playwright/test';


// Custom Command to delete task by name via API
 export async function deleteByHelper(request: APIRequestContext, taskName: string) {
    //Deletar a tarefa caso ela já exista via API
    await request.delete('http://localhost:3333/helper/tasks/' + taskName)
}
// Custom Command to post task by name via API
export async function postTask(request: APIRequestContext, Task: { name: string, is_done: boolean }) {
    const newTask = await request.post('http://localhost:3333/tasks', { data: Task })
    expect(newTask.ok()).toBeTruthy()
}