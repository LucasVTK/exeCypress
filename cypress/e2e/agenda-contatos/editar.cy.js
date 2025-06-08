/// <reference types="cypress" />

describe('Deve editar um contato já existente', () => {
    beforeEach(() => {
        cy.visit('https://agenda-contatos-react.vercel.app/')
    })

    it('Editando o contato', () => {
        cy.get('.edit').last().click()
        cy.get('input[type="text"]').clear()
        cy.get('input[type="text"]').type('contato editado')
        cy.get('input[type="email"]').clear()
        cy.get('input[type="email"]').type('exemplo@edit.com')
        cy.get('input[type="tel"]').clear()
        cy.get('input[type="tel"]').type('987654321')
        cy.get('button[type="submit"]').click()
        cy.screenshot('editar-contato')
    })
})