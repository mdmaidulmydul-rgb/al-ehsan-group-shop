import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { getDashboardStats, getRecentOrders, getAllCustomers, getAllProducts, getMessageTemplates, getBroadcastMessages, getPaymentTracking, getSalesReports } from "./db";

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  dashboard: router({
    stats: publicProcedure.query(async () => {
      return await getDashboardStats();
    }),
    
    orders: router({
      recent: publicProcedure.query(async () => {
        return await getRecentOrders(10);
      }),
    }),

    customers: router({
      list: publicProcedure.query(async () => {
        return await getAllCustomers();
      }),
    }),

    products: router({
      list: publicProcedure.query(async () => {
        return await getAllProducts();
      }),
    }),

    messages: router({
      templates: publicProcedure.query(async () => {
        return await getMessageTemplates();
      }),
      
      broadcasts: publicProcedure.query(async () => {
        return await getBroadcastMessages();
      }),
    }),

    payments: router({
      tracking: publicProcedure.query(async () => {
        return await getPaymentTracking();
      }),
    }),

    sales: router({
      reports: publicProcedure.query(async () => {
        return await getSalesReports();
      }),
    }),
  })
});

export type AppRouter = typeof appRouter;
