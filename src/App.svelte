<script>
  import { onMount, onDestroy } from 'svelte'
  import MapView from './lib/MapView.svelte'
  import { shops, categories } from './lib/shops.js'
  import { isOpenNow, getTodayRange, nowMinutesJst } from './lib/hours.js'

  const GITHUB_URL = 'https://github.com/atmatjp/nihonbasi-pc-map'

  let activeCategories = new Set()
  let sidebarOpen = false
  let selectedShop = null
  let detailShop = null
  let disclaimerOpen = false
  let mapView
  let now = Date.now()
  let clockInterval
  let searchQuery = ''
  const lastUpdated = typeof __LAST_COMMIT_DATE__ !== 'undefined' ? __LAST_COMMIT_DATE__ : ''

  function openDetail(shop) {
    detailShop = shop
  }

  function closeDetail() {
    detailShop = null
  }

  function openDisclaimer() {
    disclaimerOpen = true
  }

  function closeDisclaimer() {
    disclaimerOpen = false
  }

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
    if (shop.closed) return
    selectedShop = selectedShop === shop ? null : shop
    sidebarOpen = false
  }

  function handleWindowClick(event) {
    if (!selectedShop) return
    if (event.target.closest('.shop-list li, .leaflet-marker-icon, .leaflet-popup')) return
    selectedShop = null
  }

  function handleKeydown(event) {
    if (event.key === 'Escape') {
      closeDetail()
      closeDisclaimer()
    }
  }

  function formatMinutes(min) {
    const h = Math.floor(min / 60)
    const m = min % 60
    if (h > 0 && m > 0) return `${h}時間${m}分`
    if (h > 0) return `${h}時間`
    return `${m}分`
  }

  function getHoursProgress(shop, atDate) {
    const today = getTodayRange(shop.schedule, atDate)
    if (!today) return { progress: null, state: null, caption: '' }
    const nowMin = nowMinutesJst(atDate)
    const { openMin, closeMin, openText } = today
    if (nowMin < openMin) {
      return { progress: 0, state: 'before', caption: `本日 ${openText} 開店` }
    }
    if (nowMin >= closeMin) {
      return { progress: 100, state: 'after', caption: '本日の営業は終了しました' }
    }
    return {
      progress: ((nowMin - openMin) / (closeMin - openMin)) * 100,
      state: 'open',
      caption: `閉店まであと${formatMinutes(closeMin - nowMin)}`
    }
  }

  onMount(() => {
    window.addEventListener('click', handleWindowClick)
    window.addEventListener('keydown', handleKeydown)
    clockInterval = setInterval(() => {
      now = Date.now()
    }, 30000)
  })

  onDestroy(() => {
    window.removeEventListener('click', handleWindowClick)
    window.removeEventListener('keydown', handleKeydown)
    if (clockInterval) clearInterval(clockInterval)
  })

  $: query = searchQuery.trim().toLowerCase()
  $: visibleShops = shops.filter(
    (s) =>
      (activeCategories.size === 0 || activeCategories.has(s.category)) &&
      (!query || s.name.toLowerCase().includes(query) || s.address.toLowerCase().includes(query))
  )
  $: openShops = visibleShops
    .filter((s) => !s.closed)
    .map((s) => ({
      shop: s,
      isOpenNow: isOpenNow(s.schedule, new Date(now)),
      hoursProgress: getHoursProgress(s, new Date(now))
    }))
  $: closedShops = visibleShops.filter((s) => s.closed)
</script>

