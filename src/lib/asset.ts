/** Resolves a /public path against the configured base so the site also works from a sub-folder or file://. */
export const asset = (path: string) => import.meta.env.BASE_URL + path.replace(/^\//, '');
