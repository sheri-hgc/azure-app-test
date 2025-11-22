import { fileTypeFromBuffer } from "file-type";

export async function verifyBase64IsImage(base64: string) {
    // Decode base64 string to Buffer
    const buffer = Buffer.from(base64, "base64");

    // Detect file type from bytes
    const fileType = await fileTypeFromBuffer(new Uint8Array(buffer));

    if (!fileType) {
        throw new Error("Unable to detect file type — invalid or unsupported file");
    }

    // Accept only PNG and JPEG
    const allowedMimes = ["image/png", "image/jpeg"];
    if (!allowedMimes.includes(fileType.mime)) {
        throw new Error(`Invalid file type: ${fileType.mime}, expected PNG or JPEG image`);
    }

    return true;
}
