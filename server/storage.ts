import { type Quote, type InsertQuote } from "@shared/schema";
import { db } from "./db";
import { quotes } from "@shared/schema";
import { desc } from "drizzle-orm";

export interface IStorage {
  getAllQuotes(): Promise<Quote[]>;
  createQuote(quote: InsertQuote): Promise<Quote>;
}

export class DbStorage implements IStorage {
  async getAllQuotes(): Promise<Quote[]> {
    return db.select().from(quotes).orderBy(desc(quotes.createdAt));
  }

  async createQuote(insertQuote: InsertQuote): Promise<Quote> {
    const [quote] = await db.insert(quotes).values(insertQuote).returning();
    return quote;
  }
}

export const storage = new DbStorage();
