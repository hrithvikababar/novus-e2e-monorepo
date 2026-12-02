/** Browser Pendo Track Events for the admin portal. */

declare global {
  interface Window {
    pendo?: {
      track: (eventName: string, metadata?: Record<string, string | boolean | number>) => void;
    };
  }
}

export interface MemberAccessMetadata {
  memberId: string;
  changeType: "role_changed" | "deactivated" | "reactivated";
  previousRole: string;
  newRole: string;
  active: boolean;
}

export interface BillingSubscriptionMetadata {
  plan: string;
  previousPlan: string;
  seats: number;
  previousSeats: number;
  organizationId?: string;
}

function track(eventName: string, metadata: Record<string, string | boolean | number>): void {
  try {
    window.pendo?.track(eventName, metadata);
  } catch {
    // Analytics must never break the admin portal.
  }
}

export function trackMemberAccessUpdated(metadata: MemberAccessMetadata): void {
  track("member_access_updated", { ...metadata });
}

export function trackBillingSubscriptionUpdated(metadata: BillingSubscriptionMetadata): void {
  const { organizationId, ...rest } = metadata;
  track("billing_subscription_updated", organizationId ? { ...rest, organizationId } : rest);
}
