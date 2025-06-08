/// <reference types="cypress" />

describe('Teste adicionando um contato', () => {
    beforeEach(() => {
        cy.visit('https://agenda-contatos-react.vercel.app/')
    })

    it('Deve adicionar um contato exemplo à lista de contatos', () => {
        cy.get('input[type="text"]').type('exemplo Nome')
        cy.get('input[type="email"]').type('exemplo@mail.com')
        cy.get('input[type="tel"]').type('123456789')
        cy.get('button[type="submit"]').click()
        cy.screenshot('adicionar-contato')
    })

})