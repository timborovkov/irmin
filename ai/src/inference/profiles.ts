import type { ModelProfile, ModelRole } from './types';

/** OpenRouter id for Claude Sonnet 5.5 (Anthropic API: `claude-sonnet-5-5`). */
export const BASELINE_MODEL = 'anthropic/claude-sonnet-5.5';

/**
 * Reviewed provider list prices in USD per 1M tokens (input / output).
 * Customer billing stays request-based in Core; runtime cost still comes from
 * OpenRouter generation metadata. These figures document expected list rates for
 * the switched OpenRouter ids and for eval planning.
 */
export const MODEL_LIST_PRICING = {
  'anthropic/claude-sonnet-5.5': { inputPerMillion: 2, outputPerMillion: 10 },
  'anthropic/claude-haiku-5.5': { inputPerMillion: 0.1, outputPerMillion: 0.5 },
  'anthropic/claude-opus-5.5': { inputPerMillion: 4, outputPerMillion: 20 },
  'openai/gpt-6.2-sol': { inputPerMillion: 2, outputPerMillion: 10 },
} as const;

export const REVIEWED_ZDR_PROVIDER_CONFIGS = [
  {
    name: 'Anthropic',
    operator: 'Anthropic PBC',
    zdrEvidence: 'https://openrouter.ai/docs/features/zdr',
    reviewedAt: '2026-08-15',
    capabilities: ['tools', 'structured_output', 'reasoning', 'streaming'],
    rollbackOwner: 'AI runtime on-call',
  },
  {
    name: 'OpenAI',
    operator: 'OpenAI, L.L.C.',
    zdrEvidence: 'https://openrouter.ai/docs/features/zdr',
    reviewedAt: '2026-08-15',
    capabilities: ['tools', 'structured_output', 'reasoning', 'streaming'],
    rollbackOwner: 'AI runtime on-call',
  },
  {
    // OpenRouter's provider-routing API and ZDR endpoint catalog identify
    // this provider as "Google". Keep this exact external identity in sync.
    name: 'Google',
    operator: 'Google LLC',
    zdrEvidence: 'https://openrouter.ai/docs/features/zdr',
    reviewedAt: '2026-08-15',
    capabilities: ['tools', 'structured_output', 'reasoning', 'streaming'],
    rollbackOwner: 'AI runtime on-call',
  },
] as const;

export const REVIEWED_ZDR_PROVIDERS = REVIEWED_ZDR_PROVIDER_CONFIGS.map(
  ({ name }) => name
);

const assistantCapabilities = {
  tools: true,
  structuredOutput: true,
  reasoning: true,
  contextSize: 200_000,
};

const specialistCapabilities = {
  tools: true,
  structuredOutput: true,
  reasoning: true,
  contextSize: 128_000,
};

const cheapCapabilities = {
  tools: false,
  structuredOutput: true,
  reasoning: false,
  contextSize: 128_000,
};

export const MODEL_PROFILE: ModelProfile = {
  id: 'irmin-balanced',
  version: '2026-12-14.1',
  providerAllowlist: REVIEWED_ZDR_PROVIDERS,
  privacy: { zdrRequired: true, dataCollection: 'deny' },
  roles: {
    assistant: {
      primaryModel: BASELINE_MODEL,
      fallbackModels: [],
      capabilities: assistantCapabilities,
      maxInputTokens: 64_000,
      maxOutputTokens: 16_000,
      timeoutMs: 300_000,
    },
    query: {
      primaryModel: BASELINE_MODEL,
      fallbackModels: [],
      capabilities: specialistCapabilities,
      maxInputTokens: 96_000,
      maxOutputTokens: 16_000,
      timeoutMs: 300_000,
    },
    scripting: {
      primaryModel: BASELINE_MODEL,
      fallbackModels: [],
      capabilities: specialistCapabilities,
      maxInputTokens: 96_000,
      maxOutputTokens: 16_000,
      timeoutMs: 300_000,
    },
    tool_selector: {
      primaryModel: BASELINE_MODEL,
      fallbackModels: [],
      capabilities: { ...cheapCapabilities, tools: true },
      maxInputTokens: 32_000,
      maxOutputTokens: 2_000,
      timeoutMs: 60_000,
    },
    summarizer: {
      primaryModel: BASELINE_MODEL,
      fallbackModels: [],
      capabilities: cheapCapabilities,
      maxInputTokens: 48_000,
      maxOutputTokens: 4_000,
      timeoutMs: 60_000,
    },
    title: {
      primaryModel: BASELINE_MODEL,
      fallbackModels: [],
      capabilities: cheapCapabilities,
      maxInputTokens: 8_000,
      maxOutputTokens: 128,
      timeoutMs: 30_000,
    },
    hyde: {
      primaryModel: BASELINE_MODEL,
      fallbackModels: [],
      capabilities: cheapCapabilities,
      maxInputTokens: 16_000,
      maxOutputTokens: 2_000,
      timeoutMs: 60_000,
    },
  },
};

export const EVALUATION_CANDIDATES: Readonly<
  Record<ModelRole, readonly string[]>
> = {
  assistant: [
    'openai/gpt-5.6-terra',
    'anthropic/claude-opus-5.5',
    'anthropic/claude-sonnet-5.5',
    'google/gemini-3.7-flash',
  ],
  query: [
    'openai/gpt-6.2-sol',
    'openai/gpt-5.6-terra',
    'anthropic/claude-opus-5.5',
    'anthropic/claude-sonnet-5.5',
  ],
  scripting: [
    'openai/gpt-6.2-sol',
    'openai/gpt-5.6-terra',
    'anthropic/claude-opus-5.5',
    'anthropic/claude-sonnet-5.5',
  ],
  tool_selector: [
    'openai/gpt-5.6-luna',
    'google/gemini-3.7-flash',
    'anthropic/claude-haiku-5.5',
  ],
  summarizer: [
    'openai/gpt-5.6-luna',
    'google/gemini-3.7-flash',
    'anthropic/claude-haiku-5.5',
  ],
  title: [
    'openai/gpt-5.6-luna',
    'google/gemini-3.7-flash',
    'anthropic/claude-haiku-5.5',
  ],
  hyde: [
    'openai/gpt-5.6-luna',
    'google/gemini-3.7-flash',
    'anthropic/claude-haiku-5.5',
  ],
};

/** Reject profile models that have not entered the reviewed evaluation matrix. */
export function assertReviewedModelProfile(profile: ModelProfile): void {
  for (const [role, roleProfile] of Object.entries(profile.roles) as Array<
    [ModelRole, ModelProfile['roles'][ModelRole]]
  >) {
    const approved = new Set([BASELINE_MODEL, ...EVALUATION_CANDIDATES[role]]);
    const configured = [
      roleProfile.primaryModel,
      ...roleProfile.fallbackModels,
    ];
    const unreviewed = configured.filter((model) => !approved.has(model));
    if (unreviewed.length) {
      throw new Error(
        `Model profile role ${role} contains unreviewed models: ${unreviewed.join(', ')}`
      );
    }
    if (new Set(configured).size !== configured.length) {
      throw new Error(`Model profile role ${role} contains duplicate models`);
    }
  }
}
