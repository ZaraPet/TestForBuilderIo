<script>
  import { cn } from '$lib/utils/classNameUtils';

  export let variant = 'default'; // 'default' | 'primary' | 'success' | 'warning' | 'error'
  export let size = 'md'; // 'sm' | 'md' | 'lg'
  export let class_ = '';

  const variants = {
    default: 'bg-neutral-40 text-gray-900',
    primary: 'bg-primary text-white',
    success: 'bg-green-500 text-white',
    warning: 'bg-yellow-500 text-white',
    error: 'bg-red-500 text-white'
  };

  const sizes = {
    sm: 'px-2 py-1 text-xs font-500',
    md: 'px-3 py-1.5 text-sm font-500',
    lg: 'px-4 py-2 text-base font-500'
  };

  const baseClass = 'inline-flex items-center justify-center rounded-full font-roboto';

  const badgeClass = cn(baseClass, variants[variant], sizes[size], class_);
</script>

<div class={badgeClass}>
  <slot />
</div>

<style>
  :global {
    @import '$lib/styles/variables.css';
  }

  div {
    font-family: var(--font-family-secondary);
  }
</style>
