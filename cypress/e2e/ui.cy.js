describe('UI Tests - PixelsSuite', () => {

  it('TC013 - Desktop viewport layout is correct', () => {
    cy.viewport(1280, 720)
    cy.visit('/')
    cy.get('body').should('be.visible')
    cy.screenshot('TC013-desktop-view')
  })

  it('TC014 - Mobile viewport layout is correct', () => {
    cy.viewport(375, 667)
    cy.visit('/')
    cy.get('body').should('be.visible')
    cy.screenshot('TC014-mobile-view')
  })

  it('TC015 - Tablet viewport layout is correct', () => {
    cy.viewport(768, 1024)
    cy.visit('/')
    cy.get('body').should('be.visible')
    cy.screenshot('TC015-tablet-view')
  })

  it('TC016 - All buttons are visible', () => {
    cy.visit('/')
    cy.get('button').each(($btn) => {
      cy.wrap($btn).should('be.visible')
    })
    cy.screenshot('TC016-all-buttons-visible')
  })

  it('TC017 - Textarea is clearly visible on page', () => {
    cy.visit('/')
    cy.get('textarea').first().should('be.visible')
    cy.screenshot('TC017-textarea-visible')
  })

})