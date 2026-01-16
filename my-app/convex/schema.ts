// import { clerk } from '@convex-dev/auth/providers/clerk';
// import {defineSchema, defineTable} from "convex/server";
// import {v} from "convex/values";

// export default defineSchema({
//     users: defineTable({
//         email: v.string(),
//         passwordHash: v.string(),
//         createdAt: v.number(),
//     }).index("byEmail", ["email"]),
// })


import {defineSchema, defineTable} from "convex/server";
import {v} from "convex/values";

export default defineSchema ({
    users: defineTable({
        clerkUserId: v.string(),
        email: v.string(),
        createdAt: v.number(),
    }).index("byClerkUserId", ["clerkUserId"]),
})