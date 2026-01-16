import { mutation, query } from "./_generated/server";

export const getOrCreateUser = mutation({
  args: {},
  async handler(ctx) {
    const identity = await ctx.auth.getUserIdentity();

    console.log("Identity:", identity);

    if (!identity) {
      throw new Error("Not authenticated");
    }

    const clerkUserId = identity.subject;
    const email = identity.email ?? "";

    const existing = await ctx.db
      .query("users")
      .filter(q => q.eq(q.field("clerkUserId"), clerkUserId))
      .first();

    if (existing) return existing;

    return await ctx.db.insert("users", {
      clerkUserId,
      email,
      createdAt: Date.now(),
    });
  },
});
