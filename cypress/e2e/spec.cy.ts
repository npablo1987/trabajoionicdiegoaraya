describe('My First Test', () => {
  it('Visits the initial project page', () => {
    cy.visit('/')
    cy.contains('BitacorAPP - Iniciar Sesión')
  })

  it('Visits the register page', () => {
    cy.visit('/src/app/pages/registrar')
    cy.contains('BitacorAPP - Registrar')
  })
})
