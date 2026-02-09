<script>
  import '$lib/styles/variables.css';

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
    class={error ? 'input-error' : ''}
    on:input
    on:change
    on:blur
    on:focus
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
  .input-wrapper {
    display: flex;
    flex-direction: column;
    gap: var(--space-2);
  }

  label {
    display: flex;
    align-items: center;
    gap: var(--space-2);
    font-family: var(--font-family-base);
    font-size: var(--font-size-md);
    font-weight: var(--font-weight-medium);
    color: var(--color-text-primary);
    line-height: var(--line-height-tight);
  }

  .label-text {
    flex: 1;
  }

  .optional-badge {
    font-size: var(--font-size-sm);
    color: var(--color-text-muted);
    font-weight: var(--font-weight-regular);
  }

  input {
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

  input::placeholder {
    color: var(--color-text-muted);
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

  input.input-error {
    border-color: var(--color-status-error);
  }

  input.input-error:focus {
    box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1);
  }

  .error-text {
    font-family: var(--font-family-base);
    font-size: var(--font-size-sm);
    color: var(--color-status-error);
    font-weight: var(--font-weight-medium);
  }

  .help-text {
    font-family: var(--font-family-base);
    font-size: var(--font-size-sm);
    color: var(--color-text-muted);
    font-weight: var(--font-weight-regular);
  }
</style>
