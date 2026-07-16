// 大阪・日本橋(でんでんタウン)周辺の主なPC関連ショップ
// 座標は国土地理院(GSI)住所検索API(msearch.gsi.go.jp)で
// 各店舗の番地までの住所を個別にジオコーディングした実測値です。
// 各店舗の営業状況はニュース記事・公式サイトの掲載状況で確認していますが、
// 最新の状況は各店舗の公式情報をご確認ください。
// 営業時間の「土日祝」判定は土曜・日曜のみを対象とし、祝日は考慮していません。

import { daily, weekdayWeekend } from './hours.js'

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
    website: 'https://www.1-s.jp/',
    hoursText: '平日11:30-20:00 / 土日祝11:00-19:30',
    schedule: weekdayWeekend(['11:30', '20:00'], ['11:00', '19:30']),
    lat: 34.659557,
    lng: 135.505722,
    note: '自作PCパーツ・BTOで定評のある専門店'
  },
  {
    name: 'じゃんぱら 日本橋4号店',
    category: 'used',
    address: '大阪市浪速区日本橋4-16-1',
    website: 'https://www.janpara.co.jp/',
    lat: 34.660378,
    lng: 135.505051,
    note: '中古スマホ・PC買取販売',
    closed: true,
    closedNote: '公式店舗一覧に掲載なし（大阪日本橋3号店に集約）'
  },
  {
    name: 'WANTED',
    category: 'support',
    address: '大阪市浪速区日本橋4-8-1',
    website: 'https://www.wanted.co.jp/osaka.html',
    hoursText: '11:00-19:00（毎日）',
    schedule: daily('11:00', '19:00'),
    lat: 34.660053,
    lng: 135.506531,
    note: 'CD/DVD/ブルーレイのダビング・研磨サービス'
  },
  {
    name: '千石電商 大阪日本橋店',
    category: 'parts',
    address: '大阪市浪速区日本橋4-6-13 NTビル1F',
    tel: '06-6649-2001',
    website: 'https://www.sengoku.co.jp/',
    hoursText: '10:50-19:30（毎日）',
    schedule: daily('10:50', '19:30'),
    lat: 34.659000,
    lng: 135.506622,
    note: '電子部品・工具の総合専門店'
  },
  {
    name: 'シリコンハウス共立',
    category: 'parts',
    address: '大阪市浪速区日本橋5-8-26',
    tel: '06-6644-4446',
    website: 'https://silicon.kyohritsu.com/',
    hoursText: '月-土10:30-19:30 / 日祝10:00-19:00',
    schedule: { ...weekdayWeekend(['10:30', '19:30'], ['10:30', '19:30']), sun: ['10:00', '19:00'] },
    lat: 34.658100,
    lng: 135.505890,
    note: '電子部品・キット類の専門店'
  },
  {
    name: '上新電機 日本橋本館',
    category: 'general',
    address: '大阪市浪速区日本橋4-9-1',
    website: 'https://store.joshin.co.jp/',
    lat: 34.660789,
    lng: 135.506653,
    note: 'でんでんタウンの大型家電量販店',
    closed: true,
    closedNote: '2020年11月3日閉店（店舗再編、新「ジョーシン日本橋店」へ）'
  },
  {
    name: 'TWOTOP 日本橋店',
    category: 'parts',
    address: '大阪市浪速区日本橋4-15-18',
    website: 'https://www.twotop.co.jp/',
    lat: 34.660976,
    lng: 135.504959,
    note: 'BTOパソコン・自作パーツ',
    closed: true,
    closedNote: '2013年6月、Faith日本橋店と統合し「BUY MORE 大阪日本橋店」へ'
  },
  {
    name: 'ソフマップ なんば店',
    category: 'used',
    address: '大阪市浪速区日本橋3-6-18',
    website: 'https://www.sofmap.com/tenpo/contents/?id=shops&sid=nanba',
    hoursText: '11:00-20:00（毎日）',
    schedule: daily('11:00', '20:00'),
    lat: 34.662689,
    lng: 135.505112,
    note: '2018年11月に「ザウルス1」から改称・リニューアル'
  },
  {
    name: 'ソフマップ ZAURUS 2号店',
    category: 'used',
    address: '大阪市浪速区日本橋3-6-25',
    lat: 34.663033,
    lng: 135.505508,
    note: '中古スマホ・ジャンク中心',
    closed: true,
    closedNote: '2018年10月28日閉店、その後ビルは解体'
  },
  {
    name: 'PCコンフル 大阪日本橋店',
    category: 'used',
    address: '大阪市浪速区日本橋3-8-22',
    tel: '06-6626-9952',
    website: 'https://pc-comfull.com/pccomfull_osakanihonbashi/',
    hoursText: '11:00-20:00（毎日）',
    schedule: daily('11:00', '20:00'),
    lat: 34.662254,
    lng: 135.505035,
    note: '中古ノートPC・スマホ・タブレット専門店'
  },
  {
    name: 'PCコンフル なんば店',
    category: 'used',
    address: '大阪市浪速区難波中2-5-15 シティライフ難波1F',
    tel: '06-6643-9026',
    website: 'https://pc-comfull.com/pccomfull_nanba/',
    hoursText: '11:00-20:00（毎日、1/1休）',
    schedule: daily('11:00', '20:00'),
    lat: 34.660946,
    lng: 135.504837,
    note: '中古デスクトップ・ノートPC、ワークステーションも取扱い'
  },
  {
    name: 'PCコンフル ヲタロード先っちょ店',
    category: 'used',
    address: '大阪市浪速区日本橋西1-4-2 井上ビル1F',
    tel: '06-4394-7950',
    website: 'https://pc-comfull.com/pccomfull_nanbasakicho/',
    hoursText: '11:00-20:00（毎日）',
    schedule: daily('11:00', '20:00'),
    lat: 34.660053,
    lng: 135.504562,
    note: 'オタロード沿い、日本橋エリア4店舗目として2020年オープン'
  },
  {
    name: 'PCコンフルプレミアム なんばマルイ店',
    category: 'used',
    address: '大阪市中央区難波3-8-9 なんばマルイ6F',
    website: 'https://pc-comfull.com/pccomfull_nanbamarui/',
    hoursText: '11:00-20:00（なんばマルイ準拠）',
    schedule: daily('11:00', '20:00'),
    lat: 34.665363,
    lng: 135.501114,
    note: '2022年3月オープン、なんばマルイ内の中古PC店'
  },
  {
    name: 'ショップインバース 日本橋1号店',
    category: 'used',
    address: '大阪市浪速区日本橋4-15-20',
    tel: '06-4396-6860',
    website: 'https://www.shop-inverse.com/shop/nipponbasi.html',
    hoursText: '平日11:00-19:30 / 土日祝11:00-20:00',
    schedule: weekdayWeekend(['11:00', '19:30'], ['11:00', '20:00']),
    lat: 34.661160,
    lng: 135.504959,
    note: '中古パソコン専門店'
  },
  {
    name: 'ショップインバース モバイル館日本橋店',
    category: 'used',
    address: '大阪市浪速区難波中2-1-11',
    tel: '06-6630-7180',
    website: 'https://www.shop-inverse.com/shop/nipponbasi2.html',
    hoursText: '平日11:00-19:30 / 土日祝11:00-20:00',
    schedule: weekdayWeekend(['11:00', '19:30'], ['11:00', '20:00']),
    lat: 34.662838,
    lng: 135.504181,
    note: '中古スマホ・タブレット中心（なんば駅東出口すぐ）'
  },
  {
    name: 'ドスパラ 大阪・なんば店',
    category: 'parts',
    address: '大阪市浪速区日本橋3-6-22',
    website: 'https://www.dospara.co.jp/shop/osaka-namba.html',
    hoursText: '11:00-20:00（毎日、買取受付は19:30まで）',
    schedule: daily('11:00', '20:00'),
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
    note: 'プリンター等の修理受付',
    closed: true,
    closedNote: '日本橋拠点を閉鎖し南茨木へ移転'
  },
  {
    name: 'ソフマップ 1号店',
    category: 'general',
    address: '大阪市浪速区日本橋5-7-17',
    lat: 34.656769,
    lng: 135.505798,
    note: '新品PC・周辺機器',
    closed: true,
    closedNote: '2015年に統合、恵美須町エリアからは2017年に完全撤退'
  },
  {
    name: 'ソフマップ 2号店',
    category: 'used',
    address: '大阪市浪速区日本橋5-12-8',
    lat: 34.656509,
    lng: 135.505539,
    note: '中古・買取センター',
    closed: true,
    closedNote: '恵美須町エリアから2017年に完全撤退'
  },
  {
    name: 'イオシス 日本橋4丁目店',
    category: 'used',
    address: '大阪市浪速区日本橋5-10-1',
    website: 'https://iosys.co.jp/shop/osaka_nihonbashi4choume.html',
    hoursText: '11:00-19:30（毎日）',
    schedule: daily('11:00', '19:30'),
    lat: 34.658691,
    lng: 135.505661,
    note: '中古スマホ・PC買取販売'
  },
  {
    name: 'じゃんぱら 日本橋3号店',
    category: 'used',
    address: '大阪市浪速区日本橋5-11-5',
    website: 'https://www.janpara.co.jp/shopinfo/shop/?shopcd=57',
    hoursText: '11:30-20:00（毎日、年末年始除く）',
    schedule: daily('11:30', '20:00'),
    lat: 34.657734,
    lng: 135.505630,
    note: '中古スマホ・PC買取販売'
  },
  {
    name: 'バスアンドタグ',
    category: 'used',
    address: '大阪市浪速区日本橋5-12-3 恵美須町MTビル',
    tel: '06-6632-1702',
    website: 'https://www.bustag.co.jp/',
    hoursText: '10:30-18:00（毎日）',
    schedule: daily('10:30', '18:00'),
    lat: 34.656944,
    lng: 135.505569,
    note: '日本橋最古参の中古PCショップ'
  },
  {
    name: 'フレンズ2号店',
    category: 'used',
    address: '大阪市中央区日本橋2-1-5',
    website: 'https://www.nihonbashifriend.com/',
    lat: 34.664639,
    lng: 135.508865,
    note: '中古・ジャンクパーツ',
    closed: true,
    closedNote: '2016年に2号店、2018年に本店も閉店（現在は通販のみ）'
  },
  {
    name: 'イオシス 日本橋2号店',
    category: 'used',
    address: '大阪市中央区日本橋2-5-14',
    lat: 34.664940,
    lng: 135.505539,
    note: '中古スマホ・PC買取販売',
    closed: true,
    closedNote: '公式店舗一覧に掲載なし（日本橋4丁目店に集約）'
  },
  {
    name: 'じゃんぱら 日本橋2号店',
    category: 'used',
    address: '大阪市中央区日本橋2-2-20',
    lat: 34.665165,
    lng: 135.507034,
    note: '中古スマホ・PC買取販売',
    closed: true,
    closedNote: '公式店舗一覧に掲載なし（大阪日本橋3号店に集約）'
  },
  {
    name: 'Faith 日本橋本店',
    category: 'parts',
    address: '大阪市中央区日本橋1-1-3',
    lat: 34.668427,
    lng: 135.507080,
    note: '自作パーツ・周辺機器',
    closed: true,
    closedNote: '2013年6月、TWOTOP日本橋店と統合し「BUY MORE 大阪日本橋店」へ'
  }
]
