@inventory
Feature: Inventory

  Background:
    Given the user is on the sign-in page
    When the user signs in with valid credentials

  Scenario Outline: Add an item
    When the user adds the "<item>" item
    Then the "<item>" item is listed

    Examples:
      | item      |
      | golfBalls |
      | towels    |
