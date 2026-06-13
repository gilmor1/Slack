'use strict';

function buildReportModal(triggerId) {
  return {
    trigger_id: triggerId,
    view: {
      type: 'modal',
      callback_id: 'security_report_submit',
      title: { type: 'plain_text', text: 'Report Security Issue' },
      submit: { type: 'plain_text', text: 'Submit Report' },
      close: { type: 'plain_text', text: 'Cancel' },
      blocks: [
        {
          type: 'section',
          text: {
            type: 'mrkdwn',
            text: ':shield: *Submit a confidential security report.* The security team will review it promptly.',
          },
        },
        { type: 'divider' },
        {
          type: 'input',
          block_id: 'issue_type',
          label: { type: 'plain_text', text: 'Issue Type' },
          element: {
            type: 'static_select',
            action_id: 'issue_type_select',
            placeholder: { type: 'plain_text', text: 'Select a category' },
            options: [
              { text: { type: 'plain_text', text: 'Phishing / Social Engineering' }, value: 'phishing' },
              { text: { type: 'plain_text', text: 'Data Breach / Leak' }, value: 'data_breach' },
              { text: { type: 'plain_text', text: 'Unauthorized Access' }, value: 'unauthorized_access' },
              { text: { type: 'plain_text', text: 'Vulnerability Found' }, value: 'vulnerability' },
              { text: { type: 'plain_text', text: 'Suspicious Activity' }, value: 'suspicious_activity' },
              { text: { type: 'plain_text', text: 'Malware / Ransomware' }, value: 'malware' },
              { text: { type: 'plain_text', text: 'Other' }, value: 'other' },
            ],
          },
        },
        {
          type: 'input',
          block_id: 'severity',
          label: { type: 'plain_text', text: 'Severity' },
          hint: {
            type: 'plain_text',
            text: 'Critical = active breach / data loss. High = imminent risk. Medium = exploitable but contained. Low = best-practice gap.',
          },
          element: {
            type: 'static_select',
            action_id: 'severity_select',
            placeholder: { type: 'plain_text', text: 'Select severity' },
            options: [
              { text: { type: 'plain_text', text: '🔴 Critical — Active incident, immediate action required' }, value: 'critical' },
              { text: { type: 'plain_text', text: '🟠 High — Significant risk, needs urgent attention' }, value: 'high' },
              { text: { type: 'plain_text', text: '🟡 Medium — Moderate risk, address soon' }, value: 'medium' },
              { text: { type: 'plain_text', text: '🟢 Low — Minor issue, no immediate danger' }, value: 'low' },
            ],
          },
        },
        {
          type: 'input',
          block_id: 'description',
          label: { type: 'plain_text', text: 'Description' },
          hint: { type: 'plain_text', text: 'What happened? When? Include as many details as possible.' },
          element: {
            type: 'plain_text_input',
            action_id: 'description_input',
            multiline: true,
            min_length: 20,
            placeholder: {
              type: 'plain_text',
              text: 'Describe the issue in detail...',
            },
          },
        },
        {
          type: 'input',
          block_id: 'affected_systems',
          optional: true,
          label: { type: 'plain_text', text: 'Affected Systems / Services' },
          hint: { type: 'plain_text', text: 'e.g. Roblox website, internal tool name, AWS account, specific service' },
          element: {
            type: 'plain_text_input',
            action_id: 'affected_systems_input',
            placeholder: { type: 'plain_text', text: 'List affected systems (optional)' },
          },
        },
        {
          type: 'input',
          block_id: 'evidence',
          optional: true,
          label: { type: 'plain_text', text: 'Evidence / Links' },
          hint: { type: 'plain_text', text: 'Paste links, log snippets, screenshot URLs, or any supporting details.' },
          element: {
            type: 'plain_text_input',
            action_id: 'evidence_input',
            multiline: true,
            placeholder: { type: 'plain_text', text: 'Links, logs, or evidence (optional)' },
          },
        },
        {
          type: 'input',
          block_id: 'anonymous',
          optional: true,
          label: { type: 'plain_text', text: 'Submit Anonymously?' },
          hint: { type: 'plain_text', text: 'Check this to hide your identity from the security channel post.' },
          element: {
            type: 'checkboxes',
            action_id: 'anonymous_check',
            options: [
              {
                text: { type: 'plain_text', text: 'Yes, submit anonymously' },
                value: 'anonymous',
              },
            ],
          },
        },
      ],
    },
  };
}

module.exports = { buildReportModal };
