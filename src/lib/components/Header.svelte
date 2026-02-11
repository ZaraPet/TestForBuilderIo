<script>
  import Badge from './primitives/Badge.svelte';
  import IconButton from './primitives/IconButton.svelte';
  import '$lib/styles/variables.css';

  export let userName = 'WELL NAME';
  export let userStatus = 'Online';
  export let userInitial = 'Z';
  export let userName_fullName = 'Name Surname';
  export let notificationCount = 3;
  export let userAvatarSrc = 'https://api.builder.io/api/v1/image/assets/TEMP/e408e897f7af1991112db1fc981524ea947105ae?width=64';

  let showUserMenu = false;

  const handleSettingsClick = () => {
    window.location.href = '/settings';
  };

  const handleNotificationsClick = () => {
    console.log('Notifications clicked');
  };

  const handleUserClick = () => {
    showUserMenu = !showUserMenu;
  };
</script>

<header class="header">
  <div class="left-section">
    <!-- Logo -->
    <div class="logo">
      <svg width="51" height="43" viewBox="0 0 51 43" fill="none" xmlns="http://www.w3.org/2000/svg">
        <mask id="path-1-inside-1_76_5864" fill="white">
          <path d="M0 0H50.8601V42.4863H0V0Z" />
        </mask>
        <path
          d="M50.8601 0H49.8601V42.4863H50.8601H51.8601V0H50.8601Z"
          fill="#E1E6EB"
          mask="url(#path-1-inside-1_76_5864)"
        />
        <path
          d="M34.8088 15.5438C25.7954 9.66822 18.531 15.6613 16.5533 19.3042C16.5533 19.3042 9.02323 17.5415 5.14365 2.5C0.582437 20.9456 10.9991 35.0774 23.5132 39.9863C21.4598 15.1913 34.8088 15.5438 34.8088 15.5438Z"
          fill="#222222"
        />
      </svg>
    </div>

    <!-- Branding -->
    <div class="branding">
      <div class="brand-name">{userName}</div>
      <div class="brand-status">{userStatus}</div>
    </div>
  </div>

  <div class="right-section">
    <!-- Settings Icon -->
    <IconButton
      variant="ghost"
      size="md"
      ariaLabel="Settings"
      on:click={handleSettingsClick}
      class="icon-button"
    >
      <svg width="42" height="42" viewBox="0 0 42 42" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="42" height="42" fill="white" />
        <path
          d="M37.057 23.0562C37.1469 22.4 37.1919 21.7219 37.1919 21C37.1919 20.3 37.1469 19.6 37.0345 18.9438L41.5997 15.4875C42.0045 15.1812 42.1169 14.5906 41.8696 14.1531L37.5517 6.89062C37.2819 6.40938 36.7196 6.25625 36.2249 6.40937L30.8501 8.50937C29.7256 7.67812 28.5337 6.97812 27.2069 6.45312L26.3973 0.896875C26.3073 0.371875 25.8576 0 25.3178 0H16.6822C16.1424 0 15.7151 0.371875 15.6252 0.896875L14.8156 6.45312C13.4888 6.97812 12.2744 7.7 11.1724 8.50937L5.7976 6.40937C5.30285 6.23437 4.74063 6.40938 4.47077 6.89062L0.175413 14.1531C-0.094452 14.6125 -0.00449722 15.1812 0.445278 15.4875L5.01049 18.9438C4.89805 19.6 4.8081 20.3219 4.8081 21C4.8081 21.6781 4.85307 22.4 4.96552 23.0562L0.4003 26.5125C-0.00449719 26.8188 -0.116941 27.4094 0.130436 27.8469L4.44828 35.1094C4.71814 35.5906 5.28036 35.7438 5.77511 35.5906L11.1499 33.4906C12.2744 34.3219 13.4663 35.0219 14.7931 35.5469L15.6027 41.1031C15.7151 41.6281 16.1424 42 16.6822 42H25.3178C25.8576 42 26.3073 41.6281 26.3748 41.1031L27.1844 35.5469C28.5112 35.0219 29.7256 34.3219 30.8276 33.4906L36.2024 35.5906C36.6972 35.7656 37.2594 35.5906 37.5292 35.1094L41.8471 27.8469C42.1169 27.3656 42.0045 26.8188 41.5772 26.5125L37.057 23.0562ZM21 28.875C16.5472 28.875 12.904 25.3313 12.904 21C12.904 16.6688 16.5472 13.125 21 13.125C25.4528 13.125 29.096 16.6688 29.096 21C29.096 25.3313 25.4528 28.875 21 28.875Z"
          fill="#6B737A"
        />
      </svg>
    </IconButton>

    <!-- Notifications -->
    <div class="notification-container">
      <IconButton
        variant="ghost"
        size="md"
        ariaLabel="Notifications"
        on:click={handleNotificationsClick}
        class="icon-button"
      >
        <svg width="33" height="38" viewBox="0 0 33 38" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M12.5746 34.1003C12.5746 36.0735 14.1711 37.67 16.1443 37.67C18.1175 37.67 19.714 36.0735 19.714 34.1003H12.5746ZM28.4857 26.5843V16.1443C28.4857 10.3144 24.4496 5.43524 18.9964 4.1437V2.85216C18.9964 1.2736 17.7228 0 16.1443 0C14.5657 0 13.2921 1.2736 13.2921 2.85216V4.1437C7.83895 5.43524 3.80288 10.3144 3.80288 16.1443V26.5843L0 30.3871V32.2886H32.2886V30.3871L28.4857 26.5843Z"
            fill="#6B737A"
          />
        </svg>
      </IconButton>
      {#if notificationCount > 0}
        <Badge variant="default" size="md" class="notification-badge">
          {notificationCount}
        </Badge>
      {/if}
    </div>

    <!-- User Info -->
    <div class="user-section" on:click={handleUserClick} role="button" tabindex="0">
      <Badge variant="primary" size="md" class="user-initial">
        {userInitial}
      </Badge>
      <div class="user-avatar">
        <img src={userAvatarSrc} alt="User avatar" />
      </div>
      <div class="user-name">{userName_fullName}</div>
    </div>
  </div>
</header>

<style>
  .header {
    display: flex;
    width: 100%;
    height: 72px;
    align-items: center;
    gap: var(--space-8);
    padding: 0 var(--space-5);
    background-color: var(--color-bg-surface);
    border-bottom: 1px solid var(--color-border-subtle);
    box-shadow: var(--shadow-xs);
  }

  .left-section {
    display: flex;
    align-items: center;
    gap: var(--space-3);
    flex: 0 0 auto;
  }

  .logo {
    display: flex;
    padding-right: var(--space-3);
    border-right: 1px solid var(--color-border-subtle);
    height: 100%;
    align-items: center;
  }

  .logo svg {
    width: 51px;
    height: 43px;
  }

  .branding {
    display: flex;
    flex-direction: column;
    gap: 0;
  }

  .brand-name {
    font-family: var(--font-family-base);
    font-size: var(--font-size-lg);
    font-weight: var(--font-weight-medium);
    color: var(--color-text-primary);
    line-height: 1;
  }

  .brand-status {
    font-family: var(--font-family-base);
    font-size: var(--font-size-sm);
    font-weight: var(--font-weight-regular);
    color: var(--color-text-secondary);
    line-height: 1;
  }

  .right-section {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: var(--space-6);
    flex: 1;
    margin-left: auto;
  }

  .notification-container {
    position: relative;
    display: flex;
    align-items: center;
  }

  .notification-badge {
    position: absolute;
    top: calc(-1 * var(--space-2));
    right: calc(-1 * var(--space-2));
    width: 29px;
    height: 29px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: var(--font-size-sm);
    color: var(--color-text-primary);
  }

  .user-section {
    display: flex;
    justify-content: flex-end;
    align-items: center;
    gap: var(--space-3);
    cursor: pointer;
    flex-direction: row;
  }

  .user-initial {
    width: 42px;
    height: 42px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: var(--font-family-base);
    font-size: var(--font-size-lg);
    font-weight: var(--font-weight-medium);
  }

  .user-avatar {
    width: 32px;
    height: 32px;
    border-radius: var(--radius-full);
    overflow: hidden;
    flex-shrink: 0;
  }

  .user-avatar img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    opacity: var(--opacity-muted);
  }

  .user-name {
    font-family: var(--font-family-base);
    font-size: var(--font-size-lg);
    font-weight: var(--font-weight-regular);
    color: var(--color-text-primary);
    white-space: nowrap;
  }

  .icon-button {
    padding: 0;
  }

  /* Responsive Design */
  @media (max-width: 768px) {
    .header {
      gap: var(--space-4);
      padding: 0 var(--space-4);
    }

    .branding {
      display: none;
    }

    .user-name {
      display: none;
    }

    .right-section {
      gap: var(--space-4);
    }
  }

  @media (max-width: 480px) {
    .header {
      height: 64px;
      gap: var(--space-3);
      padding: 0 var(--space-3);
    }

    .user-initial {
      display: none;
    }

    .right-section {
      gap: var(--space-2);
    }
  }
</style>
