/** Pendo Track Agent events for the research assistant panel. */

export type AgentEventType = "prompt" | "agent_response" | "user_reaction";

export interface AgentEventMetadata {
  agentId: string;
  conversationId: string;
  messageId: string;
  content: string;
  modelUsed?: string;
  suggestedPrompt?: boolean;
  toolsUsed?: string[];
  fileUploaded?: boolean;
}

export const RESEARCH_ASSISTANT_AGENT_ID = "AmUhB_YjkaSeaJbOj-V5MDN_Ano";

export function trackResearchAssistantEvent(
  eventType: AgentEventType,
  metadata: Omit<AgentEventMetadata, "agentId">
): void {
  window.pendo?.trackAgent?.(eventType, { agentId: RESEARCH_ASSISTANT_AGENT_ID, ...metadata });
}
