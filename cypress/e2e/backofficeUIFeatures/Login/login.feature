@login @sanity
Feature: Sign in

  Background:
    Given the user is on the sign-in page

  Scenario: Valid credentials
    When the user signs in with valid credentials
    Then the "Inventory" page is displayed

  Scenario: Invalid credentials
    When the user signs in with invalid credentials
    Then the error "Invalid username or password" is shown
