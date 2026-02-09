<script>
  import { Header, Button } from '$lib';
  import Input from '$lib/components/primitives/Input.svelte';
  import InputGroup from '$lib/components/primitives/InputGroup.svelte';
  import Select from '$lib/components/primitives/Select.svelte';
  import Collapsible from '$lib/components/primitives/Collapsible.svelte';
  import InfoIcon from '$lib/components/primitives/InfoIcon.svelte';
  import IconButton from '$lib/components/primitives/IconButton.svelte';
  import '$lib/styles/variables.css';

  // Well data
  let wellName = '';
  let wellDescription = '';
  let wellLocation = '';

  // Geometry data
  let strokeLength = '3,5';

  // Load Cell data
  let sfLoadRangeMinMv = '0,00';
  let sfLoadRangeMinKlbs = '0,00';
  let sfLoadRangeMaxMv = '2,54';
  let sfLoadRangeMaxKn = '10,00';

  // Tubing Fluid data
  let headPressure = '2';
  let pressureGradient = '0,2';

  // Taper Parameters data
  let taperRows = [
    {
      id: 1,
      type: 'Steel',
      length: '930',
      diameter: '930',
      densitie: '1737',
      elasticitie: '49,64',
      dampingRatio: '0,169'
    },
    {
      id: 2,
      type: 'fiberglass',
      length: '930',
      diameter: '930',
      densitie: '1737',
      elasticitie: '49,64',
      dampingRatio: '0,169'
    }
  ];

  const typeOptions = [
    { value: 'Steel', label: 'Steel' },
    { value: 'fiberglass', label: 'fiberglass' },
    { value: 'aluminum', label: 'Aluminum' }
  ];

  const addTaperRow = () => {
    const newId = Math.max(...taperRows.map(r => r.id)) + 1;
    taperRows = [...taperRows, {
      id: newId,
      type: 'Steel',
      length: '0',
      diameter: '0',
      densitie: '0',
      elasticitie: '0',
      dampingRatio: '0'
    }];
  };

  const deleteTaperRow = (id) => {
    taperRows = taperRows.filter(row => row.id !== id);
  };

  const resetToDefault = () => {
    console.log('Reset to default');
  };

  const calculateStrokeLength = () => {
    // Convert meters to centimeters
    const valueInMeters = parseFloat(strokeLength.replace(',', '.'));
    if (!isNaN(valueInMeters)) {
      const valueInCentimeters = valueInMeters * 100;
      strokeLength = valueInCentimeters.toString().replace('.', ',');
      console.log(`Converted ${valueInMeters}m to ${strokeLength}cm`);
    }
  };

  const applySettings = () => {
    console.log('Apply settings');
  };
</script>

<svelte:head>
  <title>Settings - Well Configuration</title>
</svelte:head>

