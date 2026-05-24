/**
 * Content Collections — Schemas Zod para el contenido del portfolio.
 *
 * Mantén el contenido textual SEPARADO de los componentes Svelte/Astro.
 * Cada colección tiene su propio Zod schema; Astro valida en build.
 *
 * Estructura:
 *   src/content/profile/*.md      — Singleton: bio, rol, avatar, tagline
 *   src/content/projects/*.md     — N proyectos destacados
 *   src/content/skills/*.json     — Stack técnico agrupado por categoría
 *   src/content/experience/*.md   — Roles profesionales en orden cronológico
 */
import { defineCollection, z } from 'astro:content';

// ─── Profile (singleton) ─────────────────────────────────────────────────────
const profile = defineCollection({
  type: 'content',
  schema: z.object({
    name: z.string(),
    fullName: z.string().optional(), // nombre completo (para footer/legal)
    role: z.string(),
    company: z.string().optional(),
    location: z.string().optional(),
    avatar: z.string().optional(), // path al asset, ej '/avatar.jpg'
    tagline: z.string().optional(),
    typingRoles: z.array(z.string()).optional(), // útil para useTypingEffect en hero
    handles: z
      .object({
        github: z.string().url().optional(),
        linkedin: z.string().url().optional(),
        email: z.string().email().optional(),
      })
      .optional(),
  }),
});

// ─── Projects ────────────────────────────────────────────────────────────────
const projects = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    year: z.number().int().min(2010).max(2100),
    tags: z.array(z.string()).default([]),
    category: z.enum(['oss', 'profesional', 'comunidad', 'experimento']).default('experimento'),
    featured: z.boolean().default(false),
    links: z
      .object({
        live: z.string().url().optional(),
        repo: z.string().url().optional(),
        docs: z.string().url().optional(),
      })
      .optional(),
    highlights: z.array(z.string()).default([]),
  }),
});

// ─── Skills ──────────────────────────────────────────────────────────────────
// JSON-based: 1 archivo por categoría con un array de skills.
const skills = defineCollection({
  type: 'data',
  schema: z.object({
    category: z.string(), // ej 'Lenguajes', 'Frontend', 'IA agéntica'
    icon: z.string().optional(), // emoji o basename de /icons/
    order: z.number().int().default(0),
    items: z.array(
      z.object({
        name: z.string(),
        level: z.number().min(0).max(100),
        proficiency: z.enum(['exploring', 'comfortable', 'proficient', 'expert']).default('comfortable'),
      })
    ),
  }),
});

// ─── Experience ──────────────────────────────────────────────────────────────
const experience = defineCollection({
  type: 'content',
  schema: z.object({
    company: z.string(),
    role: z.string(),
    period: z.object({
      start: z.string(), // 'YYYY-MM'
      end: z.string().nullable().optional(), // null = "actual"
    }),
    location: z.string().optional(),
    summary: z.string(),
    achievements: z.array(z.string()).default([]),
    stack: z.array(z.string()).default([]),
  }),
});

export const collections = { profile, projects, skills, experience };
