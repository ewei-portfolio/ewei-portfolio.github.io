<script>
  export let project;
</script>

<div class="project-card">
  <a class="card-visual" href={project.url} target="_blank">
    <img src={project.image} alt={project.title} />
  </a>
  <div class="card-body">
    <h3 class="card-title"><a href={project.url} target="_blank">{project.title}</a></h3>
    <p class="card-description">{project.description}</p>
    <div class="card-tags">
      {#each project.tags as tag}
        <span class="card-tag">{tag}</span>
      {/each}
    </div>
  </div>
</div>

<style lang="scss">
  .project-card {
    background: var(--color-white);
    border: 1px solid var(--color-border-light);
    overflow: hidden;
    display: flex;
    flex-direction: column;
  }

  .card-visual {
    height: 200px;
    position: relative;
    overflow: hidden;
    display: block;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }

  .card-body {
    padding: 16px 20px 20px;
    flex: 1;
    display: flex;
    flex-direction: column;
  }

  .card-title {
    font-size: 16px;
    font-weight: 700;
    margin-bottom: 2px;

    a {
      color: inherit;
      text-decoration: none;

      &:hover {
        color: var(--color-primary);
      }
    }
  }

  .card-description {
    font-size: 14px;
    color: var(--color-text-secondary);
    line-height: 1.5;
    margin-bottom: 14px;
    flex: 1;
  }

  .card-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin-bottom: 14px;
  }

  .card-tag {
    background: var(--color-section-bg);
    color: var(--color-text-secondary);
    font-size: 12px;
    padding: 2px 10px;
    border-radius: 12px;
    font-weight: 600;
  }
</style>
