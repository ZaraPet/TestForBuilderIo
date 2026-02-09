<script>
  import { cn } from '$lib/utils/classNameUtils';

  export let variant = 'primary'; // 'primary' | 'secondary'
  export let size = 'md'; // 'sm' | 'md' | 'lg'
  export let disabled = false;
  export let type = 'button';
  export let class_ = '';

  const variants = {
    primary: 'bg-[#08F] text-white hover:bg-blue-600 active:bg-blue-700',
    secondary: 'bg-white text-gray-900 border border-gray-300 hover:bg-gray-50 active:bg-gray-100'
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2.5 text-base',
    lg: 'px-6 py-3 text-lg'
  };

  const baseClass = 'font-roboto font-400 rounded transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed';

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
  :global {
    @import '$lib/styles/variables.css';
  }

  button {
    font-family: var(--font-family-secondary);
    font-size: var(--font-size-18);
    font-weight: 400;
    line-height: 1;
    border: none;
    cursor: pointer;
  }
</style>
