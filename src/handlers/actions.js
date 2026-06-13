'use strict';

const { buildReportModal } = require('../views/reportModal');

// All buttons across home tab, contact message, and FAQ that open the report modal
const REPORT_BUTTON_ACTIONS = [
  'home_open_report',
  'contact_open_report',
  'faq_open_report',
  'help_open_report',
];

function registerActions(app) {
  for (const actionId of REPORT_BUTTON_ACTIONS) {
    app.action(actionId, async ({ ack, body, client, logger }) => {
      await ack();
      try {
        await client.views.open(buildReportModal(body.trigger_id));
      } catch (err) {
        logger.error(`Failed to open report modal from action ${actionId}`, err);
      }
    });
  }
}

module.exports = { registerActions };
