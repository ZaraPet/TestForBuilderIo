<script>
  import IconButton from './primitives/IconButton.svelte';

  export let isPlaying = false;
  export let onPlayClick = () => {};
  export let onPauseClick = () => {};

  const handlePlay = () => {
    isPlaying = true;
    onPlayClick();
  };

  const handlePause = () => {
    isPlaying = false;
    onPauseClick();
  };
</script>

<div class="main-actions">
  <IconButton
    variant="default"
    size="lg"
    ariaLabel="Play"
    on:click={handlePlay}
    disabled={isPlaying}
    class="action-button"
  >
    <svg width="42" height="42" viewBox="0 0 42 42" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="42" height="42" rx="21" fill="#E1E6EB" />
      <polygon points="16,12 16,32 32,22" fill="currentColor" />
    </svg>
  </IconButton>

  <IconButton
    variant="default"
    size="lg"
    ariaLabel="Pause"
    on:click={handlePause}
    disabled={!isPlaying}
    class="action-button"
  >
    <svg width="42" height="42" viewBox="0 0 42 42" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="42" height="42" rx="21" fill="#E1E6EB" />
      <rect x="14" y="12" width="4" height="18" fill="currentColor" />
      <rect x="24" y="12" width="4" height="18" fill="currentColor" />
    </svg>
  </IconButton>
</div>

<style>
  :global {
    @import '$lib/styles/variables.css';
  }

  .main-actions {
    display: flex;
    width: fit-content;
    align-items: center;
    gap: var(--spacing-24);
    flex-wrap: wrap;
    justify-content: center;
  }

  .action-button {
    transition: transform 0.2s, opacity 0.2s;
  }

  .action-button:hover:not(:disabled) {
    transform: scale(1.05);
  }

  .action-button:disabled {
    opacity: 0.6;
  }

  @media (max-width: 768px) {
    .main-actions {
      gap: var(--spacing-16);
    }
  }
</style>
