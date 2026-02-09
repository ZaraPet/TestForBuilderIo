<script>
  import '$lib/styles/variables.css';

  export let value = '';
  export let type = 'text';
  export let placeholder = '';
  export let disabled = false;
  export let unit = ''; // Unit suffix like 'm', 'kg', 'kN', etc.
  export let error = '';
  export let label = '';

  let inputElement;

  export const focus = () => {
    inputElement?.focus();
  };
</script>

<div class="input-group-wrapper">
  {#if label}
    <label for="input" class="label-text">{label}</label>
  {/if}

  <div class="input-group" class:error>
    <input
      bind:this={inputElement}
      bind:value
      {type}
      {placeholder}
      {disabled}
      on:input
      on:change
      on:blur
      on:focus
      {...$$restProps}
    />
    {#if unit}
      <span class="unit">{unit}</span>
    {/if}
  </div>

  {#if error}
    <span class="error-text">{error}</span>
  {/if}
</div>

<style>
  .input-group-wrapper {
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

  .input-group {
    position: relative;
    display: flex;
    align-items: center;
  }

  input {
    width: 100%;
    padding: var(--space-2) var(--space-4);
    border: 1px solid var(--color-input-border);
    border-radius: var(--radius-md);
    font-family: var(--font-family-base);
    font-size: var(--font-size-md);
    color: var(--color-text-primary);
    background-color: var(--color-input-bg);
    transition: border-color var(--motion-normal) var(--easing-standard),
                box-shadow var(--motion-normal) var(--easing-standard);
    line-height: var(--line-height-normal);
  }

  input:focus {
    outline: none;
    border-color: var(--color-input-border-focus);
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }

  input:disabled {
    background-color: var(--color-bg-surface);
    color: var(--color-text-disabled);
    cursor: not-allowed;
    opacity: var(--opacity-disabled);
  }

  .input-group.error input {
    border-color: var(--color-status-error);
  }

  .unit {
    position: absolute;
    right: var(--space-4);
    font-family: var(--font-family-base);
    font-size: var(--font-size-sm);
    color: var(--color-text-muted);
    pointer-events: none;
    user-select: none;
  }

  .error-text {
    font-family: var(--font-family-base);
    font-size: var(--font-size-sm);
    color: var(--color-status-error);
    font-weight: var(--font-weight-medium);
  }
</style>
