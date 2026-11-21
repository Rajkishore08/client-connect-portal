import { S3Client, PutObjectCommand, GetObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import dns from "node:dns";

if (typeof window === "undefined") {
  try {
    const originalLookup = dns.lookup;
    (dns as any).lookup = function (hostname: string, options: any, callback: any) {
      if (typeof options === "function") {
        callback = options;
        options = {};
      }
      originalLookup(hostname, options, (err: any, address: any, family: any) => {
        if (!err && address) {
          return callback(null, address, family);
        }
        const resolver = new dns.Resolver();
        resolver.setServers(["8.8.8.8", "1.1.1.1"]);
        resolver.resolve4(hostname, (resErr: any, addresses: any) => {
          if (!resErr && addresses && addresses.length > 0) {
            if (options && options.all) {
              return callback(null, addresses.map((a: string) => ({ address: a, family: 4 })));
            }
            return callback(null, addresses[0], 4);
          }
          return callback(err || resErr, address, family);
        });
      });
    };
  } catch {}
}

const accessKeyId = process.env["AWS_ACCESS_KEY_ID"] || "";
const secretAccessKey = process.env["AWS_SECRET_ACCESS_KEY"] || "";
const endpoint = process.env["AWS_ENDPOINT_URL_S3"] || "https://s3.us-east-2.amazonaws.com";
const region = process.env["AWS_REGION"] || "us-east-2";
export const NEON_DOCS_BUCKET = "oneworlddocs";

export const s3Client = new S3Client({
  region,
  endpoint,
  credentials: {
    accessKeyId,
    secretAccessKey,
  },
  forcePathStyle: true,
});

/**
 * Upload a document or image to Neon S3 Object Storage (bucket: oneworlddocs)
 */
export async function uploadToNeonStorage(
  filePath: string,
  body: Uint8Array | Buffer,
  contentType: string = "application/octet-stream"
) {
  try {
    const cmd = new PutObjectCommand({
      Bucket: NEON_DOCS_BUCKET,
      Key: filePath,
      Body: body,
      ContentType: contentType,
    });
    await s3Client.send(cmd);

    // Return URL or presigned reference
    const presignedUrl = await getSignedUrl(
      s3Client,
      new GetObjectCommand({
        Bucket: NEON_DOCS_BUCKET,
        Key: filePath,
      }),
      { expiresIn: 60 * 60 * 24 * 7 } // 7-day secure access link
    );

    return {
      success: true as const,
      filePath,
      url: presignedUrl,
    };
  } catch (err: any) {
    console.error("[Neon Storage Error] uploadToNeonStorage:", err.message);
    throw err;
  }
}

/**
 * Generate a secure 7-day access URL for a stored client document in Neon Object Storage
 */
export async function getNeonDocumentUrl(filePath: string): Promise<string> {
  try {
    const cmd = new GetObjectCommand({
      Bucket: NEON_DOCS_BUCKET,
      Key: filePath,
    });
    return await getSignedUrl(s3Client, cmd, { expiresIn: 60 * 60 * 24 * 7 });
  } catch (err: any) {
    console.warn("[Neon Storage Notice] getNeonDocumentUrl:", err);
    return "";
  }
}
