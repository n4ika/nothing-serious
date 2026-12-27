// @ts-check
import { defineConfig } from 'astro/config';
import { fontProviders } from 'astro/config'

// https://astro.build/config
export default defineConfig({
    fonts: [
        { provider: fontProviders.google(),
            name: "Anton",
            cssVariable: "--font-anton",
    },
        { provider: fontProviders.google(),
            name: "Courier Prime",
            cssVariable: "--font-courier-prime",
            weights: [400, 700]
        },
        { provider: fontProviders.google(),
            name: "Gochi Hand",
            cssVariable: "--font-gochi-hand",
        },
    { provider: fontProviders.google(),
    name: "Permanent Marker",
    cssVariable: "--font-permanent-marker",},
    { provider: fontProviders.google(),
    name: "Special Elite",
    cssVariable: "--font-special-elite",}]
});