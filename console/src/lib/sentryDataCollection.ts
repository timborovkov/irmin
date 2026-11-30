/**
 * Restrictive `dataCollection` baseline for Sentry SDK v11.
 *
 * In v10, `sendDefaultPii: false` (the previous default when unset) kept
 * cookies, bodies, user IP, GenAI I/O, DB query data, and queues off the wire.
 * v11 defaults are more permissive, so we pin the v10 posture explicitly.
 *
 * @see https://github.com/getsentry/sentry-javascript/blob/develop/MIGRATION.md
 */
export const restrictiveDataCollection = {
  userInfo: false,
  cookies: false,
  httpHeaders: {
    request: { deny: ['forwarded', '-ip', 'remote-', 'via', '-user'] },
    response: { deny: ['forwarded', '-ip', 'remote-', 'via', '-user'] },
  },
  httpBodies: [],
  urlQueryParams: { deny: ['forwarded', '-ip', 'remote-', 'via', '-user'] },
  genAI: { inputs: false, outputs: false },
  databaseQueryData: false,
  queues: false,
  graphQL: { document: false, variables: false },
};
