import express from 'express';
import { ApolloServer } from '@apollo/server';
import { expressMiddleware } from '@apollo/server/express4';
import { typeDefs } from './schema';
import { resolvers } from './resolvers';
import { initSentry } from './middleware/sentry';
import { telemetryMiddleware } from './middleware/telemetry';
import { authMiddleware } from './services/auth';

initSentry();

const app = express();
app.use(express.json());
app.use(telemetryMiddleware);
app.use('/auth', authMiddleware);

const server = new ApolloServer({ typeDefs, resolvers });

async function startServer() {
  await server.start();
  app.use('/graphql', expressMiddleware(server, {
    context: async ({ req }) => ({ user: req.user })
  }));

  app.listen(4000, () => {
    console.log('Server running on http://localhost:4000');
  });
}

startServer().catch(console.error);
