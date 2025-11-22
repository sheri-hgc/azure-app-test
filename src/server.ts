import Fastify, { FastifyReply, RouteGenericInterface, FastifyError, FastifyRequest } from "fastify";
import { fastifyMultipart } from "@fastify/multipart";
import { serializerCompiler, validatorCompiler } from "fastify-type-provider-zod";
import SupportRoutes from "./api/support/support.route";

var httpsOptions: any = {
    https: null,
};

export class Server {
    private static server = Fastify(httpsOptions);

    private static isInitialized = false;

    public static get() {
        return this.server;
    }

    public static async start() {
        const hostName = "localhost"
        const port = 3001;
        try {
            await this.server.listen({
                port: port,
                host: hostName as string,
            });

            console.log(`Server ready at ${hostName}:${port}`);
        } catch (e) {
            console.error(e);
            process.exit(1);
        }
    }

    public static async stop() {
        await this.server.close();
    }

    public static buildServer() {
        if (this.isInitialized) {
            return this.server;
        }
        this.isInitialized = true;
        Server.server.setValidatorCompiler(validatorCompiler);
        Server.server.setSerializerCompiler(serializerCompiler);

        this.server.register(fastifyMultipart, {
            attachFieldsToBody: true,
            limits: {
                fieldNameSize: 100, // Max field name size in bytes
                fieldSize: 10000000, // Max field value size in bytes
                fields: 10, // Max number of non-file fields
                fileSize: 10000000, // For multipart forms, the max file size in bytes
                files: 3, // Max number of file fields
                headerPairs: 2000, // Max number of header key=>value pairs
                parts: 1000, // For multipart forms, the max number of parts (fields + files)
            },
        });

        this.server.get("/healthcheck", async function () {
            return { status: "OK" };
        });

        this.server.route({
            method: "GET",
            url: "/",
            handler: (request, reply) => {
                console.log(request.query);
                reply.send({
                    hello: "TEST 2",
                });
            },
        });

        this.server.register(SupportRoutes, { prefix: "api/support" });

        return this.server;
    }
}
