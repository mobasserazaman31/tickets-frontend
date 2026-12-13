import Keycloak from 'keycloak-js';

const keycloak = new Keycloak({
  url: 'http://localhost:8082',
  realm: 'ticketing-realm',
  clientId: 'react-app',
});


export default keycloak;
