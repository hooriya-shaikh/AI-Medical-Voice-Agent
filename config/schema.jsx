import { number } from "motion";
import { integer, pgTable, varchar, text } from "drizzle-orm/pg-core";

// Your existing usersTable
export const usersTable = pgTable("users", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  name: varchar({ length: 255 }).notNull(),
  email: varchar({ length: 255 }).notNull().unique(),
  credits: integer()
});

// ✅ Add this new SessionChatTable:
// export const SessionChatTable = pgTable("session-chat", {
//   sessionId: varchar({ length: 255 }).notNull(),
//   userId: varchar({ length: 255 }).notNull(),
//   message: text().notNull(),
//   createdAt: varchar({ length: 255 }).notNull(), // Or use timestamp if supported
// });

export const SessionChatTable = pgTable("session-chat", {
  sessionId: varchar({ length: 255 }).notNull(),
  userId: varchar({ length: 255 }).notNull(),
  message: text().notNull(),
  createdAt: varchar({ length: 255 }).notNull(), // Or use timestamp if supported
});
