import gql from "graphql-tag";

export default {
  REGISTER_USER: gql`
    mutation RegisterUser(
      $name: String!
      $role: String!
      $email: String!
      $password: String!
    ) {
      register(name: $name, role: $role, email: $email, password: $password) {
        token
        loggedIn
      }
    }
  `,
  LOGIN_USER: gql`
    mutation LoginUser($email: String!, $password: String!) {
      login(email: $email, password: $password) {
        token
        loggedIn
        role
      }
    }
  `,
  VERIFY_USER: gql`
    mutation VerifyUser($token: String!) {
      verifyUser(token: $token) {
        loggedIn
        role
      }
    }
  `,
  CREATE_BUSINESS: gql`
    mutation CreateBusiness(
      $name: String!
      $url: String!
      $hero: String!
      $phoneNumber: String!
      $address: String!
      $slogan: String!
      $userId: ID!
      $features: [ID!]
      $template: String!
    ) {
      makeBusiness(
        name: $name
        url: $url
        hero: $hero
        phoneNumber: $phoneNumber
        address: $address
        slogan: $slogan
        userId: $userId
        features: $features
        template: $template
      ) {
        _id
        user {
          email
        }
        template
        name
        url
        phoneNumber
        address
        slogan
      }
    }
  `,
  CREATE_FEATURE: gql`
    mutation CreateFeature(
      $cssName: String!
      $name: String!
      $data: String!
      $order: String!
    ) {
      makeFeature(cssName: $cssName, name: $name, data: $data, order: $order) {
        _id
        data
      }
    }
  `,
  CREATE_SURVEY: gql`
    mutation CreateSurvey($url: String!, $data: String!) {
      makeSurvey(url: $url, data: $data) {
        _id
        data
        url
      }
    }
  `,
};
