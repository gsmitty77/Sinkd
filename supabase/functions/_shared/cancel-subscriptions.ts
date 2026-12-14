export class SubscriptionCancelError extends Error {
  constructor() {
    super("Could not cancel the Stripe subscription.");
    this.name = "SubscriptionCancelError";
  }
}

const finishedStatuses = new Set(["canceled", "incomplete_expired"]);

export type CancelableStripe = {
  subscriptions: {
    retrieve(id: string): Promise<{ status?: string | null }>;
    cancel(id: string): Promise<unknown>;
  };
};

function errorCode(error: unknown) {
  if (!error || typeof error !== "object") return "";
  const code = (error as { code?: unknown }).code;
  return typeof code === "string" ? code : "";
}

function isMissingSubscription(error: unknown) {
  return errorCode(error) === "resource_missing";
}

export async function cancelSubscriptionsBeforeAccountDeletion(stripe: CancelableStripe, subscriptionIds: string[]) {
  const uniqueIds = [...new Set(subscriptionIds.map((id) => id.trim()).filter(Boolean))];
  for (const subscriptionId of uniqueIds) {
    await cancelSubscription(stripe, subscriptionId);
  }
}

async function cancelSubscription(stripe: CancelableStripe, subscriptionId: string) {
  let status = "";
  try {
    const subscription = await stripe.subscriptions.retrieve(subscriptionId);
    status = subscription.status || "";
  } catch (error) {
    if (isMissingSubscription(error)) return;
    console.error("Stripe subscription lookup failed", subscriptionId, error instanceof Error ? error.message : "unknown");
    throw new SubscriptionCancelError();
  }

  if (finishedStatuses.has(status)) return;

  try {
    await stripe.subscriptions.cancel(subscriptionId);
  } catch (error) {
    if (isMissingSubscription(error)) return;
    try {
      const latest = await stripe.subscriptions.retrieve(subscriptionId);
      if (finishedStatuses.has(latest.status || "")) return;
    } catch (retrieveError) {
      if (isMissingSubscription(retrieveError)) return;
    }
    console.error("Stripe subscription cancel failed", subscriptionId, error instanceof Error ? error.message : "unknown");
    throw new SubscriptionCancelError();
  }
}
