const { expect } = require("chai")

describe('Testing Election Commission Webpage', () => {

  it('Testing valid text in web-page',()=> {
    cy.visit(Cypress.env('ROOST_SVC_URL'))
   
    cy.contains('Election Commission Admin Portal')
    cy.contains("Add Candidate")
    .should('be.visible')
    .click()
    cy.contains('Add your candidates for the Messi vs Ronaldo vote')
    cy.contains("Candidate's Name")
    cy.contains("Candidate's Picture")
  })

  it('Testing adding the candidate in web-page',()=>{
    cy.visit(Cypress.env('ROOST_SVC_URL'))

    cy.intercept(
      {
        method: 'POST', 
        url: '*ecserver*', 
      }
    ).as('postresult')  

    cy.contains("Add Candidate").click()
    cy.get("#candidateNameInput").type("Messi")
    cy.get("#candidateImageUrlInput").type("https://upload.wikimedia.org/wikipedia/commons/8/80/Lionel_Messi_20180626.jpg")
    cy.contains("Submit").should('be.visible').click()

    cy.wait('@postresult',{ responseTimeout: 5000 }).then((interception) => {

      assert.isNotNull(interception.response.body, '{code: 201 }')
    })

    cy.contains("Add Candidate").click()
    cy.get("#candidateNameInput").type("Ronaldo")
    cy.get("#candidateImageUrlInput").type("https://upload.wikimedia.org/wikipedia/commons/8/8c/Cristiano_Ronaldo_2018.jpg")
    cy.contains("Submit").should('be.visible').click()

    cy.wait('@postresult',{ responseTimeout: 5000 }).then((interception) => {

      assert.isNotNull(interception.response.body, '{code: 201 }')
    })

  })

  it('Testing deleting the candidate in web-page',()=>{

    cy.visit(Cypress.env('ROOST_SVC_URL'))
    cy.intercept(
      {
        method: 'DELETE',
        url: '*ecserver*', 
      }
    ).as('deleteresult')   
    cy.contains("Delete").click()
    cy.wait('@deleteresult',{ responseTimeout: 5000 }).then((interception) => {

      assert.isNotNull(interception.response.body, '{code: 201}')
    })
  })

})
