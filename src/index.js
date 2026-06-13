'use strict';

require('dotenv').config();

const { App } = require('@slack/bolt');

const { registerCommands } = require('./handlers/commands');
const { registerActions } = require('./handlers/actions');
const { registerModals } = require('./handlers/modals');
const { registerHome } = require('./handlers/home');

const {
  SLACK_BOT_TOKEN,
  SLACK_SIGNING_SECRET,
  SLACK_APP_TOKEN,
  SECURITY_REPORTS_CHANNEL = 'security-reports',
  PORT = '3000',
} = process.env;

if (!SLACK_BOT_TOKEN || !SLACK_SIGNING_SECRET) {
  console.error('Missing required env vars: SLACK_BOT_TOKEN and SLACK_SIGNING_SECRET');
  process.exit(1);
}

const useSocketMode = Boolean(SLACK_APP_TOKEN);

const app = new App(
  useSocketMode
    ? {
        token: SLACK_BOT_TOKEN,
        signingSecret: SLACK_SIGNING_SECRET,
        socketMode: true,
        appToken: SLACK_APP_TOKEN,
      }
    : {
        token: SLACK_BOT_TOKEN,
        signingSecret: SLACK_SIGNING_SECRET,
      }
);

registerCommands(app);
registerActions(app);
registerModals(app, { securityChannel: SECURITY_REPORTS_CHANNEL });
registerHome(app);

(async () => {
  if (useSocketMode) {
    await app.start();
    console.log(`⚡ Roblox Security Slack App running in Socket Mode`);
  } else {
    await app.start(parseInt(PORT, 10));
    console.log(`⚡ Roblox Security Slack App running on port ${PORT}`);
  }
  console.log(`📢 Security reports → #${SECURITY_REPORTS_CHANNEL}`);
})();
