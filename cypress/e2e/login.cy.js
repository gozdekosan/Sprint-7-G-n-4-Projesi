describe('Login Form Tests', () => {
  beforeEach(() => {
    cy.visit('http://localhost:5173/');
  });

  it('Submits successfully when the form is filled correctly', () => {
    cy.intercept('POST', 'https://reqres.in/api/users', {
      statusCode: 201,
      body: { id: 1, createdAt: '2025-08-01T12:34:56.789Z' },
    }).as('postUser');
    cy.get('[data-cy=email-input]').type('test@example.com');
    cy.get('[data-cy=password-input]').type('StrongPass1!');
    cy.get('#terms').check();
    cy.get('[data-cy=submit-button]').should('not.be.disabled').click();
    cy.wait('@postUser');
    cy.url().should('include', '/success');
  });

  it('Displays error for invalid email input', () => {
    cy.get('input[type="email"]').type('wrongmail');
    cy.get('input[type="password"]').type('Strong123!');
    cy.get('input[type="checkbox"]').check();
    cy.get('[data-cy="error-message"]').should('contain', 'Geçerli bir email adresi giriniz');
    cy.get('button').should('be.disabled');
  });

  it('Shows two error messages when both email and password are invalid', () => {
    cy.get('input[type="email"]').type('wrongmail');
    cy.get('input[type="password"]').type('123');
    cy.get('input[type="checkbox"]').check();
    cy.contains('Şifreniz en az 8 karakter olmalıdır, en az bir büyük harf, bir küçük harf,bir sembol ve bir rakam içermelidir');
    cy.get('button').should('be.disabled');
  });

  it('Disables button when email and password are valid but terms are not accepted', () => {
    cy.get('input[type="email"]').type('test@example.com');
    cy.get('input[type="password"]').type('Strong123!');
    cy.get('button').should('be.disabled');
  });
});