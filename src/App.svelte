<script>
  import { onMount, onDestroy } from 'svelte'
  import MapView from './lib/MapView.svelte'
  import { shops, categories } from './lib/shops.js'

  let activeCategories = new Set(Object.keys(categories))
  let sidebarOpen = false
  let selectedShop = null

  function toggleSidebar() {
    sidebarOpen = !sidebarOpen
  }

  function closeSidebar() {
    sidebarOpen = false
  }

  function toggleCategory(key) {
    const next = new Set(activeCategories)
    if (next.has(key)) {
      next.delete(key)
    } else {
      next.add(key)
    }
    activeCategories = next
  }

  function selectShop(shop) {
    selectedShop = selectedShop === shop ? null : shop
    sidebarOpen = false
  }

  function handleWindowClick(event) {
    if (!selectedShop) return
    if (event.target.closest('.shop-list li, .leaflet-marker-icon, .leaflet-popup')) return
    selectedShop = null
  }

  onMount(() => {
    window.addEventListener('click', handleWindowClick)
  })

  onDestroy(() => {
    window.removeEventListener('click', handleWindowClick)
  })

  $: visibleShops = shops.filter((s) => activeCategories.has(s.category))
</script>

<div class="layout">
  <header>
    <button
      class="sidebar-toggle"
      aria-label="店舗一覧を{sidebarOpen ? '閉じる' : '開く'}"
      aria-expanded={sidebarOpen}
      on:click={toggleSidebar}
    >
      <span class="bar"></span>
      <span class="bar"></span>
      <span class="bar"></span>
    </button>
    <div class="header-text">
      <h1>大阪・日本橋 PCショップマップ</h1>
      <p>でんでんタウン周辺のパソコン関連ショップをまとめた地図です。</p>
    </div>
  </header>

  <div class="body">
    <button
      class="backdrop"
      class:visible={sidebarOpen}
      aria-hidden={!sidebarOpen}
      aria-label="店舗一覧を閉じる"
      tabindex="-1"
      on:click={closeSidebar}
    ></button>

    <aside class:open={sidebarOpen}>
      <div class="filters">
        {#each Object.entries(categories) as [key, cat]}
          <button
            class="filter"
            class:active={activeCategories.has(key)}
            style="--dot:{cat.color}"
            on:click={() => toggleCategory(key)}
          >
            <span class="dot"></span>
            {cat.label}
          </button>
        {/each}
      </div>

      <ul class="shop-list">
        {#each visibleShops as shop}
          <li>
            <button
              class="shop-item"
              class:selected={selectedShop === shop}
              on:click={() => selectShop(shop)}
            >
              <span class="dot" style="background:{categories[shop.category].color}"></span>
              <div>
                <div class="name">{shop.name}</div>
                <div class="address">{shop.address}</div>
              </div>
            </button>
          </li>
        {/each}
      </ul>

      <p class="disclaimer">
        ※ピンの位置は町丁目レベルの概算です。正確な位置・営業状況は各店舗の公式情報をご確認ください。
      </p>
    </aside>

    <main>
      <MapView {activeCategories} {selectedShop} />
    </main>
  </div>
</div>

<style>
  :global(html, body, #app) {
    height: 100%;
    margin: 0;
  }

  :global(body) {
    font-family: 'Hiragino Kaku Gothic ProN', 'Yu Gothic', sans-serif;
  }

  .layout {
    display: flex;
    flex-direction: column;
    height: 100%;
  }

  header {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 0.75rem 1.25rem;
    background: #1c2833;
    color: #fff;
  }

  .header-text {
    min-width: 0;
  }

  header h1 {
    margin: 0;
    font-size: 1.2rem;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  header p {
    margin: 0.25rem 0 0;
    font-size: 0.8rem;
    color: #cfd6dd;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .sidebar-toggle {
    display: none;
    flex-direction: column;
    justify-content: center;
    gap: 4px;
    width: 32px;
    height: 32px;
    padding: 0;
    border: none;
    background: transparent;
    cursor: pointer;
    flex-shrink: 0;
  }

  .sidebar-toggle .bar {
    display: block;
    width: 100%;
    height: 2px;
    background: #fff;
    border-radius: 1px;
  }

  .body {
    flex: 1;
    display: flex;
    min-height: 0;
    position: relative;
  }

  .backdrop {
    display: none;
    position: absolute;
    inset: 0;
    z-index: 999;
    border: none;
    padding: 0;
    background: rgba(0, 0, 0, 0.4);
  }

  aside {
    width: 280px;
    flex-shrink: 0;
    display: flex;
    flex-direction: column;
    border-right: 1px solid #ddd;
    background: #fafafa;
    overflow-y: auto;
  }

  @media (max-width: 768px) {
    .sidebar-toggle {
      display: flex;
    }

    .backdrop.visible {
      display: block;
    }

    aside {
      position: absolute;
      inset: 0 auto 0 0;
      z-index: 1000;
      width: 85%;
      max-width: 320px;
      transform: translateX(-100%);
      transition: transform 0.25s ease;
      box-shadow: 2px 0 8px rgba(0, 0, 0, 0.25);
    }

    aside.open {
      transform: translateX(0);
    }
  }

  .filters {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem;
    padding: 0.75rem;
  }

  .filter {
    display: flex;
    align-items: center;
    gap: 0.35rem;
    border: 1px solid #ccc;
    background: #fff;
    border-radius: 999px;
    padding: 0.3rem 0.6rem;
    font-size: 0.75rem;
    cursor: pointer;
    opacity: 0.45;
  }

  .filter.active {
    opacity: 1;
    border-color: var(--dot);
  }

  .filter .dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--dot);
  }

  .shop-list {
    list-style: none;
    margin: 0;
    padding: 0 0.75rem;
    flex: 1;
  }

  .shop-list li {
    border-bottom: 1px solid #eee;
  }

  .shop-item {
    display: flex;
    width: 100%;
    gap: 0.5rem;
    align-items: flex-start;
    padding: 0.4rem 0.25rem;
    border: none;
    background: transparent;
    text-align: left;
    font: inherit;
    cursor: pointer;
    border-radius: 4px;
  }

  .shop-item:hover {
    background: #eef1f4;
  }

  .shop-item.selected {
    background: #e2e9f5;
  }

  .shop-list .dot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    margin-top: 0.3rem;
    flex-shrink: 0;
  }

  .name {
    font-size: 0.85rem;
    font-weight: 600;
  }

  .address {
    font-size: 0.75rem;
    color: #666;
  }

  .disclaimer {
    font-size: 0.7rem;
    color: #888;
    padding: 0.75rem;
    margin: 0;
  }

  main {
    flex: 1;
    min-width: 0;
  }
</style>
