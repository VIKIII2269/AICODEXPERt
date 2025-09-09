import express from 'express';
import passport from 'passport';
import { Strategy as GitHubStrategy } from 'passport-github2';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
const router = express.Router();

passport.use(new GitHubStrategy({
  clientID: process.env.GITHUB_CLIENT_ID!,
  clientSecret: process.env.GITHUB_CLIENT_SECRET!,
  callbackURL: '/auth/github/callback'
}, async (accessToken, refreshToken, profile, done) => {
  const user = await prisma.user.upsert({
    where: { githubId: profile.id },
    create: {
      githubId: profile.id,
      username: profile.username!,
      email: profile.emails?.[0]?.value || ''
    },
    update: {}
  });
  return done(null, user);
}));

router.get('/github', passport.authenticate('github'));
router.get('/github/callback', passport.authenticate('github'), (req, res) => {
  res.redirect('http://localhost:5173');
});

export const authMiddleware = router;
