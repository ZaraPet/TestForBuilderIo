<script>
  import '$lib/styles/variables.css';

  export let tooltip = '';
  
  let showTooltip = false;
</script>

<div 
  class="info-icon"
  on:mouseenter={() => showTooltip = true}
  on:mouseleave={() => showTooltip = false}
  role="tooltip"
  aria-label={tooltip}
>
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="8" cy="8" r="7" stroke="currentColor" stroke-width="1.5"/>
    <path d="M8 7V11" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
    <circle cx="8" cy="5" r="0.75" fill="currentColor"/>
  </svg>
  
  {#if showTooltip && tooltip}
    <div class="tooltip">
      {tooltip}
    </div>
  {/if}
</div>

<style>
  .info-icon {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    color: var(--color-text-muted);
    cursor: help;
  }

  .info-icon:hover {
    color: var(--color-text-secondary);
  }

  .tooltip {
    position: absolute;
    bottom: calc(100% + var(--space-2));
    left: 50%;
    transform: translateX(-50%);
    padding: var(--space-2) var(--space-3);
    background-color: var(--neutral-90);
    color: white;
    font-size: var(--font-size-sm);
    border-radius: var(--radius-sm);
    white-space: nowrap;
    z-index: var(--z-dropdown);
    box-shadow: var(--shadow-md);
    animation: fadeIn var(--motion-fast) var(--easing-standard);
  }

  .tooltip::after {
    content: '';
    position: absolute;
    top: 100%;
    left: 50%;
    transform: translateX(-50%);
    border: 4px solid transparent;
    border-top-color: var(--neutral-90);
  }

  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateX(-50%) translateY(-4px);
    }
    to {
      opacity: 1;
      transform: translateX(-50%) translateY(0);
    }
  }
</style>
