<script>
  import { cn } from '$lib/utils/classNameUtils';
  import '$lib/styles/variables.css';

  export let variant = 'default'; // 'default' | 'primary' | 'success' | 'warning' | 'error'
  export let size = 'md'; // 'sm' | 'md' | 'lg'
  export let class_ = '';

  const variants = {
    default: 'badge-default',
    primary: 'badge-primary',
    success: 'badge-success',
    warning: 'badge-warning',
    error: 'badge-error'
  };

  const sizes = {
    sm: 'badge-sm',
    md: 'badge-md',
    lg: 'badge-lg'
  };

  const baseClass = 'badge-base';
  const badgeClass = cn(baseClass, variants[variant], sizes[size], class_);
</script>

<div class={badgeClass}>
  <slot />
</div>

<style>
  .badge-base {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border-radius: var(--radius-full);
    font-family: var(--font-family-base);
    font-weight: var(--font-weight-medium);
    line-height: var(--line-height-tight);
  }

  /* Variants */
  .badge-default {
    background-color: var(--color-bg-panel);
    color: var(--color-text-primary);
  }

  .badge-primary {
    background-color: var(--color-action-primary);
    color: white;
  }

  .badge-success {
    background-color: var(--color-status-success);
    color: white;
  }

  .badge-warning {
    background-color: var(--color-status-warning);
    color: white;
  }

  .badge-error {
    background-color: var(--color-status-error);
    color: white;
  }

  /* Sizes */
  .badge-sm {
    padding: var(--space-1) var(--space-2);
    font-size: var(--font-size-xs);
  }

  .badge-md {
    padding: var(--space-1) var(--space-3);
    font-size: var(--font-size-sm);
  }

  .badge-lg {
    padding: var(--space-2) var(--space-4);
    font-size: var(--font-size-md);
  }
</style>
