import type { IncomingMessage, ServerResponse } from 'node:http'

type RsvpEnvironment = NodeJS.ProcessEnv & {
  RSVP_APPS_SCRIPT_URL?: string
  RSVP_PROXY_SECRET?: string
  RSVP_SUBMISSION_MODE?: 'demo' | 'integration' | 'live'
  RSVP_EVENT_MAP_JSON?: string
}

export function handleRsvp(
  request: IncomingMessage,
  response: ServerResponse,
  environment?: RsvpEnvironment,
  fetchImpl?: typeof fetch,
): Promise<void>

declare function handler(request: IncomingMessage, response: ServerResponse): Promise<void>
export default handler
