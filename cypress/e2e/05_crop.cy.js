describe('Image Crop Tests', () => {
  
  beforeEach(() => {
    // Start from homepage
    cy.visit('/')
    
    // Handle the Crop dropdown button
    cy.contains('button', 'Crop').click()
    
    // Click on the actual crop tool option from dropdown
    // Based on your nav, Crop has dropdown items (likely PNG, JPG, etc.)
    cy.contains('a, button, div', /crop.*png|crop.*jpg|crop image/i, { timeout: 10000 })
      .first()
      .click()
    
    // Wait for crop interface to load with more flexible selector
    cy.contains(/crop|select.*file|upload.*image/i, { timeout: 10000 }).should('be.visible')
  })

  it('TC033 - Crop page loads successfully', () => {
    cy.get('body').should('be.visible')
    cy.contains(/crop tool|crop image|select files/i).should('exist')
    cy.screenshot('TC033-crop-loaded', { capture: 'viewport', timeout: 10000 })
  })

  it('TC034 - Select files button is visible on crop page', () => {
    // Match the exact button text "Select files" from your HTML
    cy.get('button').contains('Select files').should('be.visible')
    cy.screenshot('TC034-crop-select-button')
  })

  it('TC035 - Select files button has correct styling', () => {
    cy.get('button').contains('Select files')
      .should('be.visible')
      .and('have.class', 'bg-blue-600')
      .and('have.class', 'text-white')
      .and('have.class', 'rounded-md')
      // Note: button has pointer-events-none (disabled state)
      .and('have.class', 'pointer-events-none')
    cy.screenshot('TC035-crop-button-styling')
  })

  it('TC036 - File input exists for crop', () => {
    cy.get('input[type="file"]').should('exist')
    // Check if it accepts images
    cy.get('input[type="file"]').invoke('attr', 'accept').should('include', 'image')
    cy.screenshot('TC036-crop-file-input')
  })

  it('TC037 - Drop zone is visible', () => {
    // Look for drop zone or upload area
    cy.get('[class*="drop"], [class*="upload"], .flex.items-center.justify-center')
      .should('be.visible')
    cy.screenshot('TC037-crop-drop-zone')
  })

})

// Alternative approach if Crop doesn't have dropdown options
describe('Image Crop Tests - Direct Navigation', () => {
  
  beforeEach(() => {
    cy.visit('/')
    
    // Try clicking the Crop button to see if it's a direct link
    cy.get('button').contains('Crop').then(($btn) => {
      // Check if button is a link or has href
      if ($btn.attr('href')) {
        // Direct link
        cy.visit($btn.attr('href'))
      } else {
        // Dropdown menu - click to open
        cy.wrap($btn).click()
        // Click first option in dropdown
        cy.get('[role="menu"], .dropdown-menu, [class*="dropdown"]')
          .find('a, button')
          .first()
          .click()
      }
    })
    
    cy.contains('Select files', { timeout: 10000 }).should('be.visible')
  })

  it('TC033 - Crop page loads successfully', () => {
    cy.get('body').should('be.visible')
    cy.screenshot('TC033-crop-loaded-alt')
  })

})

// Most robust approach with error handling
describe('Image Crop Tests - Robust', () => {
  
  beforeEach(() => {
    cy.visit('/')
    
    // Click Crop dropdown
    cy.contains('button', 'Crop').click()
    
    // Wait for dropdown to appear
    cy.get('[role="menu"], .absolute, [class*="dropdown"]', { timeout: 5000 })
      .should('be.visible')
    
    // Find and click crop option (PNG, JPG, or generic)
    cy.contains(/crop (png|jpg|jpeg|image)/i).click({ force: true })
    
    // Wait for page to load with failOnStatusCode false
    cy.url().then((url) => {
      if (!url.includes('/crop')) {
        cy.log('Not on crop page, retrying navigation')
        cy.visit('/crop', { failOnStatusCode: false })
      }
    })
    
    // Wait for Select files button (even if disabled)
    cy.get('button').contains('Select files', { timeout: 10000 }).should('be.visible')
  })

  it('TC033 - Crop page loads successfully', () => {
    cy.get('body').should('be.visible')
    cy.get('button').contains('Select files').should('exist')
    cy.screenshot('TC033-crop-loaded-robust', { timeout: 10000 })
  })

  it('TC034 - Select files button is visible on crop page', () => {
    cy.get('button').contains('Select files').should('be.visible')
    cy.screenshot('TC034-crop-select-button')
  })

  it('TC035 - Select files button has correct styling', () => {
    cy.get('button').contains('Select files')
      .should('have.class', 'bg-blue-600')
      .and('have.class', 'text-white')
    cy.screenshot('TC035-crop-button-styling')
  })

  it('TC036 - File input exists for crop', () => {
    cy.get('input[type="file"]').should('exist')
    cy.screenshot('TC036-crop-file-input')
  })

  it('TC037 - Drop zone is visible', () => {
    cy.get('.flex.items-center.justify-center').should('be.visible')
    cy.screenshot('TC037-crop-drop-zone')
  })
})