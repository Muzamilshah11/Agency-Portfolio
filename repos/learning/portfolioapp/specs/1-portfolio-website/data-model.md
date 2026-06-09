# Data Model: Portfolio Website

**Feature**: Portfolio Website for Muzammil Shah
**Created**: 2025-12-21

## Entities

Since this is a static portfolio website with no backend, data models are minimal but include:

### Project Entity
- id: string (unique identifier)
- title: string (project name)
- description: string (brief description)
- githubUrl: string (GitHub repository link)
- tags: string[] (technology tags)

### Skill Entity
- id: string (unique identifier)
- name: string (skill name)
- category: string (e.g., "Programming Language", "Framework", "Tool")

### ContactFormData (for form state)
- name: string
- email: string
- message: string

## Components Relationships

- Navbar contains links to all pages
- ProjectCard displays Project entity data
- SkillBadge displays Skill entity data
- ContactForm manages ContactFormData