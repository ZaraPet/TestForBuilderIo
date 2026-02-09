<script>
  import { cn } from '$lib/utils/classNameUtils';
  import '$lib/styles/variables.css';

  export let variant = 'primary'; // 'primary' | 'secondary' | 'danger'
  export let size = 'md'; // 'sm' | 'md' | 'lg'
  export let disabled = false;
  export let type = 'button';
  export let class_ = '';

  const variants = {
    primary: 'btn-primary',
    secondary: 'btn-secondary',
    danger: 'btn-danger'
  };

  const sizes = {
    sm: 'btn-sm',
    md: 'btn-md',
    lg: 'btn-lg'
  };

  const baseClass = 'btn-base';
  const buttonClass = cn(baseClass, variants[variant], sizes[size], class_);
</script>

<button
  {type}
  {disabled}
  class={buttonClass}
  on:click
  {...$$restProps}
>
  <slot />
</button>

<style>
  .btn-base {
    font-family: var(--font-family-base);
    font-weight: var(--font-weight-medium);
    border: 1px solid transparent;
    border-radius: var(--radius-md);
    cursor: pointer;
    transition: all var(--motion-normal) var(--easing-standard);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    white-space: nowrap;
    user-select: none;
    line-height: var(--line-height-tight);
  }

  /* Variants */
  .btn-primary {
    background-color: var(--color-action-primary);
    color: white;
    border-color: var(--color-action-primary);
  }

  .btn-primary:hover:not(:disabled) {
    opacity: 0.9;
    box-shadow: var(--shadow-md);
  }

  .btn-primary:active:not(:disabled) {
    opacity: 0.8;
  }

  .btn-secondary {
    background-color: var(--color-bg-surface);
    color: var(--color-text-primary);
    border-color: var(--color-border);
  }

  .btn-secondary:hover:not(:disabled) {
    background-color: var(--color-bg-panel);
    border-color: var(--color-border-focus);
  }

  .btn-secondary:active:not(:disabled) {
    background-color: var(--color-bg-panel);
  }

  .btn-danger {
    background-color: var(--color-action-danger);
    color: white;
    border-color: var(--color-action-danger);
  }

  .btn-danger:hover:not(:disabled) {
    opacity: 0.9;
    box-shadow: var(--shadow-md);
  }

  .btn-danger:active:not(:disabled) {
    opacity: 0.8;
  }

  /* Sizes */
  .btn-sm {
    padding: var(--space-1) var(--space-2);
    font-size: var(--font-size-sm);
  }

  .btn-md {
    padding: var(--space-2) var(--space-4);
    font-size: var(--font-size-md);
  }

  .btn-lg {
    padding: var(--space-3) var(--space-6);
    font-size: var(--font-size-lg);
  }

  /* Disabled state */
  button:disabled {
    opacity: var(--opacity-disabled);
    cursor: not-allowed;
  }

  /* Focus state */
  button:focus-visible {
    outline: 2px solid var(--color-border-focus);
    outline-offset: 2px;
  }
</style>
