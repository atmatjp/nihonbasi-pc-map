<script>
  import { onMount, onDestroy } from 'svelte'
  import L from 'leaflet'
  import 'leaflet/dist/leaflet.css'
  import { shops, categories } from './shops.js'

  import redMarker from '../assets/markers/red.png'
  import blueMarker from '../assets/markers/blue.png'
  import greenMarker from '../assets/markers/green.png'
  import violetMarker from '../assets/markers/violet.png'
  import markerShadow from '../assets/markers/shadow.png'

  const markerImages = {
    red: redMarker,
    blue: blueMarker,
    green: greenMarker,
    violet: violetMarker
  }

  export let selectedShop = null
  export let onDetail = () => {}

  let mapEl
  let map
  let markerLayer
  let markerByShop = new Map()

  const NIPPONBASHI_CENTER = [34.6608, 135.5060]

  const icons = Object.fromEntries(
    Object.entries(categories).map(([key, cat]) => [
      key,
      L.icon({
        iconUrl: markerImages[cat.marker],
        shadowUrl: markerShadow,
        iconSize: [25, 41],
        iconAnchor: [12, 41],
        popupAnchor: [1, -34],
        shadowSize: [41, 41]
      })
    ])
  )

  function renderMarkers() {
    if (!markerLayer) return
    markerLayer.clearLayers()
    markerByShop = new Map()
    for (const shop of shops) {
      if (shop.closed) continue
      const cat = categories[shop.category]
      const marker = L.marker([shop.lat, shop.lng], { icon: icons[shop.category] })
      marker.bindPopup(
        `<div class="pc-map-popup">
           <strong>${shop.name}</strong>
           <span class="cat" style="color:${cat.color}">${cat.label}</span>
           <p>${shop.address}</p>
           ${shop.tel ? `<p>TEL: ${shop.tel}</p>` : ''}
           ${shop.note ? `<p class="note">${shop.note}</p>` : ''}
           ${shop.website ? `<p><a href="${shop.website}" target="_blank" rel="noreferrer">公式サイト ↗</a></p>` : ''}
           <button type="button" class="popup-detail-link">詳細</button>
         </div>`
      )
      marker.on('popupopen', (e) => {
        const el = e.popup.getElement()
        const btn = el && el.querySelector('.popup-detail-link')
        if (!btn || btn.dataset.bound) return
        btn.dataset.bound = 'true'
        L.DomEvent.on(btn, 'click', (evt) => {
          L.DomEvent.stopPropagation(evt)
          onDetail(shop)
        })
      })
      marker.addTo(markerLayer)
      markerByShop.set(shop, marker)
    }
  }

  onMount(() => {
    map = L.map(mapEl, {
      center: NIPPONBASHI_CENTER,
      zoom: 16,
      zoomControl: false
    })

    L.control.zoom({ position: 'bottomright' }).addTo(map)

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19
    }).addTo(map)

    markerLayer = L.layerGroup().addTo(map)
    renderMarkers()
  })

  onDestroy(() => {
    if (map) map.remove()
  })

  export function zoomIn() {
    if (map) map.zoomIn()
  }

  export function zoomOut() {
    if (map) map.zoomOut()
  }

  $: if (map) {
    if (selectedShop) {
      const marker = markerByShop.get(selectedShop)
      if (marker) {
        map.panTo(marker.getLatLng())
        marker.openPopup()
      }
    } else {
      map.closePopup()
    }
  }
</script>

<div class="map" bind:this={mapEl}></div>

<style>
  .map {
    width: 100%;
    height: 100%;
  }

  :global(.pc-map-popup) {
    font-size: 0.85rem;
    line-height: 1.4;
  }

  :global(.pc-map-popup strong) {
    display: block;
    font-size: 0.95rem;
  }

  :global(.pc-map-popup .cat) {
    display: inline-block;
    font-size: 0.75rem;
    font-weight: 600;
    margin-bottom: 0.25rem;
  }

  :global(.pc-map-popup p) {
    margin: 0.15rem 0;
  }

  :global(.pc-map-popup .note) {
    color: #666;
  }

  :global(.popup-detail-link) {
    display: block;
    width: 100%;
    margin-top: 0.5rem;
    padding: 0.3rem 0;
    border: 1px solid #1c2833;
    border-radius: 4px;
    background: #fff;
    color: #1c2833;
    font-size: 0.75rem;
    font-weight: 600;
    cursor: pointer;
  }

  :global(.popup-detail-link:hover) {
    background: #1c2833;
    color: #fff;
  }

  @media (max-width: 768px) {
    :global(.leaflet-control-zoom) {
      display: none;
    }
  }
</style>
