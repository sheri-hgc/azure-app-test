import { FastifyInstance, FastifyReply, FastifyRequest } from "fastify";
import { ContactUsInput, ContactUsInputSchema, ContactUsResponseSchema } from "./support.schema";
import { ZodTypeProvider } from "fastify-type-provider-zod";
import { verifyBase64IsImage } from "./support.service";

async function SupportRoutes(server: FastifyInstance) {
    server.withTypeProvider<ZodTypeProvider>().post("/test-upload", {
        schema: {
            consumes: ['multipart/form-data'],
            body: ContactUsInputSchema
        }
    }, async function (request, reply) {
        //const uploadValue = await (request.body as any).upload.toBuffer(); // access files
        //const fooValue = req.body.foo.value; // other fields
        console.log("BODY:");
        //console.log(body);
        console.log(request.body)
        return reply.code(200).send({
            message: "ok",
            body: {...request.body, 
                file1: request.body.file1 ? request.body.file1.filename : undefined,
                file2: request.body.file2 ? request.body.file2.filename : undefined,
                file3: request.body.file3 ? request.body.file3.filename : undefined
            }
        });
    });
}

export default SupportRoutes;
