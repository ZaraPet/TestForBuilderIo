<script>
  export let label = '';
  export let placeholder = '';
  export let value = '';
  export let type = 'text';
  export let disabled = false;
  export let optional = false;
  export let error = '';
  export let help = '';

  let inputElement;

  export const focus = () => {
    inputElement?.focus();
  };

  export const blur = () => {
    inputElement?.blur();
  };
</script>

<div class="input-wrapper">
  {#if label}
    <label for="input">
      <span class="label-text">{label}</span>
      {#if optional}
        <span class="optional-badge">optional</span>
      {/if}
    </label>
  {/if}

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
    class={error ? 'error' : ''}
    {...$$restProps}
  />

  {#if error}
    <span class="error-text">{error}</span>
  {/if}

  {#if help}
    <span class="help-text">{help}</span>
  {/if}
</div>

<style>
  :global {
    @import '$lib/styles/variables.css';
  }

  .input-wrapper {
    display: flex;
    flex-direction: column;
    gap: var(--spacing-8);
  }

  label {
    display: flex;
    align-items: center;
    gap: var(--spacing-8);
    font-family: var(--font-family-primary);
    font-size: var(--font-size-16);
    font-weight: 400;
    color: var(--text-primary);
  }

  .label-text {
    flex: 1;
  }

  .optional-badge {
    font-size: var(--font-size-14);
    color: var(--text-secondary);
  }

  input {
    padding: 12px 16px;
    border: 1px solid var(--neutral-30);
    border-radius: var(--radius-lg);
    font-family: var(--font-family-primary);
    font-size: var(--font-size-16);
    color: var(--text-primary);
    background-color: white;
    transition: border-color 0.2s, box-shadow 0.2s;
  }

  input:focus {
    outline: none;
    border-color: var(--primary);
    box-shadow: 0 0 0 3px rgba(0, 136, 255, 0.1);
  }

  input:disabled {
    background-color: var(--neutral-30);
    cursor: not-allowed;
    opacity: 0.6;
  }

  input.error {
    border-color: #ef4444;
  }

  .error-text {
    font-family: var(--font-family-primary);
    font-size: var(--font-size-14);
    color: #ef4444;
  }

  .help-text {
    font-family: var(--font-family-primary);
    font-size: var(--font-size-14);
    color: var(--text-secondary);
  }
</style>
