describe('Homepage Tests - PixelsSuite', () => {

  beforeEach(() => {
    cy.visit('/', { timeout: 30000 })
  })

  it('TC001 - Homepage loads without errors', () => {
    cy.url().should('include', 'pixelssuite.com')
    cy.get('body').should('be.visible')
    cy.screenshot('TC001-homepage-loaded')
  })

  it('TC002 - Page title exists', () => {
    cy.title().should('not.be.empty')
    cy.screenshot('TC002-page-title')
  })

  it('TC003 - Navigation menu is visible', () => {
    cy.get('nav, header, [class*="nav"], [class*="header"]')
      .first()
      .should('be.visible')
    cy.screenshot('TC003-navigation-visible')
  })

  it('TC004 - Logo is present on the page', () => {
   cy.get('[alt*="logo"], [src*="logo"], header img:first')
      .first()
      .should('exist')
    cy.screenshot('TC004-logo-present')
  })

  it('TC005 - Page contains feature tool cards or links', () => {
    cy.get('a').should('have.length.greaterThan', 3)
    cy.screenshot('TC005-feature-links-present')
  })

  it('TC006 - Footer is present', () => {
    cy.get('footer, [class*="footer"]')
      .should('exist')
    cy.screenshot('TC006-footer-present')
  })

})