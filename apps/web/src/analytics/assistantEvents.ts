/** Browser research assistant events. Uses the window.pendo type declared in objectEvents.ts. */

export interface AssistantReplyMetadata {
  outcome: "reply" | "error";
  conversationLength: number;
  model?: string;
  assistantConfigured?: boolean;
  errorMessage?: string;
}

export function trackAssistantReplyReceived(metadata: AssistantReplyMetadata): void {
  try {
    window.pendo?.track("assistant_reply_received", { ...metadata });
  } catch {
    // Analytics must never break the assistant panel.
  }
}
