/// <reference types="cypress" />

describe('Testes para a home', () => {
    it('Deve renderizar 3 inputs e 1 botão', () => {
        cy.visit('https://agenda-contatos-react.vercel.app/')
        cy.get('form > input').should('have.length' , 3)
        cy.get('.adicionar').should('have.length', 1)
        cy.screenshot('teste-home')

    })
})