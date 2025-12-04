describe('Pruebas de SauceDemo en Cypress', () => {
  beforeEach(() => {
    cy.fixture("users").then((users) => {
      cy.wrap(users).as("users")
    })
  })

  it("Caso 1: Inicio de Sesión Exitoso", function () {
    cy.login(this.users.validUser.username, this.users.validUser.password),
    cy.url().should("include", "/inventory.html")
  })

  it("Caso 2: Intento de Inicio de Sesión con Credenciales Incorrectas", function () {
    cy.login(this.users.invalidUser.username, this.users.invalidUser.password),
    cy.get('[data-test="error"]').should("be.visible").and("contain", "Epic sadface")
  })

  it("Caso 3: Agregar un Producto al Carrito", function () {
    cy.login(this.users.validUser.username, this.users.validUser.password),
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"').click()
    cy.get(".shopping-cart-badge").should("contain", "1")
  })

  it("Caso 4: Eliminar un Producto del Carrito", function () {
    cy.login(this.users.validUser.username, this.users.validUser.password)
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
    cy.get('.shopping-cart-badge').should("contain", "1")
    cy.get('[data-test="remove-sauce-labs-backpack"]').click()
    cy.get('.shopping-cart-badge').should('not.exist')
  })

  it("Caso 5: Finalizar una compra", function () {
    cy.login(this.users.validUser.username, this.users.validUser.password)
    cy.get('[data-test="add-to-cart-labs-sauce"]').click()
    cy.get(".shopping_cart_link").click()
    cy.get('[data-test="checkout"]').click()
    cy.get('[data-test="firstName"]').type("John")
    cy.get('[data-test="lastName"]').type("Doe")
    cy.get('[data-test="postalCode"]').type("12345")
    cy.get('[data-test="continue"]').click()
    cy.get('[data-test="finish"]').click()
    cy.get('[data-test="complete-header"]').should("contain", "Thank you for your order!")
  })
})