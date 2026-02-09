<script>
  import { Header, MainActions, Button, Input, InputGroup, Select, Badge, IconButton, Collapsible, InfoIcon } from '$lib';
  import '$lib/styles/variables.css';

  let inputValue = '';
  let isPlaying = false;
  let selectValue = '';
  let inputWithUnit = '100';

  const selectOptions = [
    { value: 'option1', label: 'Option 1' },
    { value: 'option2', label: 'Option 2' },
    { value: 'option3', label: 'Option 3' }
  ];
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
        <h2>Component Library Demo</h2>
        <p>
          <a href="/settings" class="settings-link">Go to Settings Page →</a>
        </p>
      </section>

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
          <Button variant="danger">Danger Button</Button>
        </div>
      </section>

      <section class="section">
        <h2>Button Sizes</h2>
        <div class="button-group">
          <Button variant="primary" size="sm">Small</Button>
          <Button variant="primary" size="md">Medium</Button>
          <Button variant="primary" size="lg">Large</Button>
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

      <section class="section">
        <h2>Icon Buttons</h2>
        <div class="button-group">
          <IconButton variant="default" size="md" ariaLabel="Settings">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
              <path d="M10 7a3 3 0 1 1 0 6 3 3 0 0 1 0-6z" />
              <path
                fill-rule="evenodd"
                d="M10.293 3.293a1 1 0 0 1 1.414 0l2 2a1 1 0 0 0 1.414-1.414l-2-2a3 3 0 0 0-4.242 0l-2 2a1 1 0 1 0 1.414 1.414l2-2zM10 11a1 1 0 1 0 0 2h.01a1 1 0 1 0 0-2H10z"
                clip-rule="evenodd"
              />
            </svg>
          </IconButton>
          <IconButton variant="ghost" size="md" ariaLabel="More">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
              <path d="M10 6a2 2 0 1 1 0-4 2 2 0 0 1 0 4zM10 12a2 2 0 1 1 0-4 2 2 0 0 1 0 4zM10 18a2 2 0 1 1 0-4 2 2 0 0 1 0 4z" />
            </svg>
          </IconButton>
          <IconButton variant="primary" size="md" ariaLabel="Delete">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="white">
              <path
                fill-rule="evenodd"
                d="M9 2a1 1 0 0 0-.894.553L7.382 4H4a1 1 0 0 0 0 2v10a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V6a1 1 0 0 0 0-2h-3.382l-.724-1.447A1 1 0 0 0 11 2H9zM7 8a1 1 0 0 1 2 0v6a1 1 0 1 1-2 0V8zm5-1a1 1 0 0 0-1 1v6a1 1 0 1 0 2 0V8a1 1 0 0 0-1-1z"
                clip-rule="evenodd"
              />
            </svg>
          </IconButton>
        </div>
      </section>

      <section class="section">
        <h2>Select Dropdown</h2>
        <Select
          bind:value={selectValue}
          options={selectOptions}
          placeholder="Choose an option"
          label="Select an option"
        />
      </section>

      <section class="section">
        <h2>Input with Unit</h2>
        <InputGroup
          bind:value={inputWithUnit}
          unit="kg"
          label="Weight"
          placeholder="Enter weight"
        />
      </section>

      <section class="section">
        <h2>Collapsible Section</h2>
        <Collapsible title="Click to expand" open={false}>
          <p>This is the collapsible content. You can put anything here!</p>
          <Button variant="primary">Action Button</Button>
        </Collapsible>
      </section>

      <section class="section">
        <h2>Info Icon with Tooltip</h2>
        <div style="display: flex; align-items: center; gap: var(--space-2);">
          <span>Hover over the icon</span>
          <InfoIcon tooltip="This is helpful information!" />
        </div>
      </section>
    </div>
  </main>
</div>

<style>
  .app {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    background-color: var(--color-bg-app);
  }

  .main-content {
    flex: 1;
    padding: var(--space-8);
  }

  .container {
    max-width: 1280px;
    margin: 0 auto;
    width: 100%;
  }

  .section {
    background-color: var(--color-bg-surface);
    padding: var(--space-6);
    border-radius: var(--radius-lg);
    margin-bottom: var(--space-6);
    border: 1px solid var(--color-border-subtle);
  }

  .section h2 {
    margin-top: 0;
    margin-bottom: var(--space-4);
    color: var(--color-text-primary);
    font-size: var(--font-size-xl);
    font-weight: var(--font-weight-semibold);
  }

  .button-group,
  .badge-group {
    display: flex;
    gap: var(--space-4);
    flex-wrap: wrap;
    align-items: center;
  }

  @media (max-width: 768px) {
    .main-content {
      padding: var(--space-4);
    }

    .section {
      padding: var(--space-4);
      margin-bottom: var(--space-4);
    }

    .button-group,
    .badge-group {
      gap: var(--space-3);
    }
  }

  @media (max-width: 480px) {
    .main-content {
      padding: var(--space-3);
    }

    .section {
      padding: var(--space-3);
    }

    .button-group,
    .badge-group {
      flex-direction: column;
      align-items: stretch;
    }
  }

  .settings-link {
    display: inline-flex;
    align-items: center;
    gap: var(--space-2);
    font-size: var(--font-size-lg);
    font-weight: var(--font-weight-semibold);
    padding: var(--space-3) var(--space-5);
    background-color: var(--color-action-primary);
    color: white;
    border-radius: var(--radius-md);
    text-decoration: none;
    transition: all var(--motion-normal) var(--easing-standard);
  }

  .settings-link:hover {
    background-color: var(--color-action-primary);
    opacity: 0.9;
    transform: translateX(4px);
  }
</style>
