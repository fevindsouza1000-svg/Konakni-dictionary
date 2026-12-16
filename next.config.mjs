/** Next.js settings: build plain static files so the site needs no server.
 *  PREVIEW=1 makes links relative so the build can be opened from any folder. */
const preview = !!process.env.PREVIEW;
export default {
  output: 'export', images: { unoptimized: true }, trailingSlash: true,
  ...(preview ? { assetPrefix: '.' } : {}),
};
