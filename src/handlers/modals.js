'use strict';

const { ISSUE_TYPE_LABELS, SEVERITY_LABELS } = require('./commands');

const SEVERITY_COLORS = {
  critical: '#FF0000',
  high: '#FF6600',
  medium: '#FFC300',
  low: '#36A64F',
};

// Generates a short alphanumeric ticket ID, e.g. "SEC-4A2F"
function generateTicketId() {
  return 'SEC-' + Math.random().toString(36).slice(2, 6).toUpperCase();
}

function extractValues(view) {
  const s = view.state.values;
  return {
    issueType: s.issue_type.issue_type_select.selected_option?.value,
    severity: s.severity.severity_select.selected_option?.value,
    description: s.description.description_input.value,
    affectedSystems: s.affected_systems?.affected_systems_input?.value || null,
    evidence: s.evidence?.evidence_input?.value || null,
    isAnonymous: (s.anonymous?.anonymous_check?.selected_options ?? []).some(o => o.value === 'anonymous'),
  };
}

function buildSecurityChannelMessage({ ticketId, userId, isAnonymous, issueType, severity, description, affectedSystems, evidence, timestamp }) {
  const reporterText = isAnonymous ? '_Anonymous_' : `<@${userId}>`;
  const fields = [
    { type: 'mrkdwn', text: `*Ticket ID*\n\`${ticketId}\`` },
    { type: 'mrkdwn', text: `*Reporter*\n${reporterText}` },
    { type: 'mrkdwn', text: `*Type*\n${ISSUE_TYPE_LABELS[issueType] || issueType}` },
    { type: 'mrkdwn', text: `*Severity*\n${SEVERITY_LABELS[severity] || severity}` },
  ];

  if (affectedSystems) {
    fields.push({ type: 'mrkdwn', text: `*Affected Systems*\n${affectedSystems}` });
  }

  const blocks = [
    {
      type: 'header',
      text: { type: 'plain_text', text: `🚨 New Security Report — ${SEVERITY_LABELS[severity] || severity}` },
    },
    { type: 'section', fields },
    {
      type: 'section',
      text: { type: 'mrkdwn', text: `*Description*\n${description}` },
    },
  ];

  if (evidence) {
    blocks.push({
      type: 'section',
      text: { type: 'mrkdwn', text: `*Evidence / Links*\n${evidence}` },
    });
  }

  blocks.push({ type: 'divider' });
  blocks.push({
    type: 'actions',
    elements: [
      {
        type: 'button',
        text: { type: 'plain_text', text: '✅ Acknowledge' },
        style: 'primary',
        action_id: 'report_acknowledge',
        value: ticketId,
      },
      {
        type: 'button',
        text: { type: 'plain_text', text: '👤 Assign to Me' },
        action_id: 'report_assign',
        value: ticketId,
      },
    ],
  });
  blocks.push({
    type: 'context',
    elements: [
      { type: 'mrkdwn', text: `Submitted <!date^${timestamp}^{date_short_pretty} at {time}|${new Date(timestamp * 1000).toISOString()}>` },
    ],
  });

  return {
    attachments: [
      {
        color: SEVERITY_COLORS[severity] || '#808080',
        blocks,
      },
    ],
  };
}

function buildReporterConfirmation({ ticketId, severity, issueType }) {
  return {
    blocks: [
      {
        type: 'section',
        text: {
          type: 'mrkdwn',
          text: `:white_check_mark: *Your security report has been submitted.*\n\nTicket ID: \`${ticketId}\`\nType: *${ISSUE_TYPE_LABELS[issueType] || issueType}*\nSeverity: *${SEVERITY_LABELS[severity] || severity}*\n\nThe security team has been notified and will respond according to our SLAs:\n• Critical: 15 minutes\n• High: 2 hours\n• Medium: 1 business day\n• Low: 1 week\n\nFor urgent follow-up, message <#security-general>.`,
        },
      },
    ],
  };
}

function registerModals(app, { securityChannel }) {
  app.view('security_report_submit', async ({ ack, body, view, client, logger }) => {
    await ack();

    const userId = body.user.id;
    const { issueType, severity, description, affectedSystems, evidence, isAnonymous } = extractValues(view);
    const ticketId = generateTicketId();
    const timestamp = Math.floor(Date.now() / 1000);

    // Post to security team channel
    try {
      await client.chat.postMessage({
        channel: securityChannel,
        text: `New ${SEVERITY_LABELS[severity]} security report (${ticketId}) — ${ISSUE_TYPE_LABELS[issueType]}`,
        ...buildSecurityChannelMessage({ ticketId, userId, isAnonymous, issueType, severity, description, affectedSystems, evidence, timestamp }),
      });
    } catch (err) {
      logger.error('Failed to post to security channel', err);
    }

    // DM the reporter a confirmation (skip if anonymous and they somehow hid their ID — but we always have userId from Slack)
    try {
      await client.chat.postMessage({
        channel: userId,
        text: `Your security report ${ticketId} has been submitted.`,
        ...buildReporterConfirmation({ ticketId, severity, issueType }),
      });
    } catch (err) {
      logger.error('Failed to send confirmation DM', err);
    }
  });

  // Acknowledge button in security channel
  app.action('report_acknowledge', async ({ ack, body, action, client, logger }) => {
    await ack();
    const ticketId = action.value;
    const responderId = body.user.id;

    try {
      await client.chat.postMessage({
        channel: body.channel.id,
        thread_ts: body.message.ts,
        text: `:white_check_mark: <@${responderId}> acknowledged ticket \`${ticketId}\`.`,
      });
    } catch (err) {
      logger.error('Failed to post acknowledge reply', err);
    }
  });

  // Assign to Me button in security channel
  app.action('report_assign', async ({ ack, body, action, client, logger }) => {
    await ack();
    const ticketId = action.value;
    const responderId = body.user.id;

    try {
      await client.chat.postMessage({
        channel: body.channel.id,
        thread_ts: body.message.ts,
        text: `:bust_in_silhouette: <@${responderId}> has assigned ticket \`${ticketId}\` to themselves.`,
      });
    } catch (err) {
      logger.error('Failed to post assign reply', err);
    }
  });
}

module.exports = { registerModals };
