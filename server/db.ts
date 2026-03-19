import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// TODO: add feature queries here as your schema grows.

// Dashboard queries
import { desc, sql } from "drizzle-orm";
import { orders, customers, products, messageTemplates, broadcastMessages, payments, salesReports } from "../drizzle/schema";

export async function getDashboardStats() {
  const db = await getDb();
  if (!db) return null;

  try {
    const totalOrders = await db.select({ count: sql<number>`COUNT(*)` }).from(orders);
    const totalCustomers = await db.select({ count: sql<number>`COUNT(*)` }).from(customers);
    const totalRevenue = await db.select({ sum: sql<string>`SUM(totalAmount)` }).from(orders).where(eq(orders.status, 'delivered'));
    const todayOrders = await db.select({ count: sql<number>`COUNT(*)` }).from(orders).where(sql`DATE(createdAt) = CURDATE()`);

    return {
      totalOrders: totalOrders[0]?.count || 0,
      totalCustomers: totalCustomers[0]?.count || 0,
      totalRevenue: totalRevenue[0]?.sum || '0',
      todayOrders: todayOrders[0]?.count || 0,
    };
  } catch (error) {
    console.error("[Database] Failed to get dashboard stats:", error);
    return null;
  }
}

export async function getRecentOrders(limit = 10) {
  const db = await getDb();
  if (!db) return [];

  try {
    return await db.select().from(orders).orderBy(desc(orders.createdAt)).limit(limit);
  } catch (error) {
    console.error("[Database] Failed to get recent orders:", error);
    return [];
  }
}

export async function getAllCustomers() {
  const db = await getDb();
  if (!db) return [];

  try {
    return await db.select().from(customers).orderBy(desc(customers.createdAt));
  } catch (error) {
    console.error("[Database] Failed to get customers:", error);
    return [];
  }
}

export async function getAllProducts() {
  const db = await getDb();
  if (!db) return [];

  try {
    return await db.select().from(products).orderBy(desc(products.createdAt));
  } catch (error) {
    console.error("[Database] Failed to get products:", error);
    return [];
  }
}

export async function getMessageTemplates() {
  const db = await getDb();
  if (!db) return [];

  try {
    return await db.select().from(messageTemplates).orderBy(messageTemplates.type);
  } catch (error) {
    console.error("[Database] Failed to get message templates:", error);
    return [];
  }
}

export async function getBroadcastMessages() {
  const db = await getDb();
  if (!db) return [];

  try {
    return await db.select().from(broadcastMessages).orderBy(desc(broadcastMessages.createdAt));
  } catch (error) {
    console.error("[Database] Failed to get broadcast messages:", error);
    return [];
  }
}

export async function getPaymentTracking() {
  const db = await getDb();
  if (!db) return [];

  try {
    return await db.select().from(payments).orderBy(desc(payments.createdAt));
  } catch (error) {
    console.error("[Database] Failed to get payments:", error);
    return [];
  }
}

export async function getSalesReports() {
  const db = await getDb();
  if (!db) return [];

  try {
    return await db.select().from(salesReports).orderBy(desc(salesReports.date)).limit(30);
  } catch (error) {
    console.error("[Database] Failed to get sales reports:", error);
    return [];
  }
}
