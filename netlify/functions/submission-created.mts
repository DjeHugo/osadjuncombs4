import { db } from "../../db/index.js";
import { leadAnswers } from "../../db/schema.js";

interface SubmissionPayload {
  id?: string;
  form_name?: string;
  created_at?: string;
  data?: Record<string, unknown>;
}

const stringValue = (value: unknown) => (typeof value === "string" ? value : "");

export default async (request: Request, context: { requestId: string }) => {
  if (request.method !== "POST") {
    return new Response("Method not allowed", { status: 405 });
  }

  const body = (await request.json()) as { payload?: SubmissionPayload };
  const payload = body.payload;

  if (!payload || payload.form_name !== "leads" || !payload.data) {
    return new Response("Ignored", { status: 200 });
  }

  const submittedAt = payload.created_at ? new Date(payload.created_at) : new Date();
  const validSubmittedAt = Number.isNaN(submittedAt.getTime()) ? new Date() : submittedAt;

  await db
    .insert(leadAnswers)
    .values({
      submissionId: payload.id || context.requestId,
      name: stringValue(payload.data.name),
      email: stringValue(payload.data.email),
      phone: stringValue(payload.data.phone),
      source: stringValue(payload.data.source),
      age: stringValue(payload.data.age),
      gender: stringValue(payload.data.gender),
      hairType: stringValue(payload.data.hair_type),
      growthDesire: stringValue(payload.data.growth_desire),
      prescribedProduct: stringValue(payload.data.prescribed_product),
      answers: stringValue(payload.data.answers),
      submittedAt: validSubmittedAt,
    })
    .onConflictDoNothing({ target: leadAnswers.submissionId });

  return new Response("Stored", { status: 200 });
};
