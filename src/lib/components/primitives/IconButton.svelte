<script>
  import { cn } from '$lib/utils/classNameUtils';

  export let variant = 'default'; // 'default' | 'ghost' | 'primary'
  export let size = 'md'; // 'sm' | 'md' | 'lg'
  export let disabled = false;
  export let ariaLabel = '';
  export let class_ = '';

  const variants = {
    default: 'bg-neutral-30 text-gray-700 hover:bg-neutral-40',
    ghost: 'hover:bg-gray-100 text-gray-700',
    primary: 'bg-primary text-white hover:bg-blue-600'
  };

  const sizes = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16'
  };

  const baseClass = 'rounded-full flex items-center justify-center transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed';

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
  :global {
    @import '$lib/styles/variables.css';
  }

  button {
    border: none;
    cursor: pointer;
    font-size: 0;
  }

  button:disabled {
    cursor: not-allowed;
  }
</style>
