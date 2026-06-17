import { test, expect, } from '@playwright/test';

import { deleteByHelper, postTask } from './support/helpers';

import { taskspage } from './support/pages/tasks/index';



test('cadastra uma nova tarefa', async ({ page, request }) => {

    const task = {
        name: 'Estudar JavaScript',
        is_done: false

    }

    //Deletar a tarefa caso ela já exista via API
    await deleteByHelper(request, task.name)

    
    const tasksPage = new taskspage(page);

    tasksPage.go()
    tasksPage.create(task)

    //verificação se a tarefa foi criada    
    const target = page.locator(`css=.task-item p >> text=${task.name}`)
    await expect(target).toBeVisible()

})

test.only('não deve permitir tarefa duplicada', async ({ page, request }) => {

    // Variável com o nome da tarefa via API - body
    const task = {
        name: 'Estudar Playwright',
        is_done: false
    }

    //Deletar a tarefa caso ela já exista via API
    await deleteByHelper(request, task.name)
    //Criar a tarefa via API e Validar o status code
    await postTask(request, task)


    await page.goto('http://localhost:8080/');


    const imputTaskName = page.locator('input[placeholder="Add a new Task"]');
    await imputTaskName.fill(task.name);
    await page.click('xpath=//button[contains(text(),"Create ")]')


    const errorMessage = page.locator('#swal2-html-container')
    await expect(errorMessage).toHaveText('Task already exists!')


})