---
layout: default
title: Projects
nav_order: 3
has_children: true
permalink: /docs/projects/
---

# Projects
{: .no-toc }

This page collects every Avionics project, past and present. Each project has its own page
covering architecture, design considerations, and how hardware, firmware, and GNC come together
for that build.
{: .fs-5 .fw-300 }

---

Click into a project below for full details.

<div class="card-grid" markdown="0">
  <a class="card" href="{{ '/docs/projects/ufc' | relative_url }}"
	onmouseenter="const v = this.querySelector('video'); if(v){ v.muted = true; v.play(); }" 
   	onmouseleave="const v = this.querySelector('video'); if(v){ v.pause(); }">
    <video class="card-img" loop muted playsinline preload="auto" style="width: 100%; display: block;">
    <source src="{{ 'assets/videos/UFC_Web_Model.mp4' | relative_url }}" type="video/mp4">
  	</video>
    <div class="card-title">Universal Flight Computer (UFC)</div>
    <p>Our long-running main project — a full flight computer, spanning many design generations.</p>
  </a>
  <a class="card" href="{{ '/docs/projects/bms' | relative_url }}"
	onmouseenter="const v = this.querySelector('video'); if(v){ v.muted = true; v.play(); }" 
   	onmouseleave="const v = this.querySelector('video'); if(v){ v.pause(); }">
    <video class="card-img" loop muted playsinline preload="auto" style="width: 100%; display: block;">
    <source src="{{ 'assets/videos/BMS_Web_Model.mp4' | relative_url }}" type="video/mp4">
  	</video>
    <div class="card-title">Battery Management System (BMS)</div>
    <p>Power monitoring and management hardware for flight systems.</p>
  </a>
  <a class="card" href="{{ '/docs/projects/GYRO' | relative_url }}"
	onmouseenter="const v = this.querySelector('video'); if(v){ v.muted = true; v.play(); }" 
   	onmouseleave="const v = this.querySelector('video'); if(v){ v.pause(); }">
    <video class="card-img" loop muted playsinline preload="auto" style="width: 100%; display: block;">
    <source src="{{ 'assets/videos/GYRO_Web_Model.mp4' | relative_url }}" type="video/mp4">
  	</video>
    <div class="card-title"><img src="{{ 'assets/images/GYRO/GYRO_Website_Logo.png' | relative_url }}" alt="GYRO" width="120"></div>
    <p>A standalone, compact flight computer for roll control.</p>
  </a>
</div>

<!--
  Just the Docs automatically lists this page's children below this content because
  `has_children: true` is set above.
-->

## Adding a new project

1. Duplicate `project-template.md` inside `docs/projects/` and rename it (e.g. `docs/projects/name.md`).
2. Update its front matter: `title`, `nav_order` (controls ordering in the list below and in the sidebar).
3. Fill in the sections and delete the instructional comments.



<style>
.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1rem;
  margin: 1.75rem 0 2rem;
}
.card {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: stretch;
  height: 100%;
  padding: 1.25rem 1.25rem 1.5rem;
  border: 1px solid rgba(0,0,0,0.1);
  border-radius: 10px;
  text-decoration: none !important;
  color: inherit;
  background: linear-gradient(180deg, rgba(0,0,0,0.015), rgba(0,0,0,0));
  transition: transform 0.12s ease, box-shadow 0.12s ease, border-color 0.12s ease;
}
.card:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(0,0,0,0.08);
  border-color: rgba(0,0,0,0.2);
}
.card-img {
  display: block;
  width: 100%;
  height: 180px;
  border-radius: 8px;
  margin-bottom: 0.75rem;
  object-fit: contain;
  background: rgba(0,0,0,0.03);
}
.card-title {
  margin: 0 0 0.35rem;
  font-size: 1.15rem;
  font-weight: 600;
}
.card p {
  margin: 0;
  font-size: 0.92rem;
  color: #5c5c5c;
}
@media (prefers-color-scheme: dark) {
  .card-img { background: rgba(255,255,255,0.04); }
}
@media (prefers-color-scheme: dark) {
  .card { border-color: rgba(255,255,255,0.12); background: linear-gradient(180deg, rgba(255,255,255,0.03), rgba(255,255,255,0)); }
  .card:hover { border-color: rgba(255,255,255,0.3); box-shadow: 0 6px 16px rgba(0,0,0,0.4); }
  .card p { color: #b3b3b3; }
}
</style>
