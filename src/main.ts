import fastifyCors from "@fastify/cors";
import { allowedOrigins } from "./config/allowList";
import { Server } from "./server";


const server = Server.buildServer();
server.register(fastifyCors, {
    origin: (origin, cb) => {
        // Allow requests with no origin (like curl or mobile apps)
        if (!origin || process.env.NODE_ENV !== "production") {
            cb(null, true);
            return;
        }
        const isAllowed = allowedOrigins.some(
            (allowed) => (typeof allowed === "string" ? origin === allowed : allowed.test(origin)), // regex match
        );

        if (isAllowed) {
            cb(null, true);
        } else {
            cb(new Error("Not allowed by CORS"), false);
        }
    },
    allowedHeaders: ["Content-Type", "Authorization", "X-Requested-With"],
});
console.log("hi");

async function main() {
    await Server.start();
}

// Entry point of the application
main().catch((e) => {
    console.error("error in main");
    console.error(e);
    throw new Error(e);
});