const allowedOrigins = [
    "http://localhost:3000", // pdf gen in dev
    "http://localhost:5173", // frontend in dev
    "https://hgc-toolbox-staging2.web.app",

    "http://localhost:4200",
    "https://scanner.dcoteouellette.com",
    "https://toolbox.wearehgc.com",
    "https://cloudrun-pdf-generator-2mc4xqew3a-nn.a.run.app",
    "https://cloudrun-pdf-generator-7aopwkp2ea-nn.a.run.app",
    /https:\/\/.*\.service-now\.com$/, //https://*.service-now.com
    /https:\/\/.*\.ateko\.com$/, //https://*.ateko.com
    "https://servicescan-dev.ateko.com",
];
if (process.env.PDF_GEN_URL) {
    allowedOrigins.push(process.env.PDF_GEN_URL as string);
}
if (process.env.FRONTEND_URL) {
    if (!allowedOrigins.includes(process.env.FRONTEND_URL)) {
        allowedOrigins.push(process.env.FRONTEND_URL as string);
    }
}
export { allowedOrigins };
