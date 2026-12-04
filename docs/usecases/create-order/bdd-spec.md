# Feature: create an order
> As an authenticated **USER**
> I want to create a new order
> So I can start my purchase process

### 1. Scenario: Valid data provided
- Given all data provided is valid
- When a new order is requested
- Then the system shall store purchase data provided
- And return order data to the requester

### 2. Scenario: Unauthenticated user
- Given all data provided is valid
- When the user is unauthenticated
- Then the system shall send a unauthenticated error to the requester
