# SDET-Assignment-Rudderstack
RudderStack Basic Flow Automation (Playwright + JS)

End-to-end test suite that:

1. logs into RudderStack,

2. extracts Data Plane URL and HTTP Source Write Key,

3. sends an Identify call via HTTP API, and

4. validates Delivered / Failed event counts in the Destination (UI).

Built with Playwright Test Runner (JavaScript) using Page Object Model, dotenv for multi-env config, and axios for API calls. Runs locally and on GitHub Actions (daily schedule).

Tech Stack:

- Playwright (test runner + browser automation)

- JavaScript

- Page Object Model (POM) for maintainability

- dotenv for environment management

- axios for HTTP API calls

- GitHub Actions for CI

How the Flow Works -

a. Login: Use loginPage to authenticate with USERNAME/PASSWORD. Also before running test specify the environment by using export ENV="qa"/"dev"/"prod" command in terminal(for bash/linux).

b. Extract Keys: ConnectionsPage reads Data Plane URL and Write Key from the connection section in UI .

c. Send Identify Event (API): utils/rudderApiCall.js uses axios with Basic Auth.

d. Validate Delivery (UI): destinationPage navigates to Destination (Webhook) and reads Delivered and Failed event counts.