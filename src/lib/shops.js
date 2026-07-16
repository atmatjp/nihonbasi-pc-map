// 大阪・日本橋(でんでんタウン)周辺の主なPC関連ショップ
// 座標は国土地理院(GSI)住所検索API(msearch.gsi.go.jp)で
// 各店舗の番地までの住所を個別にジオコーディングした実測値です。
// 正確な位置・営業状況は各店舗の公式情報をご確認ください。

export const categories = {
  parts: { label: 'パーツ・自作', color: '#d63e2a', marker: 'red' },
  used: { label: '中古・ジャンク', color: '#2a81cb', marker: 'blue' },
  general: { label: '総合家電・PC', color: '#72b026', marker: 'green' },
  support: { label: 'サポート・サービス', color: '#6e6eec', marker: 'violet' }
}

export const shops = [
  {
    name: 'PCワンズ',
    category: 'parts',
    address: '大阪市浪速区日本橋4-12-1',
    tel: '06-6630-4444',
    lat: 34.659557,
    lng: 135.505722,
    note: '自作PCパーツ・BTOで定評のある専門店'
  },
  {
    name: 'じゃんぱら 日本橋4号店',
    category: 'used',
    address: '大阪市浪速区日本橋4-16-1',
    lat: 34.660378,
    lng: 135.505051,
    note: '中古スマホ・PC買取販売'
  },
  {
    name: 'WANTED',
    category: 'used',
    address: '大阪市浪速区日本橋4-9-6',
    lat: 34.660355,
    lng: 135.506577,
    note: 'ジャンク・中古パーツ'
  },
  {
    name: '千石電商 大阪日本橋店',
    category: 'parts',
    address: '大阪市浪速区日本橋4-6-13 NTビル1F',
    tel: '06-6649-2001',
    lat: 34.659000,
    lng: 135.506622,
    note: '電子部品・工具の総合専門店'
  },
  {
    name: 'シリコンハウス共立',
    category: 'parts',
    address: '大阪市浪速区日本橋5-8-26',
    tel: '06-6644-4446',
    lat: 34.658100,
    lng: 135.505890,
    note: '電子部品・キット類の専門店'
  },
  {
    name: '上新電機 日本橋本館',
    category: 'general',
    address: '大阪市浪速区日本橋4-9-1',
    lat: 34.660789,
    lng: 135.506653,
    note: 'でんでんタウンの大型家電量販店'
  },
  {
    name: 'TWOTOP 日本橋店',
    category: 'parts',
    address: '大阪市浪速区日本橋4-15-18',
    lat: 34.660976,
    lng: 135.504959,
    note: 'BTOパソコン・自作パーツ'
  },
  {
    name: 'ソフマップ ZAURUS 1号店',
    category: 'used',
    address: '大阪市浪速区日本橋3-6-18',
    lat: 34.662689,
    lng: 135.505112,
    note: '中古スマホ・ジャンク中心'
  },
  {
    name: 'ソフマップ ZAURUS 2号店',
    category: 'used',
    address: '大阪市浪速区日本橋3-6-25',
    lat: 34.663033,
    lng: 135.505508,
    note: '中古スマホ・ジャンク中心'
  },
  {
    name: 'PCコンフル 大阪日本橋店',
    category: 'used',
    address: '大阪市浪速区日本橋3-8-22',
    lat: 34.662254,
    lng: 135.505035,
    note: '中古ノートPC・スマホ・タブレット専門店'
  },
  {
    name: 'ショップインバース 日本橋1号店',
    category: 'used',
    address: '大阪市浪速区日本橋4-15-20',
    tel: '06-4396-6860',
    lat: 34.661160,
    lng: 135.504959,
    note: '中古パソコン専門店'
  },
  {
    name: 'ドスパラ 大阪・なんば店',
    category: 'parts',
    address: '大阪市浪速区日本橋3-6-22',
    lat: 34.663044,
    lng: 135.505203,
    note: 'BTOパソコン専門店'
  },
  {
    name: 'エプソン認定サービスステーション',
    category: 'support',
    address: '大阪市浪速区日本橋3-7-16',
    lat: 34.661884,
    lng: 135.505493,
    note: 'プリンター等の修理受付'
  },
  {
    name: 'ソフマップ 1号店',
    category: 'general',
    address: '大阪市浪速区日本橋5-7-17',
    lat: 34.656769,
    lng: 135.505798,
    note: '新品PC・周辺機器'
  },
  {
    name: 'ソフマップ 2号店',
    category: 'used',
    address: '大阪市浪速区日本橋5-12-8',
    lat: 34.656509,
    lng: 135.505539,
    note: '中古・買取センター'
  },
  {
    name: 'イオシス 日本橋店',
    category: 'used',
    address: '大阪市浪速区日本橋5-10-1',
    lat: 34.658691,
    lng: 135.505661,
    note: '中古スマホ・PC買取販売'
  },
  {
    name: 'じゃんぱら 日本橋3号店',
    category: 'used',
    address: '大阪市浪速区日本橋5-11-5',
    lat: 34.657734,
    lng: 135.505630,
    note: '中古スマホ・PC買取販売'
  },
  {
    name: 'バスアンドタグ',
    category: 'used',
    address: '大阪市浪速区日本橋5-12-3 恵美須町MTビル',
    tel: '06-6632-1702',
    lat: 34.656944,
    lng: 135.505569,
    note: '日本橋最古参の中古PCショップ'
  },
  {
    name: 'フレンズ2号店',
    category: 'used',
    address: '大阪市中央区日本橋2-1-5',
    lat: 34.664639,
    lng: 135.508865,
    note: '中古・ジャンクパーツ'
  },
  {
    name: 'イオシス 日本橋2号店',
    category: 'used',
    address: '大阪市中央区日本橋2-5-14',
    lat: 34.664940,
    lng: 135.505539,
    note: '中古スマホ・PC買取販売'
  },
  {
    name: 'じゃんぱら 日本橋2号店',
    category: 'used',
    address: '大阪市中央区日本橋2-2-20',
    lat: 34.665165,
    lng: 135.507034,
    note: '中古スマホ・PC買取販売'
  },
  {
    name: 'Faith 日本橋本店',
    category: 'parts',
    address: '大阪市中央区日本橋1-1-3',
    lat: 34.668427,
    lng: 135.507080,
    note: '自作パーツ・周辺機器'
  }
]
