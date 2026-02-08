<script>
  import { projects } from './data/projects.js';
  import ProjectCard from './ProjectCard.svelte';
</script>

<main class="main-content">
  <div class="about-section">
    <div>
      <p class="section-subheading">A collection of data visualizations, dashboards, and data stories built for the United Nation's Centre for Humanitarian Data. From interactive dashboards pulling real-time API data to scroll-driven narratives of displacement, each project aims to increase the use and impact of humanitarian data to improve lives.</p>
    </div>
  </div>

  <div class="grid-container">
    {#each projects as project (project.title)}
      <ProjectCard {project} />
    {/each}
  </div>
</main>

<style lang="scss">
  .main-content {
    max-width: 1200px;
    margin: 0 auto;
    padding: 40px 20px 60px;
  }

  .about-section {
    margin-bottom: 40px;
  }

  .section-heading {
    font-size: 20px;
    font-weight: 700;
    margin-bottom: 6px;
  }

  .section-subheading {
    color: var(--color-text-secondary);
    font-size: 16px;
    line-height: 1.6;
  }

  .grid-container {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(360px, 1fr));
    gap: 20px;
  }

  @media (max-width: 768px) {
    .grid-container {
      grid-template-columns: 1fr;
    }
  }
</style>
