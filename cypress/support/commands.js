Cypress.Commands.add("login", (username, password) => {
    if (!username || !password) {
        throw new Error("❌ ERROR: username o password es undefined en login()");
    }
    cy.visit("/"),
    cy.get('[data-test="username"]').type(username),
    cy.get('[data-test="password"]').type(password),
    cy.get('[data-test="login-button"]').click()
})