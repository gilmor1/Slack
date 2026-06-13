'use strict';

const { buildReportModal } = require('../views/reportModal');

const ISSUE_TYPE_LABELS = {
  phishing: 'Phishing / Social Engineering',
  data_breach: 'Data Breach / Leak',
  unauthorized_access: 'Unauthorized Access',
  vulnerability: 'Vulnerability Found',
  suspicious_activity: 'Suspicious Activity',
  malware: 'Malware / Ransomware',
  other: 'Other',
};

const SEVERITY_LABELS = {
  critical: '🔴 Critical',
  high: '🟠 High',
  medium: '🟡 Medium',
  low: '🟢 Low',
};

const CONTACT_MESSAGE = {
  response_type: 'ephemeral',
  blocks: [
    {
      type: 'header',
      text: { type: 'plain_text', text: '📬 Security Team Contact Info' },
    },
    {
      type: 'section',
      text: {
        type: 'mrkdwn',
        text: '*Slack Channel:* <#security-general>\n*Email:* security@roblox.com\n*Bug Bounty:* https://hackerone.com/roblox\n*On-Call (emergencies only):* Use PagerDuty → *Roblox Security On-Call*',
      },
    },
    { type: 'divider' },
    {
      type: 'section',
      text: {
        type: 'mrkdwn',
        text: ':clock1: *Response SLAs*\n• Critical: *15 minutes*\n• High: *2 hours*\n• Medium: *1 business day*\n• Low: *1 week*',
      },
    },
    {
      type: 'actions',
      elements: [
        {
          type: 'button',
          text: { type: 'plain_text', text: '🚨 Submit a Report' },
          style: 'danger',
          action_id: 'contact_open_report',
        },
      ],
    },
  ],
};

const FAQ_MESSAGE = {
  response_type: 'ephemeral',
  blocks: [
    {
      type: 'header',
      text: { type: 'plain_text', text: '❓ Security FAQ' },
    },
    {
      type: 'section',
      text: {
        type: 'mrkdwn',
        text: '*Q: I got a suspicious email. What do I do?*\nForward it to phishing@roblox.com and report it here with `/security report` → Phishing.',
      },
    },
    {
      type: 'section',
      text: {
        type: 'mrkdwn',
        text: '*Q: I accidentally clicked a phishing link. Help!*\nDisconnect from Wi-Fi, do NOT log into anything else, and immediately file a Critical report via `/security report`.',
      },
    },
    {
      type: 'section',
      text: {
        type: 'mrkdwn',
        text: '*Q: I found a vulnerability in Roblox products.*\nExternal vulnerabilities go to our <https://hackerone.com/roblox|HackerOne bug bounty>. Internal findings use `/security report` → Vulnerability Found.',
      },
    },
    {
      type: 'section',
      text: {
        type: 'mrkdwn',
        text: '*Q: I noticed unusual access in my account / a service.*\nReport immediately via `/security report` → Unauthorized Access. Include logs or screenshots if possible.',
      },
    },
    {
      type: 'section',
      text: {
        type: 'mrkdwn',
        text: '*Q: Can I report anonymously?*\nYes — the report modal has an anonymous option. Note: we cannot follow up with you if you submit anonymously.',
      },
    },
    {
      type: 'section',
      text: {
        type: 'mrkdwn',
        text: '*Q: How do I request a security review of my project?*\nPost in <#security-general> or email security@roblox.com with your timeline and project brief.',
      },
    },
    {
      type: 'actions',
      elements: [
        {
          type: 'button',
          text: { type: 'plain_text', text: '🚨 Submit a Report' },
          style: 'danger',
          action_id: 'faq_open_report',
        },
      ],
    },
  ],
};

const HELP_MESSAGE = {
  response_type: 'ephemeral',
  blocks: [
    {
      type: 'header',
      text: { type: 'plain_text', text: '🔐 Security Team App' },
    },
    {
      type: 'section',
      text: {
        type: 'mrkdwn',
        text: 'Use this app to reach the Roblox Security Team quickly and securely.\n\n*Commands:*\n• `/security report` — Submit a confidential security report\n• `/security contact` — View contact info and SLAs\n• `/security faq` — Frequently asked questions\n• `/security help` — Show this message',
      },
    },
    {
      type: 'actions',
      elements: [
        {
          type: 'button',
          text: { type: 'plain_text', text: '🚨 Report an Issue' },
          style: 'danger',
          action_id: 'help_open_report',
        },
      ],
    },
  ],
};

function registerCommands(app) {
  app.command('/security', async ({ command, ack, respond, client, logger }) => {
    await ack();

    const subcommand = (command.text || '').trim().toLowerCase().split(/\s+/)[0];

    if (subcommand === 'report') {
      try {
        await client.views.open(buildReportModal(command.trigger_id));
      } catch (err) {
        logger.error('Failed to open report modal', err);
        await respond({ response_type: 'ephemeral', text: ':x: Could not open the report form. Please try again.' });
      }
      return;
    }

    if (subcommand === 'contact') {
      await respond(CONTACT_MESSAGE);
      return;
    }

    if (subcommand === 'faq') {
      await respond(FAQ_MESSAGE);
      return;
    }

    await respond(HELP_MESSAGE);
  });
}

module.exports = { registerCommands, ISSUE_TYPE_LABELS, SEVERITY_LABELS };
