import {
  pgTable,
  uuid,
  text,
  timestamp,
  integer,
  boolean,
  jsonb,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

// Users table
export const users = pgTable("users", {
  id: uuid("id").primaryKey().defaultRandom(),
  email: text("email").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  company: text("company"),
  role: text("role", { enum: ["admin", "editor"] })
    .notNull()
    .default("editor"),
  status: text("status", { enum: ["active", "inactive"] })
    .notNull()
    .default("active"),
  lastLogin: timestamp("last_login"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

// Audios table
export const audios = pgTable("audios", {
  id: uuid("id").primaryKey().defaultRandom(),
  title: text("title").notNull(),
  description: text("description"),
  fileUrl: text("file_url").notNull(),
  duration: integer("duration").notNull(), // in seconds
  language: text("language", { enum: ["ko", "en", "ja"] })
    .notNull()
    .default("ko"),
  tags: jsonb("tags").$type<string[]>(),
  ownerId: uuid("owner_id")
    .notNull()
    .references(() => users.id),
  status: text("status", { enum: ["uploaded", "processed", "error"] })
    .notNull()
    .default("uploaded"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

// Highlights table
export const highlights = pgTable("highlights", {
  id: uuid("id").primaryKey().defaultRandom(),
  audioId: uuid("audio_id")
    .notNull()
    .references(() => audios.id),
  startTime: integer("start_time").notNull(), // in seconds
  endTime: integer("end_time").notNull(), // in seconds
  transcript: text("transcript").notNull(),
  summary: text("summary"),
  status: text("status", { enum: ["auto_generated", "edited"] })
    .notNull()
    .default("auto_generated"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

// Images table
export const images = pgTable("images", {
  id: uuid("id").primaryKey().defaultRandom(),
  highlightId: uuid("highlight_id")
    .notNull()
    .references(() => highlights.id),
  imageUrl: text("image_url").notNull(),
  prompt: text("prompt"),
  modelUsed: text("model_used", {
    enum: ["dalle", "sd15", "gemini", "custom"],
  }),
  status: text("status", { enum: ["generated", "uploaded", "failed"] })
    .notNull()
    .default("generated"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

// Videos table
export const videos = pgTable("videos", {
  id: uuid("id").primaryKey().defaultRandom(),
  audioId: uuid("audio_id")
    .notNull()
    .references(() => audios.id),
  highlightId: uuid("highlight_id").references(() => highlights.id),
  thumbnailUrl: text("thumbnail_url"),
  videoUrl: text("video_url").notNull(),
  aspectRatio: text("aspect_ratio", { enum: ["9:16", "16:9", "1:1"] })
    .notNull()
    .default("9:16"),
  captionStyle: jsonb("caption_style").$type<{
    font: string;
    color: string;
    position: string;
    size: number;
  }>(),
  status: text("status", { enum: ["rendering", "completed", "failed"] })
    .notNull()
    .default("rendering"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

// Templates table
export const templates = pgTable("templates", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  description: text("description"),
  ownerId: uuid("owner_id")
    .notNull()
    .references(() => users.id),
  settings: jsonb("settings").$type<{
    captionStyle: any;
    backgroundStyle: any;
    audioSettings: any;
  }>(),
  isPublic: boolean("is_public").notNull().default(false),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

// Relations
export const usersRelations = relations(users, ({ many }) => ({
  audios: many(audios),
  templates: many(templates),
}));

export const audiosRelations = relations(audios, ({ one, many }) => ({
  owner: one(users, {
    fields: [audios.ownerId],
    references: [users.id],
  }),
  highlights: many(highlights),
  videos: many(videos),
}));

export const highlightsRelations = relations(highlights, ({ one, many }) => ({
  audio: one(audios, {
    fields: [highlights.audioId],
    references: [audios.id],
  }),
  images: many(images),
  videos: many(videos),
}));

export const imagesRelations = relations(images, ({ one }) => ({
  highlight: one(highlights, {
    fields: [images.highlightId],
    references: [highlights.id],
  }),
}));

export const videosRelations = relations(videos, ({ one }) => ({
  audio: one(audios, {
    fields: [videos.audioId],
    references: [audios.id],
  }),
  highlight: one(highlights, {
    fields: [videos.highlightId],
    references: [highlights.id],
  }),
}));

export const templatesRelations = relations(templates, ({ one }) => ({
  owner: one(users, {
    fields: [templates.ownerId],
    references: [users.id],
  }),
}));
