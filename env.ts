const value = process.env.SITE_URL;
if (!value) {
  throw new Error("SITE_URL is not set");
}

export const siteUrl = value;
