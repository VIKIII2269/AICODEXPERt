import { gql } from 'apollo-server-express';

export const typeDefs = gql`
  type User {
    id: ID!
    username: String!
    email: String!
  }

  type ReviewJob {
    id: ID!
    diff: String!
    repoId: String!
    status: String!
    result: JSON
    createdAt: String!
  }

  scalar JSON

  type Query {
    jobStatus(jobId: ID!): ReviewJob
    jobResult(jobId: ID!): ReviewJob
    myJobs: [ReviewJob!]!
  }

  type Mutation {
    createReviewJob(diff: String!, repoId: String!): ReviewJob!
  }
`;
