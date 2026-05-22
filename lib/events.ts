import { prisma } from "@/lib/db";

export type MockEventType = "catalog" | "inventory" | "order" | "fulfillment" | "return" | "settlement";

export async function publishEvent(input: {
  type: MockEventType;
  source: string;
  target: string;
  status: string;
  message: string;
  payload?: unknown;
}) {
  return prisma.syncEvent.create({
    data: {
      type: input.type,
      source: input.source,
      target: input.target,
      status: input.status,
      message: input.message,
      payload: input.payload ? JSON.stringify(input.payload) : undefined
    }
  });
}

export async function audit(actor: string, action: string, entity: string, entityId: string, message: string) {
  return prisma.auditLog.create({ data: { actor, action, entity, entityId, message } });
}