<div class="layout">
  <header>
    <button
      class="sidebar-toggle"
      class:open={sidebarOpen}
      aria-label="店舗一覧を{sidebarOpen ? '閉じる' : '開く'}"
      aria-expanded={sidebarOpen}
      on:click={toggleSidebar}
    >
      <span class="bar"></span>
      <span class="bar"></span>
      <span class="bar"></span>
    </button>
    <div class="header-text">
      <h1>大阪・日本橋 PCショップマップ β</h1>
      <p>でんでんタウン周辺のパソコン関連ショップをまとめた地図です。</p>
    </div>
    <button class="header-disclaimer-link" on:click={openDisclaimer}>免責事項</button>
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
      <div class="sidebar-sticky">
        <div class="search-box">
          <svg class="search-icon" width="13" height="13" viewBox="0 0 20 20" aria-hidden="true">
            <circle cx="9" cy="9" r="6.5" fill="none" stroke="currentColor" stroke-width="1.6" />
            <line x1="13.6" y1="13.6" x2="18" y2="18" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
          </svg>
          <input type="search" placeholder="店舗名・住所で検索" bind:value={searchQuery} />
        </div>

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
      </div>

      <div class="sidebar-scroll">
        <ul class="shop-list">
          {#each openShops as { shop, isOpenNow, hoursProgress }}
            <li>
              <button
                class="shop-row"
                class:selected={selectedShop === shop}
                on:click={() => selectShop(shop)}
              >
                {#if isOpenNow !== null}
                  <span class="status-badge" class:open={isOpenNow} class:shut={!isOpenNow}>
                    {isOpenNow ? '営業中' : '営業終了'}
                  </span>
                {/if}
                <span class="dot" style="background:{categories[shop.category].color}"></span>
                <div class="shop-row-body">
                  <div class="name">{shop.name}</div>
                  <div class="address">{shop.address}</div>
                  {#if shop.hoursText}<div class="hours">{shop.hoursText}</div>{/if}
                  {#if hoursProgress.progress !== null}
                    <div class="hours-progress">
                      <div class="hours-progress-track">
                        <div
                          class="hours-progress-fill"
                          class:before={hoursProgress.state === 'before'}
                          class:open={hoursProgress.state === 'open'}
                          class:after={hoursProgress.state === 'after'}
                          style="width:{hoursProgress.progress}%"
                        ></div>
                      </div>
                      <div class="hours-progress-caption">{hoursProgress.caption}</div>
                    </div>
                  {/if}
                </div>
              </button>
            </li>
          {/each}

          {#if !openShops.length}
            <li class="empty">該当する店舗がありません</li>
          {/if}
        </ul>

        {#if closedShops.length}
          <details class="closed-section">
            <summary>閉店・撤退した店舗 <span class="count">{closedShops.length}</span></summary>
            <ul class="shop-list">
              {#each closedShops as shop}
                <li>
                  <div class="shop-row closed">
                    <span class="dot" style="background:{categories[shop.category].color}"></span>
                    <div class="shop-row-body">
                      <div class="name-row">
                        <span class="name">{shop.name}</span>
                        <span class="closed-tag">閉店</span>
                      </div>
                      <div class="address">{shop.address}</div>
                      {#if shop.closedNote}
                        <div class="closed-note">{shop.closedNote}</div>
                      {/if}
                    </div>
                  </div>
                </li>
              {/each}
            </ul>
          </details>
        {/if}

        <p class="disclaimer">
          ※営業時間・閉店情報は調査時点のものです。最新の営業状況は各店舗の公式情報をご確認ください。
          {#if lastUpdated}<br />最終更新日: {lastUpdated}{/if}
        </p>
      </div>
    </aside>

    <main>
      <MapView bind:this={mapView} {selectedShop} onDetail={openDetail} />
    </main>
  </div>

  <nav class="bottom-nav">
    <button class="bottom-nav-item" aria-label="地図を拡大" on:click={() => mapView && mapView.zoomIn()}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="12" y1="8" x2="12" y2="16"></line>
        <line x1="8" y1="12" x2="16" y2="12"></line>
      </svg>
      <span>拡大</span>
    </button>
    <button class="bottom-nav-item" aria-label="地図を縮小" on:click={() => mapView && mapView.zoomOut()}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="8" y1="12" x2="16" y2="12"></line>
      </svg>
      <span>縮小</span>
    </button>
    <button class="bottom-nav-item" aria-label="地図ページを表示" on:click={closeSidebar}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"></polygon>
        <line x1="8" y1="2" x2="8" y2="18"></line>
        <line x1="16" y1="6" x2="16" y2="22"></line>
      </svg>
      <span>地図</span>
    </button>
    <button class="bottom-nav-item" aria-label="免責事項" on:click={openDisclaimer}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="12" y1="16" x2="12" y2="12"></line>
        <line x1="12" y1="8" x2="12" y2="8"></line>
      </svg>
      <span>免責事項</span>
    </button>
    <button
      class="bottom-nav-item"
      aria-label="店舗一覧を{sidebarOpen ? '閉じる' : '開く'}"
      aria-expanded={sidebarOpen}
      on:click={toggleSidebar}
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <line x1="3" y1="6" x2="21" y2="6"></line>
        <line x1="3" y1="12" x2="21" y2="12"></line>
        <line x1="3" y1="18" x2="21" y2="18"></line>
      </svg>
      <span>メニュー</span>
    </button>
  </nav>

  {#if detailShop}
    <button class="lightbox-backdrop" aria-label="閉じる" on:click={closeDetail}></button>
    <div class="lightbox" role="dialog" aria-modal="true" aria-label="{detailShop.name}の詳細">
      <button class="lightbox-close" aria-label="閉じる" on:click={closeDetail}>&times;</button>

      <div class="lightbox-header">
        <span class="dot" style="background:{categories[detailShop.category].color}"></span>
        <h2>{detailShop.name}</h2>
      </div>
      <span class="lightbox-cat" style="color:{categories[detailShop.category].color}">
        {categories[detailShop.category].label}
      </span>

      <dl class="lightbox-facts">
        <dt>住所</dt>
        <dd>{detailShop.address}</dd>
        {#if detailShop.tel}
          <dt>電話</dt>
          <dd><a href="tel:{detailShop.tel}">{detailShop.tel}</a></dd>
        {/if}
        {#if detailShop.note}
          <dt>メモ</dt>
          <dd>{detailShop.note}</dd>
        {/if}
        {#if detailShop.website}
          <dt>公式サイト</dt>
          <dd><a href={detailShop.website} target="_blank" rel="noreferrer">{detailShop.website} ↗</a></dd>
        {/if}
      </dl>

      <div class="lightbox-map">
        <iframe
          title="{detailShop.name}の地図"
          src="https://www.google.com/maps?q={detailShop.lat},{detailShop.lng}&z=18&output=embed"
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>

      <a
        class="lightbox-gmap-link"
        href="https://www.google.com/maps/search/?api=1&query={detailShop.lat},{detailShop.lng}"
        target="_blank"
        rel="noreferrer"
      >
        Google マップで開く ↗
      </a>
    </div>
  {/if}

  {#if disclaimerOpen}
    <button class="lightbox-backdrop" aria-label="閉じる" on:click={closeDisclaimer}></button>
    <div class="lightbox" role="dialog" aria-modal="true" aria-label="免責事項">
      <button class="lightbox-close" aria-label="閉じる" on:click={closeDisclaimer}>&times;</button>
      <h2>免責事項</h2>
      <ul class="disclaimer-list">
        <li>本サイトは個人が独自に作成した非公式のファンサイトです。掲載している各店舗・施設・自治体・企業とは一切関係ありません。</li>
        <li>
          店舗情報（住所・営業時間・営業状況・電話番号等）は調査時点のものであり、正確性・最新性を保証するものではありません。ご来店の際は必ず各店舗の公式情報をご確認ください。
        </li>
        <li>地図データは OpenStreetMap の貢献者、および Google マップの情報を利用しています。</li>
        <li>本サイトの情報を利用したことにより生じたいかなる損害についても、作成者は一切の責任を負いません。</li>
        <li>
          ソースコードは <a href={GITHUB_URL} target="_blank" rel="noreferrer">GitHub</a> で公開しています。
        </li>
      </ul>
    </div>
  {/if}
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
    transition:
      transform 0.25s ease,
      opacity 0.25s ease;
  }

  .sidebar-toggle.open .bar:nth-child(1) {
    transform: translateY(6px) rotate(45deg);
  }

  .sidebar-toggle.open .bar:nth-child(2) {
    opacity: 0;
  }

  .sidebar-toggle.open .bar:nth-child(3) {
    transform: translateY(-6px) rotate(-45deg);
  }

  .header-disclaimer-link {
    flex-shrink: 0;
    margin-left: auto;
    border: 1px solid rgba(255, 255, 255, 0.4);
    background: transparent;
    color: #fff;
    border-radius: 999px;
    padding: 0.3rem 0.75rem;
    font-size: 0.75rem;
    white-space: nowrap;
    cursor: pointer;
  }

  .header-disclaimer-link:hover {
    background: rgba(255, 255, 255, 0.1);
  }

  .bottom-nav {
    display: none;
    position: fixed;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 1500;
    background: #fff;
    border-top: 1px solid #ddd;
    padding-bottom: env(safe-area-inset-bottom);
  }

  .bottom-nav-item {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2px;
    padding: 0.4rem 0 0.3rem;
    border: none;
    background: transparent;
    color: #444;
    font-size: 0.6rem;
    text-decoration: none;
    cursor: pointer;
  }

  .bottom-nav-item svg {
    width: 20px;
    height: 20px;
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
    width: 360px;
    flex-shrink: 0;
    display: flex;
    flex-direction: column;
    border-right: 1px solid #ddd;
    background: #f3f4f6;
    overflow: hidden;
  }

  .sidebar-sticky {
    flex-shrink: 0;
    background: #fff;
    border-bottom: 1px solid #e5e5e5;
  }

  .sidebar-scroll {
    flex: 1;
    overflow-y: auto;
  }

  @media (max-width: 768px) {
    .sidebar-toggle {
      display: flex;
    }

    .header-disclaimer-link {
      display: none;
    }

    .backdrop.visible {
      display: block;
    }

    aside {
      position: absolute;
      inset: 0;
      z-index: 1000;
      width: 100%;
      transform: translateX(-100%);
      transition: transform 0.25s ease;
      box-shadow: 2px 0 8px rgba(0, 0, 0, 0.25);
    }

    aside.open {
      transform: translateX(0);
    }

    .sidebar-scroll {
      padding-bottom: 54px;
    }

    .bottom-nav {
      display: flex;
    }
  }

  .search-box {
    position: relative;
    margin: 0.65rem 0.75rem;
  }

  .search-box input {
    width: 100%;
    box-sizing: border-box;
    padding: 0.35rem 0.5rem 0.35rem 1.8rem;
    border: 1px solid #ccc;
    border-radius: 6px;
    font-size: 0.8rem;
  }

  .search-box input::-webkit-search-cancel-button {
    -webkit-appearance: none;
  }

  .search-icon {
    position: absolute;
    left: 0.55rem;
    top: 50%;
    transform: translateY(-50%);
    color: #999;
    pointer-events: none;
  }

  .filters {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem;
    padding: 0 0.75rem 0.65rem;
  }

  .filter {
    display: flex;
    align-items: center;
    gap: 0.35rem;
    border: 2px solid #ddd;
    background: #fff;
    border-radius: 999px;
    padding: 0.3rem 0.6rem;
    font-size: 0.75rem;
    cursor: pointer;
  }

  .filter.active {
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
    padding: 0;
  }

  .shop-list li {
    border-bottom: 1px solid #e8e8e8;
  }

  .shop-row {
    display: flex;
    width: 100%;
    gap: 0.5rem;
    align-items: flex-start;
    padding: 0.5rem 0.75rem;
    border: none;
    background: transparent;
    text-align: left;
    font: inherit;
    cursor: pointer;
  }

  .shop-row:hover {
    background: #e9edf2;
  }

  .shop-row.selected {
    background: #dfe7f4;
  }

  .shop-row.closed {
    cursor: default;
    opacity: 0.6;
  }

  .shop-row.closed .name {
    text-decoration: line-through;
  }

  .shop-row-body {
    flex: 1;
    min-width: 0;
  }

  .dot {
    width: 9px;
    height: 9px;
    border-radius: 50%;
    margin-top: 0.3rem;
    flex-shrink: 0;
  }

  .status-badge {
    flex-shrink: 0;
    width: 3.4em;
    margin-top: 0.1rem;
    padding: 1px 0;
    border-radius: 3px;
    text-align: center;
    font-size: 0.6rem;
    font-weight: 700;
    color: #fff;
  }

  .status-badge.open {
    background: #2e9e44;
  }

  .status-badge.shut {
    background: #c0392b;
  }

  .name {
    font-size: 0.85rem;
    font-weight: 600;
  }

  .address {
    font-size: 0.75rem;
    color: #666;
  }

  .hours {
    margin-top: 0.15rem;
    font-size: 0.7rem;
    color: #888;
  }

  .hours-progress {
    margin-top: 0.3rem;
  }

  .hours-progress-track {
    width: 100%;
    height: 5px;
    border-radius: 3px;
    background: #e2e2e2;
    overflow: hidden;
  }

  .hours-progress-fill {
    height: 100%;
    border-radius: 3px;
  }

  .hours-progress-fill.open {
    background: #2e9e44;
  }

  .hours-progress-fill.before,
  .hours-progress-fill.after {
    background: #bbb;
  }

  .hours-progress-caption {
    margin-top: 0.15rem;
    font-size: 0.68rem;
    color: #888;
  }

  .closed-tag {
    display: inline-block;
    margin-left: 0.35rem;
    padding: 0 0.35rem;
    border-radius: 3px;
    background: #999;
    color: #fff;
    font-size: 0.65rem;
    font-weight: 600;
    text-decoration: none;
    vertical-align: middle;
  }

  .closed-note {
    font-size: 0.7rem;
    color: #999;
  }

  .name-row {
    display: flex;
    align-items: center;
  }

  .empty {
    list-style: none;
    padding: 1.5rem 0.75rem;
    font-size: 0.8rem;
    color: #999;
    text-align: center;
  }

  .closed-section summary {
    cursor: pointer;
    list-style: none;
    display: flex;
    align-items: center;
    gap: 0.4rem;
    padding: 0.5rem 0.75rem;
    font-size: 0.75rem;
    font-weight: 600;
    color: #777;
    border-top: 1px solid #ddd;
  }

  .closed-section summary::-webkit-details-marker {
    display: none;
  }

  .closed-section summary::before {
    content: '▸';
    display: inline-block;
    font-size: 0.65rem;
    color: #aaa;
    transition: transform 0.15s;
  }

  .closed-section[open] summary::before {
    transform: rotate(90deg);
  }

  .closed-section .count {
    background: #ddd;
    color: #555;
    border-radius: 999px;
    padding: 0 0.4rem;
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

  .lightbox-backdrop {
    position: fixed;
    inset: 0;
    z-index: 2000;
    border: none;
    padding: 0;
    background: rgba(0, 0, 0, 0.55);
  }

  .lightbox {
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    z-index: 2001;
    width: min(420px, calc(100vw - 2rem));
    max-height: calc(100vh - 2rem);
    overflow-y: auto;
    background: #fff;
    border-radius: 8px;
    padding: 1.25rem;
    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.35);
  }

  .lightbox-close {
    position: absolute;
    top: 0.5rem;
    right: 0.5rem;
    width: 28px;
    height: 28px;
    border: none;
    background: transparent;
    font-size: 1.4rem;
    line-height: 1;
    color: #888;
    cursor: pointer;
  }

  .lightbox-close:hover {
    color: #333;
  }

  .lightbox-header {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding-right: 1.5rem;
  }

  .lightbox-header .dot {
    width: 12px;
    height: 12px;
    border-radius: 50%;
    flex-shrink: 0;
  }

  .lightbox-header h2 {
    margin: 0;
    font-size: 1.1rem;
  }

  .lightbox-cat {
    display: inline-block;
    margin: 0.3rem 0 0.75rem;
    font-size: 0.8rem;
    font-weight: 600;
  }

  .lightbox-facts {
    margin: 0 0 1rem;
    font-size: 0.85rem;
  }

  .lightbox-facts dt {
    color: #888;
    font-size: 0.7rem;
    margin-top: 0.5rem;
  }

  .lightbox-facts dd {
    margin: 0.1rem 0 0;
  }

  .lightbox-map {
    width: 100%;
    aspect-ratio: 4 / 3;
    border-radius: 6px;
    overflow: hidden;
    border: 1px solid #eee;
  }

  .lightbox-map iframe {
    width: 100%;
    height: 100%;
    border: none;
  }

  .lightbox-gmap-link {
    display: block;
    text-align: center;
    margin-top: 0.75rem;
    padding: 0.5rem;
    border-radius: 6px;
    background: #1c2833;
    color: #fff;
    font-size: 0.85rem;
    font-weight: 600;
    text-decoration: none;
  }

  .lightbox-gmap-link:hover {
    background: #2a3b4d;
  }

  .disclaimer-list {
    margin: 0.75rem 0 0;
    padding-left: 1.1rem;
    font-size: 0.82rem;
    line-height: 1.6;
    color: #333;
  }

  .disclaimer-list li {
    margin-bottom: 0.6rem;
  }
</style>
