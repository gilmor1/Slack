'use strict';

const { buildHomeTab } = require('../views/homeTab');

function registerHome(app) {
  app.event('app_home_opened', async ({ event, client, logger }) => {
    if (event.tab !== 'home') return;
    try {
      await client.views.publish({
        user_id: event.user,
        view: buildHomeTab(),
      });
    } catch (err) {
      logger.error('Failed to publish home tab', err);
    }
  });
}

module.exports = { registerHome };
