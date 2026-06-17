import { Page } from "@playwright/test";


 export class taskspage {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async go() {        

    //Abrir a aplicação
    await this.page.goto('http://localhost:8080/');
    }

    async create(task: { name: string; is_done: boolean }) {
         //criei uma variavel                 localizador
         const imputTaskName = this.page.locator('input[placeholder="Add a new Task"]');
         // ação de digitar no campo
         await imputTaskName.fill(task.name);
         // ação de clicar no botão + localizado pelo xpath
         await this.page.click('xpath=//button[contains(text(),"Create ")]')
        
    }

}