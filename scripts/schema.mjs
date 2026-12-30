// The shape of projects/<slug>/project.md front matter.
// Both sites read these files at build time; this is the contract they rely on.
import { z } from 'zod';

const localFile = z
  .string()
  .regex(/^\.\/[\w.-]+\.(png|jpe?g|webp|avif|svg|gif)$/, 'Use a file next to project.md, e.g. ./icon.png');

export const owlSections = ['apps', 'applications', 'tools', 'open-source'];
export const richfolioGroups = ['personal', 'apps', 'applications', 'tools', 'open-source'];

const owl = z
  .object({
    // Which section of owl-media.co.uk the card sits in.
    section: z.enum(owlSections),
    order: z.number().default(0),
    // Also show in the hero: one "main" project, any number of "side" ones.
    hero: z.enum(['main', 'side']).optional(),
    // Per-site overrides of the shared fields.
    category: z.string().optional(),
    summary: z.string().optional(),
    url: z.url().optional(),
    // Card button text, defaults to "Visit <title>" (or "View <title>" for applications and tools).
    action: z.string().optional(),
    published: z.boolean().default(true),
  })
  .strict();

const richfolio = z
  .object({
    group: z.enum(richfolioGroups).default('personal'),
    order: z.number().default(0),
    featured: z.boolean().default(false),
    category: z.string().optional(),
    summary: z.string().optional(),
    url: z.url().optional(),
    published: z.boolean().default(true),
  })
  .strict();

export const project = z
  .object({
    title: z.string().min(1),
    summary: z.string().min(1),
    // Small label above the title, e.g. "Travel".
    category: z.string().optional(),
    // Square app icon or logo.
    icon: localFile.optional(),
    // Wide card artwork (Owl Media cards and hero).
    cover: localFile.optional(),
    coverAlt: z.string().optional(),
    url: z.url().optional(),
    linkText: z.string().optional(),
    // GitHub repository as "owner/name".
    repo: z.string().regex(/^[\w.-]+\/[\w.-]+$/).optional(),
    licence: z.string().optional(),
    technologies: z.array(z.string()).default([]),
    status: z.enum(['live', 'coming-soon', 'archived']).default('live'),
    start: z.coerce.date().optional(),
    end: z.coerce.date().optional(),
    gallery: z.array(z.object({ src: localFile, alt: z.string(), caption: z.string().optional() }).strict()).default([]),
    youtube: z.url().optional(),
    // false hides the project on every site; the file stays here.
    published: z.boolean().default(true),
    // A project appears on a site only when it has an entry for that site.
    sites: z.object({ owl: owl.optional(), richfolio: richfolio.optional() }).strict().default({}),
  })
  .strict();
