import Keycloak from "keycloak-js";

const keycloak = new Keycloak({
  url: "http://localhost:8080",        // Keycloak base URL
  realm: "hris-poc",                   // Your realm
  clientId: "hris-frontend",           // Frontend client
});

export default keycloak;
