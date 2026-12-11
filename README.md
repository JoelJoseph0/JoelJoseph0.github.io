# Joel Joseph | Portfolio

Static portfolio site built with **React 19**, **Vite** and **Three.js**.

## Run

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # outputs a static site to /dist
npm run preview    # preview the production build
```

## Edit content

All text, links, skills, projects and certifications live in **`src/data/content.js`**.

| To change | Do this |
| --- | --- |
| Resume button | Currently serves `public/Joel_Joseph_Resume.docx`. For a PDF, export it, drop it in `public/` and change `links.resume` |
| Photo | Replace `src/assets/joel.jpg` |
| Project links / demos | Fill the `links: []` array of each project in `content.js` |
| Show phone number | Set `links.showPhone = true` |

## 3D pieces

- `src/components/Background3D.jsx`: fixed full-page neural-network scene (nodes, edges, signal pulses, wireframe core). Reacts to pointer and scroll.
- `src/components/SkillSphere.jsx`: draggable 3D skill sphere. Edit the words in `sphereSkills`.

Both respect `prefers-reduced-motion` and fall back gracefully when WebGL is unavailable.

## Deploy

`dist/` is plain static files (`base: './'`), so it works on GitHub Pages, Netlify, Vercel, Cloudflare Pages or any static host.
