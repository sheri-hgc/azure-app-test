import { MultipartFile, MultipartValue } from "@fastify/multipart";
import { z } from "zod";

z.preprocess(
          (file) => (file as MultipartValue).value,
          z.string() 
        )
const MAX_FILE_SIZE = 3300000;
// ---- ContactUs ----
export const ContactUsInputSchema = z.object({
    name: z.preprocess(
          (file) => (file as MultipartValue).value,
          z.string() 
    ),
    email: z.preprocess(
          (file) => (file as MultipartValue).value,
          z.string().email() 
        ),
    companyName: z.preprocess(
          (file) => (file as MultipartValue).value,
          z.string()
        ),
    instanceName: z.preprocess(
          (file) => (file as MultipartValue).value,
          z.string().min(1) 
        ),
    scanIDs: z.preprocess(
          (file) => (file as MultipartValue).value,
          z.string()
        ).optional() ,
    language: z.preprocess(
          (file) => (file as MultipartValue).value,
          z.enum(["en", "fr"])
        ),
    inquiryType: z.preprocess(
          (file) => (file as MultipartValue).value,
          z.enum(["scan_issue", "business_inquiry", "feedback", "other"])
        ),
    message: z.preprocess(
          (file) => (file as MultipartValue).value,
          z.string() 
        ),
    file1: z.custom<MultipartFile>()
          .refine((file) => file?.file, {
            message: 'The image is required.',
          })
          .refine((file) => !file || file.file?.bytesRead <= 3.3 * 1000 * 1000, {
            message: 'The image must be a maximum of 3.3MB.',
          })
          .refine((file) => !file || file.mimetype.startsWith('image'), {
            message: 'Only images are allowed to be sent.',
          }).optional(),
    file2: z.custom<MultipartFile>()
          .refine((file) => file?.file, {
            message: 'The image is required.',
          })
          .refine((file) => !file || file.file?.bytesRead <= 3.3 * 1000 * 1000, {
            message: 'The image must be a maximum of 3.3MB.',
          })
          .refine((file) => !file || file.mimetype.startsWith('image'), {
            message: 'Only images are allowed to be sent.',
          }).optional(),
    file3: z.custom<MultipartFile>()
          .refine((file) => file?.file, {
            message: 'The image is required.',
          })
          .refine((file) => !file || file.file?.bytesRead <= 3.3 * 1000 * 1000, {
            message: 'The image must be a maximum of 3.3MB.',
          })
          .refine((file) => !file || file.mimetype.startsWith('image'), {
            message: 'Only images are allowed to be sent.',
          }).optional(),
});

export const ContactUsResponseSchema = z.object({
    message: z.string(),
    error: z.string().optional(),
});

export type ContactUsInput = z.infer<typeof ContactUsInputSchema>;
