import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const getUserByClerkUserId = query({
  args: { userId: v.string() },
  handler: async (ctx, { userId }) => {
    if (!userId) return null;

    return await ctx.db
      .query("users")
      .withIndex("by_userId", (q) => q.eq("userId", userId))
      .first();
  },
});

//   create or update user (sync from clerk)
export const upsertUser = mutation({
  args: {
    userId: v.string(), // Clerk user ID
    name: v.string(),
    email: v.string(),
    imageUrl: v.string(),
  },

  handler: async (ctx, { userId, name, email, imageUrl }) => {
    // Look for an existing user in Convex
    const existingUser = await ctx.db
      .query("users")
      .withIndex("by_userId", (q) => q.eq("userId", userId))
      .first();

    if (existingUser) {
      // Update existing user
      await ctx.db.patch(existingUser._id, {
        name,
        email,
        imageUrl,
      });
      return existingUser._id;
    }

    return await ctx.db.insert("users", { userId, name, email, imageUrl });
  },
});

export const searchUsers = query({
  args: { searchTerm: v.string() },

  handler: async (ctx, { searchTerm }) => {
    if (!searchTerm.trim()) return [];
    const normalizedSearch = searchTerm.toLowerCase().trim();

    // Get all users and filter them by name or email containing the search term
    const allUsers = await ctx.db.query("users").collect();

    return allUsers
      .filter(
        (user) =>
          user.name.toLowerCase().includes(normalizedSearch) ||
          user.email.toLowerCase().includes(normalizedSearch)
      )
      .slice(0, 20); //    Limit to 20 results for performance
  },
});
