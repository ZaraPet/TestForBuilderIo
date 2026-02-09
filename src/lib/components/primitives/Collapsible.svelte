<script>
  import '$lib/styles/variables.css';

  export let title = '';
  export let open = true;
  export let icon = null;

  const toggle = () => {
    open = !open;
  };
</script>

<div class="collapsible">
  <button class="collapsible-header" on:click={toggle} type="button">
    <div class="header-content">
      {#if icon}
        <span class="icon">{@html icon}</span>
      {/if}
      <h3 class="title">{title}</h3>
    </div>
    <svg 
      class="chevron" 
      class:open 
      width="16" 
      height="16" 
      viewBox="0 0 16 16" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      <path 
        d="M4 6L8 10L12 6" 
        stroke="currentColor" 
        stroke-width="2" 
        stroke-linecap="round" 
        stroke-linejoin="round"
      />
    </svg>
  </button>
  
  {#if open}
    <div class="collapsible-content">
      <slot />
    </div>
  {/if}
</div>

<style>
  .collapsible {
    border: 1px solid var(--color-border-subtle);
    border-radius: var(--radius-md);
    background-color: var(--color-bg-surface);
    overflow: hidden;
  }

  .collapsible-header {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: var(--space-4) var(--space-5);
    background-color: transparent;
    border: none;
    cursor: pointer;
    transition: background-color var(--motion-normal) var(--easing-standard);
  }

  .collapsible-header:hover {
    background-color: var(--color-bg-app);
  }

  .header-content {
    display: flex;
    align-items: center;
    gap: var(--space-3);
  }

  .icon {
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--color-text-secondary);
  }

  .title {
    margin: 0;
    font-family: var(--font-family-base);
    font-size: var(--font-size-lg);
    font-weight: var(--font-weight-semibold);
    color: var(--color-text-primary);
    text-align: left;
  }

  .chevron {
    color: var(--color-text-secondary);
    transition: transform var(--motion-normal) var(--easing-standard);
  }

  .chevron.open {
    transform: rotate(180deg);
  }

  .collapsible-content {
    padding: 0 var(--space-5) var(--space-5) var(--space-5);
    animation: slideDown var(--motion-normal) var(--easing-standard);
  }

  @keyframes slideDown {
    from {
      opacity: 0;
      transform: translateY(-8px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
</style>
