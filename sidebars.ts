import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  docsSidebar: [
    'intro',
    {
      type: 'category',
      label: 'Getting Started',
      collapsed: false,
      items: [
        'getting-started/quickstart',
        'getting-started/creating-account',
        'getting-started/first-automation',
        'getting-started/core-concepts',
        'getting-started/platform-overview',
      ],
    },
    {
      type: 'category',
      label: 'Workflow Builder',
      items: [
        'workflow-builder/overview',
        'workflow-builder/flow-builder',
        'workflow-builder/workflow-builder-n8n',
        'workflow-builder/triggers',
        'workflow-builder/actions',
        'workflow-builder/branches-loops',
        'workflow-builder/error-handling',
        'workflow-builder/testing-debugging',
        'workflow-builder/versioning',
      ],
    },
    {
      type: 'category',
      label: 'AI Studio',
      items: [
        'ai-studio/overview',
        'ai-studio/creating-agents',
        'ai-studio/models-providers',
        'ai-studio/prompt-engineering',
        'ai-studio/tools-functions',
        'ai-studio/conversation-memory',
        'ai-studio/deploying-agents',
      ],
    },
    {
      type: 'category',
      label: 'Integrations',
      items: [
        'integrations/overview',
        'integrations/connecting-apps',
        'integrations/oauth-connections',
        'integrations/api-keys',
        'integrations/webhooks',
        'integrations/custom-http',
        'integrations/popular-integrations',
      ],
    },
    {
      type: 'category',
      label: 'API Reference',
      items: [
        'api/overview',
        'api/authentication',
        'api/flows',
        'api/flow-runs',
        'api/connections',
        'api/pieces',
        'api/webhooks',
        'api/rate-limits',
        'api/errors',
      ],
    },
    {
      type: 'category',
      label: 'Embedding SDK',
      items: [
        'sdk/overview',
        'sdk/installation',
        'sdk/configuration',
        'sdk/authentication',
        'sdk/white-label',
        'sdk/events-api',
        'sdk/examples',
      ],
    },
    {
      type: 'category',
      label: 'Tables',
      items: [
        'tables/overview',
        'tables/creating-tables',
        'tables/column-types',
        'tables/querying-data',
        'tables/using-in-flows',
      ],
    },
    {
      type: 'category',
      label: 'Observability',
      items: [
        'observability/overview',
        'observability/run-history',
        'observability/logs',
        'observability/metrics-dashboard',
        'observability/alerts',
      ],
    },
    {
      type: 'category',
      label: 'Marketplace',
      items: [
        'marketplace/overview',
        'marketplace/browsing-templates',
        'marketplace/installing-templates',
        'marketplace/publishing-templates',
        'marketplace/creator-earnings',
      ],
    },
    {
      type: 'category',
      label: 'Administration',
      items: [
        'administration/overview',
        'administration/users-roles',
        'administration/projects',
        'administration/sso-saml',
        'administration/audit-logs',
        'administration/billing-plans',
        'administration/security',
      ],
    },
  ],
};

export default sidebars;
