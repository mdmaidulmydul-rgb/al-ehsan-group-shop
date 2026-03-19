import { describe, expect, it } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

type AuthenticatedUser = NonNullable<TrpcContext["user"]>;

function createAuthContext(): { ctx: TrpcContext } {
  const user: AuthenticatedUser = {
    id: 1,
    openId: "test-user",
    email: "test@example.com",
    name: "Test User",
    loginMethod: "manus",
    role: "admin",
    createdAt: new Date(),
    updatedAt: new Date(),
    lastSignedIn: new Date(),
  };

  const ctx: TrpcContext = {
    user,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {} as TrpcContext["res"],
  };

  return { ctx };
}

describe("dashboard routes", () => {
  it("should fetch dashboard stats", async () => {
    const { ctx } = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    const stats = await caller.dashboard.stats();

    expect(stats).toBeDefined();
    expect(stats).toHaveProperty("totalOrders");
    expect(stats).toHaveProperty("totalCustomers");
    expect(stats).toHaveProperty("totalRevenue");
    expect(stats).toHaveProperty("todayOrders");
    expect(typeof stats.totalOrders).toBe("number");
    expect(typeof stats.totalCustomers).toBe("number");
  });

  it("should fetch recent orders", async () => {
    const { ctx } = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    const orders = await caller.dashboard.orders.recent();

    expect(Array.isArray(orders)).toBe(true);
  });

  it("should fetch customer list", async () => {
    const { ctx } = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    const customers = await caller.dashboard.customers.list();

    expect(Array.isArray(customers)).toBe(true);
  });

  it("should fetch product list", async () => {
    const { ctx } = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    const products = await caller.dashboard.products.list();

    expect(Array.isArray(products)).toBe(true);
  });

  it("should fetch message templates", async () => {
    const { ctx } = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    const templates = await caller.dashboard.messages.templates();

    expect(Array.isArray(templates)).toBe(true);
  });

  it("should fetch broadcast messages", async () => {
    const { ctx } = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    const broadcasts = await caller.dashboard.messages.broadcasts();

    expect(Array.isArray(broadcasts)).toBe(true);
  });

  it("should fetch payment tracking", async () => {
    const { ctx } = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    const payments = await caller.dashboard.payments.tracking();

    expect(Array.isArray(payments)).toBe(true);
  });

  it("should fetch sales reports", async () => {
    const { ctx } = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    const reports = await caller.dashboard.sales.reports();

    expect(Array.isArray(reports)).toBe(true);
  });
});
