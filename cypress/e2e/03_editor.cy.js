https://www.pixelssuite.com/pdf-editor

describe('PDF Editor Tests', () => {

  beforeEach(() => {
    cy.visit('/')
    cy.wait(1500)
    cy.contains('Open Editor →').click()
    cy.wait(2000)
  })

  it('TC022 - Editor page loads successfully', () => {
    cy.get('body').should('be.visible')
    cy.screenshot('TC022-editor-loaded')
  })

  it('TC023 - File input accepts PDF files', () => {
    cy.get('input[type="file"][accept="application/pdf"]')
      .should('exist')
    cy.screenshot('TC023-editor-pdf-input')
  })

  it('TC024 - Download button exists and is initially disabled', () => {
    cy.get('button[title="Download"]')
      .should('exist')
      .and('be.disabled')
    cy.screenshot('TC024-download-button-disabled')
  })

  it('TC025 - Download button contains Download text', () => {
    cy.get('button[title="Download"]')
      .should('contain.text', 'Download')
    cy.screenshot('TC025-download-button-text')
  })

  it('TC026 - Download button has correct blue styling', () => {
    cy.get('button[title="Download"]')
      .should('have.class', 'bg-blue-600')
      .and('have.class', 'text-white')
    cy.screenshot('TC026-download-button-styling')
  })

  it('TC027 - Download button has SVG icon', () => {
    cy.get('button[title="Download"] svg')
      .should('exist')
    cy.screenshot('TC027-download-button-icon')
  })

})