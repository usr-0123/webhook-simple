# Webhooks
This project highlights a simple webhook api that creates subscription for client listeners.

## _How to run the project_
1. Clone the project
2. Run npm install
3. Import the json inside the `./docs/Webhooks.postman_collection.json`
4. Run the SSE endpoint to create a subscription client.
5. Run `*POST*` request using the `/webhook/update` endpoint, and it will reflect in the client side where the subscription was made.
6. Follow the guide below to integrate with the frontend application that will be creating subscriptions.