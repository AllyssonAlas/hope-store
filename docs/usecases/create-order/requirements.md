# Create Order Usecase

> ## Case of success
1. System receives **Order** data
2. System checks if user has CREATE_ORDER permission
3. System store data in database

> ## Exception - Invalid permission
2. System invalidates user permission
3. System returns a forbidden error to the requester
