<script>
  import { Header, MainActions, Button, Input, Badge, IconButton } from '$lib';
  import '$lib/styles/variables.css';

  let inputValue = '';
  let isPlaying = false;
</script>

<svelte:head>
  <title>Component Library</title>
</svelte:head>

<div class="app">
  <Header
    userName="WELL NAME"
    userStatus="Online"
    userInitial="Z"
    userName_fullName="Name Surname"
    notificationCount={3}
  />

  <main class="main-content">
    <div class="container">
      <section class="section">
        <h2>Input Components</h2>
        <Input
          label="Label (optional)"
          placeholder="Placeholder"
          bind:value={inputValue}
          optional={true}
        />
      </section>

      <section class="section">
        <h2>Buttons</h2>
        <div class="button-group">
          <Button variant="primary">Primary Button</Button>
          <Button variant="secondary">Secondary Button</Button>
        </div>
      </section>

      <section class="section">
        <h2>Main Actions</h2>
        <MainActions
          bind:isPlaying
          onPlayClick={() => console.log('Playing')}
          onPauseClick={() => console.log('Paused')}
        />
      </section>

      <section class="section">
        <h2>Badges</h2>
        <div class="badge-group">
          <Badge variant="default">Default</Badge>
          <Badge variant="primary">Primary</Badge>
          <Badge variant="success">Success</Badge>
          <Badge variant="warning">Warning</Badge>
          <Badge variant="error">Error</Badge>
        </div>
      </section>
    </div>
  </main>
</div>

<style>
  :global {
    @import '$lib/styles/variables.css';
  }

  :global(body) {
    margin: 0;
    padding: 0;
    font-family: var(--font-family-primary);
    background-color: #f5f5f5;
  }

  .app {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
  }

  .main-content {
    flex: 1;
    padding: var(--spacing-32);
  }

  .container {
    max-width: 1200px;
    margin: 0 auto;
  }

  .section {
    background-color: white;
    padding: var(--spacing-24);
    border-radius: var(--radius-lg);
    margin-bottom: var(--spacing-24);
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  }

  .section h2 {
    margin-top: 0;
    margin-bottom: var(--spacing-16);
    color: var(--text-primary);
    font-size: 24px;
    font-weight: 600;
  }

  .button-group,
  .badge-group {
    display: flex;
    gap: var(--spacing-16);
    flex-wrap: wrap;
  }

  @media (max-width: 768px) {
    .main-content {
      padding: var(--spacing-16);
    }

    .section {
      padding: var(--spacing-16);
    }

    .button-group,
    .badge-group {
      gap: var(--spacing-12);
    }
  }
</style>
