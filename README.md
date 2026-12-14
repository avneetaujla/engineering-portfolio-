# Avneet Aujla — Engineering portfolio

This is a standalone React, TypeScript and Vite project. Open this folder in Cursor. Keep the previous project in a separate folder so its outdated reports do not get deployed with the redesign.

## Local preview

Use Node.js 22.12 or newer. Run the following commands from the project root.

```sh
npm ci
npm run dev
```

## Production

Run `npm run build`. It type-checks the project, builds the client, pre-renders every page and checks the files referenced by each page. Use `npm run preview` for the production build. Netlify uses build command `npm run build` and publish directory `dist`. The optional SITE_URL environment variable sets the social preview origin for non-Netlify hosting. The build is intended for the root of a domain.

## Editing

- `src/projects.ts` contains case studies. The first four entries appear on the homepage. Keep project slugs stable for previously shared URLs.
- `src/App.tsx` contains the homepage, navigation, gallery, experience, contact and document views.
- `src/Engineering.tsx` contains the assembly interaction, comparison diagrams and test graphics.
- `src/Robotics.tsx` and `src/robotics.css` contain the four Robotic Systems demos. The Baxter grid and FANUC plot use values transcribed from the recorded notebooks. The jar and maze drawings are explanatory sketches. Browser code for these diagrams is independent of the lab programs. The muted videos are edited at 3× speed for Baxter and FANUC and 2× for KUKA. The player can also show the recorded motion at real speed.
- `src/site.css` defines typography, layout, colours and responsive breakpoints.
- `public/media` contains optimized assets. The videos have no audio. Source project reports are represented by excerpts that omit administrative and signature pages.
- Replace `public/resume.pdf` and `public/media/resume.webp` together. Keep the three-page PDF and its three sheet previews in sync too.

## Photography and drawings

- The links in `src/References.tsx` credit the photographs and manufacturer drawings on each project page. Keep the labels with these images. Confirm reuse rights for third-party images before public distribution.
- The camera on the homepage uses the [Cognex In-Sight 8900 series layout](https://docs.cognex.com/is-usp_2511/web/EN/is8900-manual/Content/Images/IS8900_layout.png), the [Moritex SR lens](https://docs.cognex.com/is-usp_2511/web/EN/is8900-manual/Content/Images/moritex-SR-series.png) and [BKT-IS8K-01 plate](https://docs.cognex.com/is-usp_2511/web/EN/is8900-manual/Content/Images/Acc_BKT-IS8K-01.png). The IS8912 is the model named in Avneet’s project. The lens and plate are examples from the [Cognex manual](https://docs.cognex.com/is-usp_2520/EN/IS8900_Reference_Manual.pdf#page=8). The interactive view separates external components only.
- The SMC VEX family and pilot circuit are confirmed in the project notes. The VEX3322 product photo and VEX3321/3322 dimensioned views are examples. The exact valve part number, Banner sensor model and Raspberry Pi version were unavailable. Novelis Kingston is the source of the aluminium coil reference.
- The marked panel, reconstructed press diagram and two PLA prototypes are from pages 1 and 3 of the included engineering portfolio. All three views of the panel use one photograph. The gate study uses the original orange extension render as its cover and the supplied before/after drawing in the case study.
- The robot and race car covers are extracted from the team reports. The car photograph uses the transparency mask from the original cover. The race car CAD view appears in the project. The transmission rig photos, CAD, clips, trim images and Cargill presentation photos are from the submitted materials.
- The conveyor is a concept illustration based on the documented transfer path. The PLA holder rendering follows the visible proportions of the red and green prints. Hidden geometry and dimensions are approximate. The fit diagrams exaggerate clearance for legibility.

## Optional Blender sources

The site runs without Blender. The scripts work with Blender 4.3 and its studio environment. They reset the scene, so run them in a fresh background process. They write PNGs to `illustration-source/output`.

```sh
blender -b -P illustration-source/gate.py
blender -b -P illustration-source/holder.py
blender -b -P illustration-source/scenes.py
```

Convert the resulting PNGs to WebP when revising `public/media/render-gate.webp`, `public/media/render-fixture.webp` and `public/media/conveyor.webp`. The models are illustrations and lack manufacturing tolerances.
