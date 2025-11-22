import { FastifyInstance, FastifyReply, FastifyRequest } from "fastify";
import { ContactUsInput, ContactUsInputSchema, ContactUsResponseSchema } from "./support.schema";
import { ZodTypeProvider } from "fastify-type-provider-zod";
import { verifyBase64IsImage } from "./support.service";
import { MultipartFile } from "@fastify/multipart";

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
        const attachments: { b64: string; filename: string; mimetype: string }[] = []
        for (let i = 1; i <= 3; ++i) {
            const fileKey = `file${i}` as keyof typeof request.body;
            if (request.body[fileKey]) {
                const multipartFile = request.body[fileKey]! as MultipartFile;
                const buff = await multipartFile.toBuffer();
                attachments.push({
                    b64: buff.toString("base64"),
                    filename: multipartFile.filename,
                    mimetype: multipartFile.mimetype
                });
            }
        }
        console.log(attachments);
        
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
