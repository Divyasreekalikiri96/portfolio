# Kalikiri Divya Sree — Developer Portfolio

A modern, dark-themed, responsive personal developer portfolio built with **Next.js**, **React**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **Lucide React**, and **EmailJS**, tailored with resume details for **Kalikiri Divya Sree** (Full Stack & Machine Learning Developer).

## Features

- **Dark Obsidian & Glassmorphic UI**: Custom radial glows, architectural grid backdrop, and responsive cards.
- **Centralized Content**: All personal details, skills, internship timeline, projects, education, and certifications live in [`src/data/portfolio.ts`](src/data/portfolio.ts) for effortless updates.
- **Interactive Sections**:
  - **Hero**: Animated role switcher, status indicator, profile placeholder, CTAs, and social links.
  - **About Me**: Technical background, interests, problem-solving approach, metrics, and core soft skills.
  - **Technical Skills**: Interactive category filter across Programming Languages, Frontend, Backend & ML, Databases, and Tools.
  - **Experience**: Timeline featuring the Machine Learning Internship at Plasmid Innovation plus an editable academic/project entry.
  - **Projects**: Three project cards with SVG previews, GitHub links, and an interactive Live Demo / Case Study preview modal.
  - **Education & Certifications**: B.Tech CSE (GITAM University, CGPA 8.29), Intermediate, Secondary Education, Infosys Springboard, and Coursera credentials.
  - **Contact Form**: Validated form powered by EmailJS with `/api/contact` validation and `mailto:` fallback.

## Project Structure

```text
├── public/
│   └── images/                 # Profile & project SVG previews
├── src/
│   ├── app/
│   │   ├── api/contact/route.ts
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── ui/
│   │   │   ├── AmbientBackground.tsx
│   │   │   └── MotionPrimitives.tsx
│   │   ├── AboutSection.tsx
│   │   ├── ContactSection.tsx
│   │   ├── EducationSection.tsx
│   │   ├── ExperienceSection.tsx
│   │   ├── Footer.tsx
│   │   ├── HeroSection.tsx
│   │   ├── Navbar.tsx
│   │   ├── ProjectsSection.tsx
│   │   └── SkillsSection.tsx
│   ├── data/
│   │   └── portfolio.ts        # Edit all personal & resume details here
│   └── types/
│       └── portfolio.ts
├── .env.example
├── .env.local
└── package.json
```

## Local Setup

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Configure environment variables**

   Update `.env.local` with your EmailJS credentials (optional for local preview, required for live inbox delivery):

   ```env
   NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
   NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
   NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
   ```

   Create an EmailJS template expecting variables: `from_name`, `from_email`, `subject`, `message`, `to_name`, and `reply_to`.

3. **Customize your links and photo**

   Open `src/data/portfolio.ts` and update:
   - `personal.social.github` & `personal.social.linkedin` with your exact profile URLs.
   - `personal.avatar` if replacing `/images/profile-avatar.svg` with your own photo in `public/images/`.
   - `projects[].githubUrl` and optional `projects[].demoUrl` for your repositories and hosted demos.

4. **Run the development server**

   ```bash
   npm run dev
   ```

   Visit [http://localhost:3000](http://localhost:3000).

5. **Verify production build**

   ```bash
   npm run lint
   npm run build
   ```

## Deploy on Vercel

1. Push this repository to **GitHub**, **GitLab**, or **Bitbucket**.
2. Go to [vercel.com](https://vercel.com) and click **Add New Project**.
3. Import your repository (Vercel automatically detects Next.js).
4. Under **Environment Variables**, add:
   - `NEXT_PUBLIC_EMAILJS_SERVICE_ID`
   - `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`
   - `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`
5. Click **Deploy**. Your portfolio will build and go live with automatic HTTPS and preview deployments.
