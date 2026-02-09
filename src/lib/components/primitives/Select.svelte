<script>
  import '$lib/styles/variables.css';

  export let value = '';
  export let options = []; // Array of {value, label} objects
  export let placeholder = 'Select...';
  export let disabled = false;
  export let error = '';
  export let label = '';

  let selectElement;

  export const focus = () => {
    selectElement?.focus();
  };
</script>

<div class="select-wrapper">
  {#if label}
    <label for="select" class="label-text">{label}</label>
  {/if}

  <div class="select-container" class:error>
    <select
      bind:this={selectElement}
      bind:value
      {disabled}
      on:change
      on:blur
      on:focus
      {...$$restProps}
    >
      {#if placeholder}
        <option value="" disabled selected={!value}>{placeholder}</option>
      {/if}
      {#each options as option}
        <option value={option.value}>{option.label}</option>
      {/each}
    </select>
    <svg class="chevron" width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M1 1.5L6 6.5L11 1.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  </div>

  {#if error}
    <span class="error-text">{error}</span>
  {/if}
</div>

<style>
  .select-wrapper {
    display: flex;
    flex-direction: column;
    gap: var(--space-2);
  }

  .label-text {
    font-family: var(--font-family-base);
    font-size: var(--font-size-md);
    font-weight: var(--font-weight-medium);
    color: var(--color-text-primary);
    line-height: var(--line-height-tight);
  }

  .select-container {
    position: relative;
    display: flex;
    align-items: center;
  }

  select {
    width: 100%;
    padding: var(--space-2) var(--space-8) var(--space-2) var(--space-4);
    border: 1px solid var(--color-input-border);
    border-radius: var(--radius-md);
    font-family: var(--font-family-base);
    font-size: var(--font-size-md);
    color: var(--color-text-primary);
    background-color: var(--color-input-bg);
    transition: border-color var(--motion-normal) var(--easing-standard),
                box-shadow var(--motion-normal) var(--easing-standard);
    line-height: var(--line-height-normal);
    appearance: none;
    cursor: pointer;
  }

  select:focus {
    outline: none;
    border-color: var(--color-input-border-focus);
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }

  select:disabled {
    background-color: var(--color-bg-surface);
    color: var(--color-text-disabled);
    cursor: not-allowed;
    opacity: var(--opacity-disabled);
  }

  .select-container.error select {
    border-color: var(--color-status-error);
  }

  .chevron {
    position: absolute;
    right: var(--space-3);
    pointer-events: none;
    color: var(--color-text-muted);
  }

  .error-text {
    font-family: var(--font-family-base);
    font-size: var(--font-size-sm);
    color: var(--color-status-error);
    font-weight: var(--font-weight-medium);
  }
</style>
