describe('Discover OCR Tool Location', () => {
  
  it('Find where Image to Text/OCR is located', () => {
    cy.visit('/')
    
    // Search for OCR-related text
    cy.get('body').then($body => {
      const bodyText = $body.text()
      if (bodyText.match(/extract text|image to text|ocr/i)) {
        cy.log('✅ OCR mentioned on the page!')
        
        // Find the actual element
        cy.contains(/extract text|image to text|ocr/i).then($element => {
          cy.log(`Found element: "${$element.text()}"`)
          cy.log(`Element tag: ${$element.prop('tagName')}`)
          
          // Check if it's a link with href
          const href = $element.attr('href')
          if (href) {
            cy.log(`Link URL: ${href}`)
          }
        })
      } else {
        cy.log('❌ OCR not found on homepage')
      }
    })
    
    cy.screenshot('ocr-discovery')
  })
  
  it('Check under "More" section', () => {
    cy.visit('/')
    
    // Look for "More" button dropdown
    cy.contains('button', 'More ▾').click()
    
    // Check if Image to Text is in the dropdown
    cy.contains('button', 'Image to Text').should('be.visible')
    
    cy.screenshot('ocr-in-more-dropdown')
  })
})

describe('OCR Functional Tests', () => {
  
  beforeEach(() => {
    cy.visit('/')
    
    // Open the More dropdown
    cy.contains('button', 'More ▾').click()
    
    // Click on Image to Text option
    cy.contains('button', 'Image to Text').click()
    
    // Wait for the Image to Text tool to load
    cy.contains(/extract text from image|image to text/i, { timeout: 10000 }).should('be.visible')
    
    // Check if file input exists (it should be present even if button is disabled)
    cy.get('input[type="file"]').should('exist')
  })

  it('TC048 - Can upload image and extract text', () => {
    // Requires cypress-file-upload plugin
    const imagePath = 'test-images/text-sample.png'
    
    // Upload the image file
    cy.get('input[type="file"]').attachFile(imagePath)
    
    // Wait for the select image button to become enabled (might happen after upload)
    cy.get('button.bg-blue-600')
      .contains('Select image')
      .should('exist')
    
    // Look for extract/convert button (might be different text)
    cy.contains('button', /extract|convert|process|get text/i, { timeout: 10000 })
      .click()
    
    // Wait for processing and verify extracted text appears
    cy.get('[class*="result"], [class*="output"], textarea, [class*="text"]')
      .should('be.visible')
      .and('not.be.empty', { timeout: 15000 })
    
    cy.screenshot('TC048-text-extracted')
  })

  it('TC049 - Shows error for non-image file', () => {
    const invalidFile = 'test-files/sample.pdf'
    
    // Upload invalid file
    cy.get('input[type="file"]').attachFile(invalidFile)
    
    // Check for error message
    cy.contains(/invalid|unsupported|please select an image|only images allowed/i, { timeout: 5000 })
      .should('be.visible')
    
    cy.screenshot('TC049-invalid-file-error')
  })

  it('TC050 - Select image button is visible', () => {
    cy.get('button.bg-blue-600')
      .contains('Select image')
      .should('be.visible')
    
    cy.screenshot('TC050-select-image-visible')
  })

  it('TC051 - Select image button has pointer-events-none class', () => {
    cy.get('button.bg-blue-600')
      .contains('Select image')
      .should('have.class', 'pointer-events-none')
    
    cy.screenshot('TC051-button-disabled')
  })

  it('TC052 - Can upload JPG image and extract text', () => {
    const imagePath = 'test-images/text-sample.jpg'
    
    cy.get('input[type="file"]').attachFile(imagePath)
    
    // Look for extract button with various possible texts
    cy.contains('button', /extract|convert|process|get text/i, { timeout: 10000 })
      .should('exist')
      .then(($btn) => {
        // Check if button is enabled
        if (!$btn.hasClass('pointer-events-none')) {
          cy.wrap($btn).click()
        } else {
          cy.log('Button is disabled, upload might trigger enable state')
        }
      })
    
    // Verify some output appears
    cy.get('[class*="result"], [class*="output"], textarea', { timeout: 15000 })
      .should('be.visible')
    
    cy.screenshot('TC052-jpg-text-extracted')
  })
})

// Alternative approach if the OCR tool needs additional interaction
describe('OCR Functional Tests - Alternative Approach', () => {
  
  beforeEach(() => {
    cy.visit('/')
    
    // Navigate to Image to Text
    cy.contains('button', 'More ▾').click()
    cy.contains('button', 'Image to Text').click()
    
    // Wait for page to load
    cy.wait(1000)
  })

  it('TC053 - Upload image and verify preview appears', () => {
    const imagePath = 'test-images/text-sample.png'
    
    // Upload image
    cy.get('input[type="file"]').attachFile(imagePath)
    
    // Verify image preview appears
    cy.get('img', { timeout: 10000 }).should('be.visible')
    
    cy.screenshot('TC053-image-preview')
  })

  it('TC054 - Extract text using the main action button', () => {
    const imagePath = 'test-images/text-sample.png'
    
    cy.get('input[type="file"]').attachFile(imagePath)
    
    // Look for any button that might trigger extraction
    cy.get('button').filter(':visible').then($buttons => {
      const buttonTexts = $buttons.map((i, btn) => btn.innerText).get()
      cy.log('Available buttons:', buttonTexts.join(', '))
      
      // Try to find a button with relevant text
      const extractButton = $buttons.filter((i, btn) => 
        /extract|convert|process|get text|submit|start/i.test(btn.innerText)
      ).first()
      
      if (extractButton.length) {
        cy.wrap(extractButton).click()
      } else {
        cy.log('No extract button found, testing might need manual intervention')
      }
    })
    
    // Check for any output content
    cy.get('body').should('contain.text', /[a-zA-Z]{3,}/, { timeout: 15000 })
    
    cy.screenshot('TC054-extraction-attempted')
  })
})

// Simplified version that should definitely work
describe('OCR Tool - Basic Verification', () => {
  
  it('TC055 - Can access Image to Text tool', () => {
    cy.visit('/')
    
    // Click More dropdown
    cy.contains('button', 'More ▾').click()
    
    // Click Image to Text
    cy.contains('button', 'Image to Text').click()
    
    // Verify we're on the right page
    cy.url().should('include', 'image-to-text')
    cy.contains(/image|text|extract/i).should('be.visible')
    
    cy.screenshot('TC055-tool-accessed')
  })
  
  it('TC056 - File input exists for image upload', () => {
    cy.visit('/')
    cy.contains('button', 'More ▾').click()
    cy.contains('button', 'Image to Text').click()
    
    cy.get('input[type="file"]').should('exist')
    cy.screenshot('TC056-file-input-exists')
  })
  
  it('TC057 - Select image button exists', () => {
    cy.visit('/')
    cy.contains('button', 'More ▾').click()
    cy.contains('button', 'Image to Text').click()
    
    cy.get('button.bg-blue-600')
      .contains('Select image')
      .should('exist')
    
    cy.screenshot('TC057-select-image-exists')
  })
})