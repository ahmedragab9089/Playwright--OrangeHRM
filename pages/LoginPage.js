class LoginPage{
    constructor(page){
        this.page = page;
        this.usernameField = this.page.getByPlaceholder("username");
        this.passwordField = this.page.locator('input[name="password"]');
        this.loginButton = this.page.getByRole('button', {name: "Login"});
    }
    async enterUsername(username){
        await this.usernameField.fill(username)
    }
    async enterPassword(password){
        await this.passwordField.fill(password)
    }
    async clickLogin(){
        await this.loginButton.click();
    }
    
}

module.exports = { LoginPage };