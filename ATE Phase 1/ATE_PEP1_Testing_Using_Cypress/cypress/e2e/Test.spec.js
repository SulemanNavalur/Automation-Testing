describe('Scenario 1', () => {
  it('Open the Website', () => {
    cy.visit('/')
    cy.screenshot()
  });

  it('Click on Forms and Forms Layout', () => {
    cy.contains('Forms').click();
    cy.contains('Form Layout').click();
    cy.screenshot()
  });

  it('Inspect Sign In Button with new attribute', () => {
    cy.get('button[data-cy="signInButton"]').click();
    cy.screenshot()
  });

  it('Input Email in Horizontal Form', () => {
    cy.get('input[id="inputEmail3"]').type('test@example.com');
    cy.should('have.value', 'test@example.com');
    cy.screenshot()
  });

  it('Input Password in Horizontal Form', () => {
    cy.get('input[id="inputPassword3"]').type('password123')
    cy.should('have.value', 'password123');
    cy.screenshot()
  });

  it('Click on CheckBox in Horizontal Form', () => {
    cy.contains('Horizontal form').closest('nb-card').find('form.form-horizontal').within(() => {
      cy.get('.custom-checkbox').click();
    })
    cy.screenshot()
  });

  it('Click on Sign In Button in Horizontal Form', () => {
    cy.get('[data-cy="signInButton"]').click();
    cy.screenshot()
  });

  it('Assert that the Sign In Button in Horizontal Form Exists', () => {
    cy.get('[data-cy="signInButton"]').should('exist');
    cy.screenshot()
  })
    
});

describe('Scenario 2', () => {
  it('Open the Website', () => {
    cy.visit('/')
    cy.screenshot()
  });

  it('Click on Forms and Forms Layout', () => {
    cy.contains('Forms').click();
    cy.contains('Form Layout').click();
    cy.screenshot()
  });
  
  it('Find all Radio Buttons', () => {
    cy.get('nb-radio-group nb-radio')
    cy.screenshot()
  });

  it('Inspect and Click on Radio Button 1', () => {
    cy.get('nb-radio-group');
    cy.get('input[type="radio"]').eq(0).should('be.enabled').check({ force: true }).should('be.checked'); 
    cy.screenshot()
  });

  it('Inspect and Click on Radio Button 2', () => {
    cy.get('nb-radio-group');
    cy.get('input[type="radio"]').eq(1).should('be.enabled').check({ force: true }).should('be.checked'); 
    cy.screenshot()
  });

  it('Validate that Radio Button 1 is not selected', () => {
    cy.get('nb-radio-group');
    cy.get('input[type="radio"]').eq(0).should('not.be.checked'); 
    cy.screenshot()
  });

  it('Validate that Radio Button 3 is disabled', () => {
    cy.get('nb-radio-group');
    cy.get('input[type="radio"]').eq(2).should('be.disabled'); 
    cy.screenshot()
  })
    
});

describe('Scenario 3', () => {
  it('Open the Website', () => {
    cy.visit('/')
    cy.screenshot()
  });

  it('Click on Modal & Overlays', () => {
    cy.contains('Modal & Overlays').click();
    cy.screenshot()
  });

  it('Inspect and Click on Toastr', () => {
    cy.contains('Toastr').click();
    cy.screenshot()
  });

  it('Check all checkboxes', () => {
    cy.get('input[type="checkbox"]').check({ force: true });
    cy.screenshot()
  });

  it('Click on only second checkbox', () => {
    cy.get('input[type="checkbox"]').eq(1).click({ force: true });
    cy.screenshot()
  })

});