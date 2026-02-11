<script>
  import { cn } from '$lib/utils/classNameUtils';
  import '$lib/styles/variables.css';

  export let variant = 'default'; // 'default' | 'ghost' | 'primary'
  export let size = 'md'; // 'sm' | 'md' | 'lg'
  export let disabled = false;
  export let ariaLabel = '';
  export let class_ = '';

  const variants = {
    default: 'btn-icon-default',
    ghost: 'btn-icon-ghost',
    primary: 'btn-icon-primary'
  };

  const sizes = {
    sm: 'btn-icon-sm',
    md: 'btn-icon-md',
    lg: 'btn-icon-lg'
  };

  const baseClass = 'btn-icon-base';
  const buttonClass = cn(baseClass, variants[variant], sizes[size], class_);
</script>

<button
  {disabled}
  aria-label={ariaLabel}
  class={buttonClass}
  on:click
  {...$$restProps}
>
  <slot />
</button>

<style>
  .btn-icon-base {
    border: none;
    border-radius: var(--radius-full);
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all var(--motion-normal) var(--easing-standard);
    flex-shrink: 0;
    color: currentColor;
  }

  /* Variants */
  .btn-icon-default {
    background-color: var(--color-bg-panel);
    color: var(--color-text-secondary);
  }

  .btn-icon-default:hover:not(:disabled) {
    background-color: var(--color-border);
    box-shadow: var(--shadow-sm);
  }

  .btn-icon-default:active:not(:disabled) {
    background-color: var(--color-border-default);
  }

  .btn-icon-ghost {
    background-color: transparent;
    color: var(--color-text-primary);
  }

  .btn-icon-ghost:hover:not(:disabled) {
    background-color: var(--color-bg-surface);
  }

  .btn-icon-ghost:active:not(:disabled) {
    background-color: var(--color-bg-panel);
  }

  .btn-icon-primary {
    background-color: var(--color-action-primary);
    color: white;
  }

  .btn-icon-primary:hover:not(:disabled) {
    opacity: 0.9;
    box-shadow: var(--shadow-md);
  }

  .btn-icon-primary:active:not(:disabled) {
    opacity: 0.8;
  }

  /* Sizes */
  .btn-icon-sm {
    width: var(--space-4);
    height: var(--space-4);
  }

  .btn-icon-md {
    width: var(--space-6);
    height: var(--space-6);
  }

  .btn-icon-lg {
    width: var(--space-8);
    height: var(--space-8);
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