<div class="app">
  <Header
    userName="WELL NAME Surnam"
    userStatus="Online"
    userInitial="Z"
    userName_fullName="Name Surname"
    notificationCount={3}
  />

  <main class="settings-page">
    <div class="settings-container">
      <div class="settings-sections">
        <!-- Well Section -->
        <Collapsible title="Well" open={true}>
          <div class="section-content">
            <div class="form-row">
              <div class="form-group">
                <div class="label-with-info">
                  <label>Name</label>
                  <InfoIcon tooltip="Enter the name of the well" />
                </div>
                <Input bind:value={wellName} placeholder="" />
              </div>
              <div class="form-group">
                <div class="label-with-info">
                  <label>Description</label>
                  <InfoIcon tooltip="Provide a description for the well" />
                </div>
                <Input bind:value={wellDescription} placeholder="" />
              </div>
              <div class="form-group">
                <div class="label-with-info">
                  <label>Location</label>
                  <InfoIcon tooltip="Location of the well" />
                </div>
                <Input bind:value={wellLocation} placeholder="" />
              </div>
            </div>
          </div>
        </Collapsible>

        <!-- Geometry Section -->
        <Collapsible title="Geometry" open={true}>
          <div class="section-content">
            <div class="form-row">
              <div class="form-group small">
                <div class="label-with-info">
                  <label>Stroke Length</label>
                  <InfoIcon tooltip="Length of the stroke in meters" />
                </div>
                <div class="stroke-length-container">
                  <InputGroup bind:value={strokeLength} unit="m" />
                  <IconButton
                    variant="ghost"
                    size="md"
                    ariaLabel="Calculate stroke length"
                    on:click={calculateStrokeLength}
                    class="calculate-button"
                  >
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M4 8H16M4 12H16M8 4V16M12 4V16" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                    </svg>
                  </IconButton>
                </div>
              </div>
            </div>
          </div>
        </Collapsible>

        <!-- Load Cell Section -->
        <Collapsible title="Load Cell" open={true}>
          <div class="section-content">
            <div class="label-with-info">
              <label>SF Load Range</label>
              <InfoIcon tooltip="Surface load range configuration" />
            </div>
            
            <div class="load-range-container">
              <div class="load-range-group">
                <span class="range-label">min</span>
                <div class="load-inputs">
                  <InputGroup bind:value={sfLoadRangeMinMv} unit="mV/V" />
                  <span class="separator">is</span>
                  <InputGroup bind:value={sfLoadRangeMinKlbs} unit="klbs" />
                </div>
              </div>

              <div class="load-range-group">
                <span class="range-label">max</span>
                <div class="load-inputs">
                  <InputGroup bind:value={sfLoadRangeMaxMv} unit="mV" />
                  <span class="separator">is</span>
                  <InputGroup bind:value={sfLoadRangeMaxKn} unit="kN" />
                </div>
              </div>
            </div>
          </div>
        </Collapsible>

        <!-- Tubing Fluid Section -->
        <Collapsible title="Tubing Fluid" open={true}>
          <div class="section-content">
            <div class="form-row">
              <div class="form-group">
                <div class="label-with-info">
                  <label>Head Pressure</label>
                  <InfoIcon tooltip="Head pressure in MPa" />
                </div>
                <InputGroup bind:value={headPressure} unit="MPa" />
              </div>
              <div class="form-group">
                <div class="label-with-info">
                  <label>Pressure Gradient</label>
                  <InfoIcon tooltip="Pressure gradient in psi/ft" />
                </div>
                <InputGroup bind:value={pressureGradient} unit="psi/ft" />
              </div>
              <div class="form-group">
                <div class="label-with-info">
                  <label>Pressure Gradient 2</label>
                  <InfoIcon tooltip="Secondary pressure gradient in psi/ft" />
                </div>
                <InputGroup bind:value={pressureGradient2} unit="psi/ft" />
              </div>
            </div>
          </div>
        </Collapsible>

        <!-- Taper Parameters Section -->
        <Collapsible title="Taper Parameters" open={true}>
          <div class="section-content">
            <div class="taper-table-container">
              <div class="taper-table">
                <div class="table-header">
                  <div class="header-cell">Type</div>
                  <div class="header-cell">Length</div>
                  <div class="header-cell">Diameter</div>
                  <div class="header-cell">Densitie</div>
                  <div class="header-cell">Elasticitie</div>
                  <div class="header-cell">Damping Ratio</div>
                  <div class="header-cell actions"></div>
                </div>

                {#each taperRows as row (row.id)}
                  <div class="table-row">
                    <div class="table-cell">
                      <Select bind:value={row.type} options={typeOptions} placeholder="Select type" />
                    </div>
                    <div class="table-cell">
                      <InputGroup bind:value={row.length} unit="m" type="text" />
                    </div>
                    <div class="table-cell">
                      <InputGroup bind:value={row.diameter} unit="cm" type="text" />
                    </div>
                    <div class="table-cell">
                      <InputGroup bind:value={row.densitie} unit="kg/m³" type="text" />
                    </div>
                    <div class="table-cell">
                      <InputGroup bind:value={row.elasticitie} unit="GPa" type="text" />
                    </div>
                    <div class="table-cell">
                      <InputGroup bind:value={row.dampingRatio} type="text" />
                    </div>
                    <div class="table-cell actions">
                      <IconButton 
                        variant="ghost" 
                        size="sm" 
                        ariaLabel="Add row"
                        on:click={addTaperRow}
                      >
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M10 4V16M4 10H16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                        </svg>
                      </IconButton>
                      <IconButton 
                        variant="ghost" 
                        size="sm" 
                        ariaLabel="Delete row"
                        on:click={() => deleteTaperRow(row.id)}
                        disabled={taperRows.length === 1}
                      >
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M4 5H16M8 8V14M12 8V14M5 5L6 16C6 16.5304 6.21071 17.0391 6.58579 17.4142C6.96086 17.7893 7.46957 18 8 18H12C12.5304 18 13.0391 17.7893 13.4142 17.4142C13.7893 17.0391 14 16.5304 14 16L15 5M7 5V3C7 2.73478 7.10536 2.48043 7.29289 2.29289C7.48043 2.10536 7.73478 2 8 2H12C12.2652 2 12.5196 2.10536 12.7071 2.29289C12.8946 2.48043 13 2.73478 13 3V5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                      </IconButton>
                    </div>
                  </div>
                {/each}
              </div>
            </div>
          </div>
        </Collapsible>
      </div>

      <!-- Action Buttons -->
      <div class="action-buttons">
        <Button variant="secondary" on:click={resetToDefault}>
          Reset to default
        </Button>
        <Button variant="primary" on:click={applySettings}>
          Apply
        </Button>
      </div>
    </div>
  </main>
</div>

<style>
  .app {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
  }

  .settings-page {
    flex: 1;
    padding: var(--space-6);
  }

  .settings-container {
    max-width: 1200px;
    margin: 0 auto;
  }

  .settings-sections {
    display: flex;
    flex-direction: column;
    gap: 0;
    margin-bottom: var(--space-6);
  }

  .section-content {
    display: flex;
    flex-direction: column;
    gap: var(--space-4);
  }

  .form-row {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: var(--space-4);
  }

  .form-group {
    display: flex;
    flex-direction: column;
    gap: var(--space-2);
  }

  .form-group.small {
    max-width: 200px;
  }

  .label-with-info {
    display: flex;
    align-items: center;
    gap: var(--space-2);
  }

  .label-with-info label {
    font-family: var(--font-family-base);
    font-size: var(--font-size-md);
    font-weight: var(--font-weight-medium);
    color: var(--color-text-primary);
  }

  .stroke-length-container {
    display: flex;
    align-items: flex-end;
    gap: var(--space-2);
  }

  .stroke-length-container :global(.input-group-wrapper) {
    flex: 1;
  }

  .stroke-length-container :global(.calculate-button) {
    flex-shrink: 0;
  }

  .load-range-container {
    display: flex;
    flex-direction: column;
    gap: var(--space-4);
  }

  .load-range-group {
    display: flex;
    flex-direction: column;
    gap: var(--space-2);
  }

  .range-label {
    font-family: var(--font-family-base);
    font-size: var(--font-size-sm);
    font-weight: var(--font-weight-medium);
    color: var(--color-text-secondary);
    text-transform: uppercase;
  }

  .load-inputs {
    display: flex;
    align-items: center;
    gap: var(--space-3);
    flex-wrap: wrap;
  }

  .separator {
    font-family: var(--font-family-base);
    font-size: var(--font-size-md);
    color: var(--color-text-secondary);
    padding: 0 var(--space-2);
  }

  .taper-table-container {
    overflow-x: auto;
    border-radius: 0;
    border: none;
  }

  .taper-table {
    min-width: 100%;
    display: table;
    border-collapse: collapse;
  }

  .table-header {
    display: table-row;
    background-color: transparent;
  }

  .header-cell {
    display: table-cell;
    padding: var(--space-3) var(--space-4);
    font-family: var(--font-family-base);
    font-size: var(--font-size-sm);
    font-weight: var(--font-weight-semibold);
    color: var(--color-text-primary);
    text-align: left;
    border-bottom: 1px solid var(--color-border-subtle);
  }

  .table-row {
    display: table-row;
  }

  .table-row:not(:last-child) {
    border-bottom: 1px solid var(--color-border-subtle);
  }

  .table-cell {
    display: table-cell;
    padding: var(--space-3) var(--space-4);
    vertical-align: middle;
  }

  .table-cell.actions {
    display: flex;
    gap: var(--space-2);
    align-items: center;
    justify-content: flex-end;
  }

  .action-buttons {
    display: flex;
    justify-content: flex-end;
    gap: var(--space-4);
    padding-top: var(--space-6);
    border-top: none;
  }

  @media (max-width: 768px) {
    .settings-page {
      padding: var(--space-4);
    }

    .form-row {
      grid-template-columns: 1fr;
    }

    .load-inputs {
      flex-direction: column;
      align-items: stretch;
    }

    .separator {
      text-align: center;
    }

    .action-buttons {
      flex-direction: column-reverse;
    }

    .action-buttons :global(button) {
      width: 100%;
    }

    .taper-table {
      font-size: var(--font-size-sm);
    }

    .header-cell,
    .table-cell {
      padding: var(--space-2);
    }
  }
</style>
