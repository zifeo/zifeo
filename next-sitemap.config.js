const siteUrl = process.env.SITE_URL;
if (!siteUrl) {
  throw new Error("SITE_URL is not set");
}

/** @type {import('next-sitemap').IConfig} */

module.exports = {
  siteUrl,
  generateRobotsTxt: true,
  additionalPaths: async (config) => [await config.transform(config, "/llms.txt")],
  robotsTxtOptions: {
    policies: [{ userAgent: "*", allow: "/" }],
    transformRobotsTxt: async (_, robotsTxt) =>
      `${robotsTxt.trim()}\n\n# ${siteUrl}/llms.txt\n`,
  },
  outDir: "out",
};
