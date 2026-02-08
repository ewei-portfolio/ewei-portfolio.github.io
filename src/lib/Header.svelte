<div class="header">
  <div class="header-inner">
    <h1 class="header-name"><a href="mailto:erikawei@gmail.com">Erika Wei</a></h1><span class="header-title">Data Visualization Engineer</span>
  </div>
</div>

<style lang="scss">
  .header {
    background: var(--color-primary);
    color: var(--color-white);
    padding: 20px;
  }

  .header-inner {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 20px;
  }

  .header-name {
    font-size: 28px;
    font-weight: 700;
    letter-spacing: -0.02em;
    display: inline;
    margin-right: 12px;

    a {
      color: inherit;
      text-decoration: none;

      &:hover {
        opacity: 0.8;
      }
    }
  }

  .header-title {
    font-size: 16px;
    font-weight: 400;
    opacity: 0.75;
    letter-spacing: 0.04em;
    text-transform: uppercase;
  }

  @media (max-width: 768px) {
    .header-name {
      font-size: 22px;
    }
  }
</style>
