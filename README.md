# Shiva Kumar Kudumula · Full-stack developer

[View my portfolio](https://shiva-portfolio-c6.vercel.app/) · [LinkedIn](https://www.linkedin.com/in/shiva-kumar-kudumula/) · [LeetCode](https://leetcode.com/u/shiva_kumar_k-123/)

B.Tech Computer Science, graduating in 2027. I build web applications with React, Express and MongoDB.

| Project | Engineering work | Try it |
| --- | --- | --- |
| [CrackInt](https://github.com/shiva-kudumula/CrackInt) | Live speech transcription and AI feedback on interview answers | [Interview](https://crack-int.vercel.app/) |
| [NotesGenie](https://github.com/shiva-kudumula/notes_summarizer) | Document extraction, OCR and source-based assessments | [Study](https://notes-summarizer-puce.vercel.app/) |
| [Sai Ram Diagnostic](https://github.com/shiva-kudumula/sai-ram-diagnostic) | Patient bookings, role-based dashboards and test management | [Explore tests](https://sai-ram-diagnostic.vercel.app/tests) |

## Run the portfolio

Use Node.js 24 and npm. From the cloned repository run `npm ci`, then `npm run dev`.
Run `npm run lint` and `npm run build` before deploying. Use `npm run preview` to inspect the build.

Vercel builds the repository root with Vite and serves `dist/`. No backend is required.
Edit [project data](src/data/projects.js) for links and descriptions. [ProjectPreview](src/components/ProjectPreview.jsx) renders the illustrations. React sections are composed in [App](src/App.jsx) with Tailwind CSS and Framer Motion.
