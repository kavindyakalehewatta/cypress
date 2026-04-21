describe('Color Picker Tests', () => {
  beforeEach(() => {
    cy.visit('/')
    cy.contains('.card, a, div', 'More Tools').click()
    cy.contains('Color Picker').click()
    cy.contains(/color|hex|rgb/i, { timeout: 10000 }).should('be.visible')
  })

  it('TC048 - Color Picker loads successfully', () => {
    cy.get('body').should('be.visible')
    cy.screenshot('TC048-color-picker-loaded')
  })
})