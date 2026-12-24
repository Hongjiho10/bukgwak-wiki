export function siteUrl(): URL {
  return new URL(process.env.NODE_ENV === 'development' ? 'http://localhost:3000' : process.env.SITE_URL?.trim() || 'http://localhost:3000');
}

export function basePath(): string {
  return siteUrl().pathname.replace(/\/$/, '');
}

export function publicPath(path: string): string {
  return `${basePath()}${path}`;
}

export function plantUrl(slug: string): string {
  return new URL(`${basePath()}/plants/${slug}`, siteUrl().origin).toString();
}
