// Buildx can publish an OCI index even for one platform when it includes attestations.
// Cloud Run reports the runnable linux/amd64 manifest in the revision's image field.
import { execFileSync } from "node:child_process";
import { pathToFileURL } from "node:url";

const digestPattern = /^sha256:[a-f0-9]{64}$/;
const manifestTypes = new Set([
  "application/vnd.oci.image.manifest.v1+json",
  "application/vnd.docker.distribution.manifest.v2+json"
]);
const indexTypes = new Set([
  "application/vnd.oci.image.index.v1+json",
  "application/vnd.docker.distribution.manifest.list.v2+json"
]);

export function resolveCloudRunImage(imageRef, inspect) {
  const [repository, digest, extra] = imageRef.split("@");
  if (
    !/^[a-z0-9-]+-docker\.pkg\.dev\/[a-z0-9-]+\/site-functions\/api$/.test(repository) ||
    !digestPattern.test(digest) ||
    extra !== undefined
  ) {
    throw new Error("Expected an immutable Artifact Registry API image");
  }

  const document = inspect(imageRef);
  if (document.schemaVersion !== 2) throw new Error("Unsupported registry schema");
  if (manifestTypes.has(document.mediaType)) return imageRef;
  if (!indexTypes.has(document.mediaType) || !Array.isArray(document.manifests)) {
    throw new Error("Unsupported registry media type");
  }

  const matches = document.manifests.filter(
    (item) =>
      item.platform?.os === "linux" &&
      item.platform?.architecture === "amd64" &&
      item.annotations?.["vnd.docker.reference.type"] !== "attestation-manifest"
  );
  if (
    matches.length !== 1 ||
    !manifestTypes.has(matches[0].mediaType) ||
    !digestPattern.test(matches[0].digest)
  ) {
    throw new Error("Expected exactly one linux/amd64 image manifest with a SHA-256 digest");
  }
  return repository + "@" + matches[0].digest;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const image = resolveCloudRunImage(process.argv[2], (ref) =>
    JSON.parse(
      execFileSync("docker", ["buildx", "imagetools", "inspect", "--raw", ref], {
        encoding: "utf8"
      })
    )
  );
  console.log(image);
}
