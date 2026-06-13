'use strict';

function buildHomeTab() {
  return {
    type: 'home',
    blocks: [
      {
        type: 'header',
        text: { type: 'plain_text', text: '🔐 Roblox Security Team' },
      },
      {
        type: 'section',
        text: {
          type: 'mrkdwn',
          text: 'Welcome to the Security Team app. Use this app to report security issues, ask questions, or reach the security team quickly.',
        },
      },
      { type: 'divider' },
      {
        type: 'section',
        text: { type: 'mrkdwn', text: '*Quick Actions*' },
      },
      {
        type: 'actions',
        elements: [
          {
            type: 'button',
            text: { type: 'plain_text', text: '🚨 Report an Issue' },
            style: 'danger',
            action_id: 'home_open_report',
          },
          {
            type: 'button',
            text: { type: 'plain_text', text: '📋 View FAQ' },
            action_id: 'home_show_faq',
          },
          {
            type: 'button',
            text: { type: 'plain_text', text: '📬 Contact Info' },
            action_id: 'home_show_contact',
          },
        ],
      },
      { type: 'divider' },
      {
        type: 'section',
        text: {
          type: 'mrkdwn',
          text: '*Available Commands*\n`/security report` — Submit a security report\n`/security contact` — Security team contact info\n`/security faq` — Frequently asked questions\n`/security` — Show this help',
        },
      },
      { type: 'divider' },
      {
        type: 'context',
        elements: [
          {
            type: 'mrkdwn',
            text: ':lock: All reports are confidential. For emergencies, use `/security report` with *Critical* severity or page the on-call engineer directly.',
          },
        ],
      },
    ],
  };
}

module.exports = { buildHomeTab };
