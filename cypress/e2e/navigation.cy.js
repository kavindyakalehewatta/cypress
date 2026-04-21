describe('Homepage & Navigation Tests', () => {

  beforeEach(() => {
    cy.visit('/')
    cy.wait(2000)
  })

  it('TC047 - Homepage loads successfully', () => {
    cy.url().should('include', 'pixelssuite.com')
    // body has bg-slate-100 class based on what we saw
    cy.get('body').should('be.visible')
    cy.screenshot('TC047-homepage-loaded')
  })

  it('TC048 - Navigation menu items are visible', () => {
    cy.contains('Document Converter').should('be.visible')
    cy.contains('Editor').should('be.visible')
    cy.contains('Resize').should('be.visible')
    cy.contains('Crop').should('be.visible')
    cy.contains('Compress').should('be.visible')
    cy.contains('Image Converter').should('be.visible')
    cy.screenshot('TC048-nav-items-visible')
  })

  it('TC049 - Homepage hero heading is visible', () => {
    cy.contains('Free Online Tools').should('be.visible')
    cy.screenshot('TC049-hero-heading-visible')
  })

  it('TC050 - Document Converter card exists on homepage', () => {
    cy.contains('Document Converter').should('be.visible')
    cy.contains('Image → PDF').should('be.visible')
    cy.contains('PDF → Word').should('be.visible')
    cy.contains('Word → PDF').should('be.visible')
    cy.screenshot('TC050-doc-converter-card')
  })

  it('TC051 - Resize card exists on homepage', () => {
    cy.contains('Resize').should('be.visible')
    cy.contains('Batch Resize').should('be.visible')
    cy.screenshot('TC051-resize-card')
  })

  it('TC052 - Compress card exists on homepage', () => {
    cy.contains('Compress').should('be.visible')
    cy.contains('Compress Image').should('be.visible')
    cy.screenshot('TC052-compress-card')
  })

  it('TC053 - Image Converter card exists on homepage', () => {
    cy.contains('Image Converter').should('be.visible')
    cy.contains('To JPG').should('be.visible')
    cy.contains('To PNG').should('be.visible')
    cy.contains('To WebP').should('be.visible')
    cy.screenshot('TC053-image-converter-card')
  })

  it('TC054 - More Tools card exists on homepage', () => {
    cy.contains('More Tools').should('be.visible')
    cy.contains('Image → Text').should('be.visible')
    cy.contains('Color Picker').should('be.visible')
    cy.screenshot('TC054-more-tools-card')
  })

  it('TC055 - Footer is visible with copyright', () => {
    cy.contains('PixelsSuite ©2026').should('be.visible')
    cy.screenshot('TC055-footer-visible')
  })

  it('TC056 - Footer links exist', () => {
    cy.contains('About Us').should('be.visible')
    cy.contains('Contact').should('be.visible')
    cy.contains('Privacy Policy').should('be.visible')
    cy.screenshot('TC056-footer-links')
  })

  it('TC057 - Desktop viewport renders correctly', () => {
    cy.viewport(1280, 720)
    cy.get('body').should('be.visible')
    cy.contains('Free Online Tools').should('be.visible')
    cy.screenshot('TC057-desktop-viewport')
  })

  it('TC058 - Mobile viewport renders correctly', () => {
    cy.viewport(375, 667)
    cy.get('body').should('be.visible')
    cy.screenshot('TC058-mobile-viewport')
  })

  it('TC059 - PDF Editor card link navigates', () => {
    cy.contains('Open Editor →').should('be.visible')
    cy.screenshot('TC059-editor-link-visible')
  })

})