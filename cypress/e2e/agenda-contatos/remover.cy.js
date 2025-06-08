/// <reference types="cypress" />

describe('Deve remover um dos contatos que há na lista', () => {
    beforeEach(() => {
        cy.visit('https://agenda-contatos-react.vercel.app/')
    })
    
    it('Deve remover o contato', () => {
        cy.get('.delete').last().click()
        cy.screenshot('remover-contato')
    })
})