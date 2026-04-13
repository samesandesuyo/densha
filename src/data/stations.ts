import type { Station } from '../types'

export const stations: Station[] = [
  // 山手線主要駅
  { id: 'shibuya',      name: '渋谷',        lat: 35.6580, lon: 139.7016, lines: ['JR山手線', '東急東横線', '東京メトロ銀座線', '東京メトロ半蔵門線', '東京メトロ副都心線'] },
  { id: 'shinjuku',     name: '新宿',        lat: 35.6896, lon: 139.7006, lines: ['JR山手線', '京王線', '小田急線', '東京メトロ丸ノ内線', '都営新宿線', '都営大江戸線'] },
  { id: 'ikebukuro',    name: '池袋',        lat: 35.7295, lon: 139.7109, lines: ['JR山手線', '東武東上線', '西武池袋線', '東京メトロ丸ノ内線', '東京メトロ有楽町線', '東京メトロ副都心線'] },
  { id: 'ueno',         name: '上野',        lat: 35.7141, lon: 139.7774, lines: ['JR山手線', '東京メトロ銀座線', '東京メトロ日比谷線'] },
  { id: 'akihabara',    name: '秋葉原',      lat: 35.6984, lon: 139.7731, lines: ['JR山手線', '東京メトロ日比谷線', 'つくばエクスプレス'] },
  { id: 'tokyo',        name: '東京',        lat: 35.6812, lon: 139.7671, lines: ['JR山手線', '東京メトロ丸ノ内線'] },
  { id: 'shinagawa',    name: '品川',        lat: 35.6284, lon: 139.7387, lines: ['JR山手線', '京急本線'] },
  { id: 'ebisu',        name: '恵比寿',      lat: 35.6467, lon: 139.7100, lines: ['JR山手線', '東京メトロ日比谷線'] },
  { id: 'harajuku',     name: '原宿',        lat: 35.6702, lon: 139.7027, lines: ['JR山手線'] },
  { id: 'shinkokubunji',name: '新大久保',    lat: 35.7009, lon: 139.7004, lines: ['JR山手線'] },
  { id: 'yurakucho',    name: '有楽町',      lat: 35.6749, lon: 139.7630, lines: ['JR山手線', '東京メトロ有楽町線'] },
  { id: 'kanda',        name: '神田',        lat: 35.6917, lon: 139.7710, lines: ['JR山手線'] },

  // 東京メトロ主要駅
  { id: 'ginza',        name: '銀座',        lat: 35.6717, lon: 139.7650, lines: ['東京メトロ銀座線', '東京メトロ日比谷線', '東京メトロ丸ノ内線'] },
  { id: 'omotesando',   name: '表参道',      lat: 35.6654, lon: 139.7123, lines: ['東京メトロ銀座線', '東京メトロ千代田線', '東京メトロ半蔵門線'] },
  { id: 'roppongi',     name: '六本木',      lat: 35.6627, lon: 139.7313, lines: ['東京メトロ日比谷線', '都営大江戸線'] },
  { id: 'akasaka',      name: '赤坂',        lat: 35.6723, lon: 139.7369, lines: ['東京メトロ千代田線'] },
  { id: 'nagatacho',    name: '永田町',      lat: 35.6745, lon: 139.7432, lines: ['東京メトロ有楽町線', '東京メトロ半蔵門線', '東京メトロ南北線', '東京メトロ銀座線'] },
  { id: 'kasumigaseki', name: '霞ヶ関',      lat: 35.6732, lon: 139.7497, lines: ['東京メトロ銀座線', '東京メトロ千代田線', '東京メトロ日比谷線'] },
  { id: 'hibiya',       name: '日比谷',      lat: 35.6736, lon: 139.7582, lines: ['東京メトロ千代田線', '東京メトロ日比谷線', '都営三田線'] },
  { id: 'tsukiji',      name: '築地',        lat: 35.6657, lon: 139.7708, lines: ['東京メトロ日比谷線'] },
  { id: 'monzennakacho',name: '門前仲町',    lat: 35.6716, lon: 139.7952, lines: ['東京メトロ東西線', '都営大江戸線'] },
  { id: 'kiyosumishirakawa', name: '清澄白河', lat: 35.6789, lon: 139.7978, lines: ['東京メトロ半蔵門線', '都営大江戸線'] },
  { id: 'oshiage',      name: '押上',        lat: 35.7101, lon: 139.8120, lines: ['東京メトロ半蔵門線', '都営浅草線', '東武スカイツリーライン'] },
  { id: 'kitasenju',    name: '北千住',      lat: 35.7481, lon: 139.8003, lines: ['東京メトロ日比谷線', '東京メトロ千代田線', 'JR常磐線', '東武スカイツリーライン', 'つくばエクスプレス'] },
  { id: 'ayase',        name: '綾瀬',        lat: 35.7601, lon: 139.8237, lines: ['東京メトロ千代田線'] },
  { id: 'nakameguro',   name: '中目黒',      lat: 35.6438, lon: 139.6990, lines: ['東京メトロ日比谷線', '東急東横線'] },
  { id: 'daikanyama',   name: '代官山',      lat: 35.6484, lon: 139.7033, lines: ['東急東横線'] },
  { id: 'jiyugaoka',    name: '自由が丘',    lat: 35.6073, lon: 139.6685, lines: ['東急東横線', '東急大井町線'] },
  { id: 'futakotamagawa',name: '二子玉川',   lat: 35.6126, lon: 139.6274, lines: ['東急東横線', '東急大井町線', '東急田園都市線'] },
  { id: 'tameikesanno', name: '溜池山王',    lat: 35.6740, lon: 139.7411, lines: ['東京メトロ銀座線', '東京メトロ南北線'] },
  { id: 'toranomon',    name: '虎ノ門',      lat: 35.6668, lon: 139.7494, lines: ['東京メトロ銀座線'] },
  { id: 'toranomonnills',name:'虎ノ門ヒルズ',lat: 35.6676, lon: 139.7451, lines: ['東京メトロ日比谷線'] },
  { id: 'jimbocho',     name: '神保町',      lat: 35.6960, lon: 139.7573, lines: ['東京メトロ半蔵門線', '都営三田線', '都営新宿線'] },
  { id: 'kudanshita',   name: '九段下',      lat: 35.6949, lon: 139.7501, lines: ['東京メトロ東西線', '東京メトロ半蔵門線', '都営新宿線'] },
  { id: 'iidabashi',    name: '飯田橋',      lat: 35.7020, lon: 139.7489, lines: ['東京メトロ東西線', '東京メトロ有楽町線', '東京メトロ南北線', '都営大江戸線', 'JR中央線'] },
  { id: 'ichigaya',     name: '市ヶ谷',      lat: 35.6940, lon: 139.7365, lines: ['東京メトロ有楽町線', '東京メトロ南北線', '都営新宿線', 'JR中央線'] },
  { id: 'yotsuya',      name: '四ツ谷',      lat: 35.6862, lon: 139.7302, lines: ['東京メトロ丸ノ内線', '東京メトロ南北線', 'JR中央線'] },
  { id: 'akasakamitsuke',name: '赤坂見附',   lat: 35.6763, lon: 139.7373, lines: ['東京メトロ銀座線', '東京メトロ丸ノ内線'] },
  { id: 'aoyama1chome', name: '青山一丁目',  lat: 35.6718, lon: 139.7192, lines: ['東京メトロ銀座線', '東京メトロ半蔵門線', '都営大江戸線'] },
  { id: 'gaiennae',     name: '外苑前',      lat: 35.6728, lon: 139.7148, lines: ['東京メトロ銀座線'] },
  { id: 'meijijinguumae',name: '明治神宮前', lat: 35.6673, lon: 139.7031, lines: ['東京メトロ千代田線', '東京メトロ副都心線'] },
  { id: 'kitasando',    name: '北参道',      lat: 35.6738, lon: 139.7031, lines: ['東京メトロ副都心線'] },

  // 都営主要駅
  { id: 'shinjuku3chome',name: '新宿三丁目',lat: 35.6893, lon: 139.7041, lines: ['東京メトロ副都心線', '東京メトロ丸ノ内線', '都営新宿線'] },
  { id: 'yotsuyamitsuke',name: '曙橋',      lat: 35.6891, lon: 139.7280, lines: ['都営新宿線'] },
  { id: 'morishita',    name: '森下',        lat: 35.6886, lon: 139.8017, lines: ['都営大江戸線', '都営新宿線'] },
  { id: 'sumiyoshi',    name: '住吉',        lat: 35.6944, lon: 139.8175, lines: ['東京メトロ半蔵門線', '都営新宿線'] },
  { id: 'higashoojima', name: '西大島',      lat: 35.6911, lon: 139.8298, lines: ['都営新宿線'] },
  { id: 'funabori',     name: '船堀',        lat: 35.6882, lon: 139.8634, lines: ['都営新宿線'] },
  { id: 'ichinoe',      name: '一之江',      lat: 35.6936, lon: 139.8819, lines: ['都営新宿線'] },
  { id: 'mizue',        name: '瑞江',        lat: 35.6953, lon: 139.8959, lines: ['都営新宿線'] },
  { id: 'shinozaki',    name: '篠崎',        lat: 35.7005, lon: 139.9089, lines: ['都営新宿線'] },

  // 私鉄主要駅
  { id: 'shimokitazawa', name: '下北沢',     lat: 35.6614, lon: 139.6680, lines: ['小田急線', '京王井の頭線'] },
  { id: 'sangen_jaya',  name: '三軒茶屋',    lat: 35.6434, lon: 139.6701, lines: ['東急田園都市線', '東急世田谷線'] },
  { id: 'yoga',         name: '用賀',        lat: 35.6327, lon: 139.6414, lines: ['東急田園都市線'] },
  { id: 'sakurashinmachi',name: '桜新町',    lat: 35.6276, lon: 139.6534, lines: ['東急田園都市線'] },
  { id: 'nakanobu',     name: '中延',        lat: 35.6082, lon: 139.7140, lines: ['東急大井町線', '都営浅草線'] },
  { id: 'hatanodai',    name: '旗の台',      lat: 35.6040, lon: 139.7082, lines: ['東急大井町線', '東急池上線'] },
  { id: 'okayama',      name: '大岡山',      lat: 35.6060, lon: 139.6848, lines: ['東急目黒線', '東急大井町線'] },
  { id: 'denenchofu',   name: '田園調布',    lat: 35.6022, lon: 139.6684, lines: ['東急東横線', '東急目黒線', '東急多摩川線'] },
  { id: 'tamagawa',     name: '多摩川',      lat: 35.5990, lon: 139.6687, lines: ['東急東横線', '東急目黒線', '東急多摩川線'] },

  // JR山手線（未追加分）
  { id: 'okachimachi',   name: '御徒町',      lat: 35.7073, lon: 139.7743, lines: ['JR山手線'] },
  { id: 'uguisudani',    name: '鶯谷',        lat: 35.7210, lon: 139.7817, lines: ['JR山手線'] },
  { id: 'nippori',       name: '日暮里',      lat: 35.7279, lon: 139.7710, lines: ['JR山手線', '京成本線'] },
  { id: 'tabata',        name: '田端',        lat: 35.7380, lon: 139.7610, lines: ['JR山手線'] },
  { id: 'sugamo',        name: '巣鴨',        lat: 35.7333, lon: 139.7394, lines: ['JR山手線'] },
  { id: 'otsuka',        name: '大塚',        lat: 35.7317, lon: 139.7281, lines: ['JR山手線', '都電荒川線'] },
  { id: 'mejiro',        name: '目白',        lat: 35.7214, lon: 139.7062, lines: ['JR山手線'] },
  { id: 'yoyogi',        name: '代々木',      lat: 35.6833, lon: 139.7022, lines: ['JR山手線', '都営大江戸線'] },

  // JR その他主要路線
  { id: 'shimbashi_jr',  name: '新橋',        lat: 35.6662, lon: 139.7583, lines: ['JR山手線', '東京メトロ銀座線', 'ゆりかもめ', '都営浅草線'] },
  { id: 'koenji',        name: '高円寺',      lat: 35.7055, lon: 139.6494, lines: ['JR中央線'] },
  { id: 'kichijoji',     name: '吉祥寺',      lat: 35.7026, lon: 139.5795, lines: ['JR中央線', '京王井の頭線'] },
  { id: 'mitaka',        name: '三鷹',        lat: 35.7025, lon: 139.5607, lines: ['JR中央線'] },
  { id: 'musashisakai',  name: '武蔵境',      lat: 35.7060, lon: 139.5434, lines: ['JR中央線'] },
  { id: 'hachioji',      name: '八王子',      lat: 35.6561, lon: 139.3386, lines: ['JR中央線', 'JR横浜線', '京王線'] },
  { id: 'tachikawa',     name: '立川',        lat: 35.6979, lon: 139.4131, lines: ['JR中央線', 'JR南武線', '多摩モノレール'] },
  { id: 'kunitachi',     name: '国立',        lat: 35.6861, lon: 139.4404, lines: ['JR中央線'] },
  { id: 'kokubunji',     name: '国分寺',      lat: 35.7013, lon: 139.4752, lines: ['JR中央線', '西武国分寺線', '西武多摩湖線'] },
  { id: 'musashikoganei',name: '武蔵小金井',  lat: 35.7049, lon: 139.5036, lines: ['JR中央線'] },
  { id: 'higashikoganei',name: '東小金井',    lat: 35.7046, lon: 139.5226, lines: ['JR中央線'] },
  { id: 'musashino',     name: '武蔵野',      lat: 35.7048, lon: 139.5620, lines: ['JR中央線'] },
  { id: 'nishi_ogikubo', name: '西荻窪',      lat: 35.7057, lon: 139.5995, lines: ['JR中央線'] },
  { id: 'asagaya',       name: '阿佐ヶ谷',    lat: 35.7055, lon: 139.6355, lines: ['JR中央線'] },
  { id: 'nakano_jr',     name: '中野（JR）',  lat: 35.7057, lon: 139.6659, lines: ['JR中央線', '東京メトロ東西線'] },
  { id: 'omiya',         name: '大宮',        lat: 35.9062, lon: 139.6237, lines: ['JR京浜東北線', '東武野田線', '埼玉新都市交通'] },
  { id: 'urawa',         name: '浦和',        lat: 35.8580, lon: 139.6455, lines: ['JR京浜東北線'] },
  { id: 'akabane',       name: '赤羽',        lat: 35.7779, lon: 139.7213, lines: ['JR京浜東北線', 'JR埼京線'] },
  { id: 'oimachi',       name: '大井町',      lat: 35.6026, lon: 139.7280, lines: ['JR京浜東北線', '東急大井町線', 'りんかい線'] },
  { id: 'kawasaki',      name: '川崎',        lat: 35.5307, lon: 139.6990, lines: ['JR京浜東北線', 'JR南武線', '京急本線'] },
  { id: 'yokohama',      name: '横浜',        lat: 35.4660, lon: 139.6225, lines: ['JR京浜東北線', 'JR横須賀線', '東急東横線', '横浜市営地下鉄', '相鉄線', 'みなとみらい線'] },

  // 東京メトロ 銀座線
  { id: 'kyobashi',      name: '京橋',        lat: 35.6769, lon: 139.7716, lines: ['東京メトロ銀座線'] },
  { id: 'nihombashi',    name: '日本橋',      lat: 35.6832, lon: 139.7744, lines: ['東京メトロ銀座線', '東京メトロ東西線', '都営浅草線'] },
  { id: 'mitsukoshimae', name: '三越前',      lat: 35.6844, lon: 139.7744, lines: ['東京メトロ銀座線', '東京メトロ半蔵門線'] },
  { id: 'suehirocho',    name: '末広町',      lat: 35.7068, lon: 139.7745, lines: ['東京メトロ銀座線'] },
  { id: 'uenohirokoji',  name: '上野広小路',  lat: 35.7079, lon: 139.7731, lines: ['東京メトロ銀座線'] },
  { id: 'inarimachi',    name: '稲荷町',      lat: 35.7118, lon: 139.7851, lines: ['東京メトロ銀座線'] },
  { id: 'tawaramachi',   name: '田原町',      lat: 35.7122, lon: 139.7928, lines: ['東京メトロ銀座線'] },

  // 東京メトロ 丸ノ内線
  { id: 'otemachi',      name: '大手町',      lat: 35.6845, lon: 139.7630, lines: ['東京メトロ丸ノ内線', '東京メトロ東西線', '東京メトロ千代田線', '東京メトロ半蔵門線', '都営三田線'] },
  { id: 'awajicho',      name: '淡路町',      lat: 35.6944, lon: 139.7668, lines: ['東京メトロ丸ノ内線'] },
  { id: 'hongosanchome', name: '本郷三丁目',  lat: 35.7074, lon: 139.7607, lines: ['東京メトロ丸ノ内線', '都営大江戸線'] },
  { id: 'korakuen',      name: '後楽園',      lat: 35.7074, lon: 139.7524, lines: ['東京メトロ丸ノ内線', '東京メトロ南北線'] },
  { id: 'myogadani',     name: '茗荷谷',      lat: 35.7202, lon: 139.7280, lines: ['東京メトロ丸ノ内線'] },
  { id: 'nishishinjuku', name: '西新宿',      lat: 35.6929, lon: 139.6931, lines: ['東京メトロ丸ノ内線'] },
  { id: 'nakanosakaue',  name: '中野坂上',    lat: 35.7041, lon: 139.6644, lines: ['東京メトロ丸ノ内線'] },
  { id: 'ogikubo',       name: '荻窪',        lat: 35.7056, lon: 139.6199, lines: ['東京メトロ丸ノ内線', 'JR中央線'] },
  { id: 'kokkaigijidomain', name: '国会議事堂前', lat: 35.6740, lon: 139.7426, lines: ['東京メトロ丸ノ内線', '東京メトロ千代田線'] },

  // 東京メトロ 日比谷線
  { id: 'hiro',          name: '広尾',        lat: 35.6494, lon: 139.7197, lines: ['東京メトロ日比谷線'] },
  { id: 'kamiyacho',     name: '神谷町',      lat: 35.6672, lon: 139.7436, lines: ['東京メトロ日比谷線'] },
  { id: 'higashiginza',  name: '東銀座',      lat: 35.6697, lon: 139.7660, lines: ['東京メトロ日比谷線', '都営浅草線'] },
  { id: 'hatchobori',    name: '八丁堀',      lat: 35.6757, lon: 139.7757, lines: ['東京メトロ日比谷線', 'JR京葉線'] },
  { id: 'kayabacho',     name: '茅場町',      lat: 35.6802, lon: 139.7793, lines: ['東京メトロ日比谷線', '東京メトロ東西線'] },
  { id: 'ningyocho',     name: '人形町',      lat: 35.6839, lon: 139.7825, lines: ['東京メトロ日比谷線', '都営浅草線'] },
  { id: 'kodemmacho',    name: '小伝馬町',    lat: 35.6888, lon: 139.7817, lines: ['東京メトロ日比谷線'] },
  { id: 'nakaokachimachi',name: '仲御徒町',   lat: 35.7098, lon: 139.7768, lines: ['東京メトロ日比谷線'] },
  { id: 'iriya',         name: '入谷',        lat: 35.7174, lon: 139.7867, lines: ['東京メトロ日比谷線'] },
  { id: 'sanyabori',     name: '三ノ輪',      lat: 35.7240, lon: 139.7942, lines: ['東京メトロ日比谷線'] },
  { id: 'minamisenju',   name: '南千住',      lat: 35.7312, lon: 139.8053, lines: ['東京メトロ日比谷線', 'JR常磐線', 'つくばエクスプレス'] },

  // 東京メトロ 東西線
  { id: 'nakano',        name: '中野',        lat: 35.7057, lon: 139.6659, lines: ['東京メトロ東西線', 'JR中央線'] },
  { id: 'ochiai',        name: '落合',        lat: 35.7073, lon: 139.6840, lines: ['東京メトロ東西線'] },
  { id: 'takadanobaba',  name: '高田馬場',    lat: 35.7124, lon: 139.7037, lines: ['東京メトロ東西線', 'JR山手線', '西武新宿線'] },
  { id: 'waseda',        name: '早稲田',      lat: 35.7079, lon: 139.7200, lines: ['東京メトロ東西線'] },
  { id: 'kagurazaka',    name: '神楽坂',      lat: 35.7017, lon: 139.7390, lines: ['東京メトロ東西線'] },
  { id: 'takebashi',     name: '竹橋',        lat: 35.6907, lon: 139.7567, lines: ['東京メトロ東西線'] },
  { id: 'kiba',          name: '木場',        lat: 35.6748, lon: 139.8083, lines: ['東京メトロ東西線'] },
  { id: 'toyocho',       name: '東陽町',      lat: 35.6704, lon: 139.8181, lines: ['東京メトロ東西線'] },

  // 東京メトロ 千代田線
  { id: 'yoyogiuehara',  name: '代々木上原',  lat: 35.6623, lon: 139.6832, lines: ['東京メトロ千代田線', '小田急線'] },
  { id: 'yoyogikouen',   name: '代々木公園',  lat: 35.6644, lon: 139.6958, lines: ['東京メトロ千代田線'] },
  { id: 'nogizaka',      name: '乃木坂',      lat: 35.6640, lon: 139.7249, lines: ['東京メトロ千代田線'] },
  { id: 'nijubashimae',  name: '二重橋前',    lat: 35.6808, lon: 139.7596, lines: ['東京メトロ千代田線'] },
  { id: 'shinnochomachi',name: '新御茶ノ水',  lat: 35.6983, lon: 139.7640, lines: ['東京メトロ千代田線'] },
  { id: 'yushima',       name: '湯島',        lat: 35.7081, lon: 139.7685, lines: ['東京メトロ千代田線'] },
  { id: 'nezu',          name: '根津',        lat: 35.7189, lon: 139.7638, lines: ['東京メトロ千代田線'] },
  { id: 'sendagi',       name: '千駄木',      lat: 35.7239, lon: 139.7618, lines: ['東京メトロ千代田線'] },
  { id: 'nishinippori',  name: '西日暮里',    lat: 35.7321, lon: 139.7672, lines: ['東京メトロ千代田線', 'JR山手線'] },
  { id: 'machiya',       name: '町屋',        lat: 35.7404, lon: 139.7788, lines: ['東京メトロ千代田線', '京成本線'] },
  { id: 'kitaayase',     name: '北綾瀬',      lat: 35.7773, lon: 139.8296, lines: ['東京メトロ千代田線'] },

  // 東京メトロ 有楽町線
  { id: 'wakoshi',       name: '和光市',      lat: 35.7828, lon: 139.6059, lines: ['東京メトロ有楽町線', '東京メトロ副都心線', '東武東上線'] },
  { id: 'kotakemukaihara',name: '小竹向原',   lat: 35.7434, lon: 139.6765, lines: ['東京メトロ有楽町線', '東京メトロ副都心線'] },
  { id: 'higashiikebukuro',name: '東池袋',    lat: 35.7286, lon: 139.7189, lines: ['東京メトロ有楽町線'] },
  { id: 'gokokuji',      name: '護国寺',      lat: 35.7197, lon: 139.7277, lines: ['東京メトロ有楽町線'] },
  { id: 'edogawabashi',  name: '江戸川橋',    lat: 35.7123, lon: 139.7371, lines: ['東京メトロ有楽町線'] },
  { id: 'kojimachi',     name: '麹町',        lat: 35.6864, lon: 139.7362, lines: ['東京メトロ有楽町線'] },
  { id: 'sakuradamon',   name: '桜田門',      lat: 35.6781, lon: 139.7527, lines: ['東京メトロ有楽町線'] },
  { id: 'ginza1chome',   name: '銀座一丁目',  lat: 35.6736, lon: 139.7683, lines: ['東京メトロ有楽町線'] },
  { id: 'shintomicho',   name: '新富町',      lat: 35.6706, lon: 139.7726, lines: ['東京メトロ有楽町線'] },
  { id: 'tsukishima',    name: '月島',        lat: 35.6666, lon: 139.7840, lines: ['東京メトロ有楽町線', '都営大江戸線'] },
  { id: 'toyosu',        name: '豊洲',        lat: 35.6555, lon: 139.7952, lines: ['東京メトロ有楽町線', 'ゆりかもめ'] },

  // 東京メトロ 半蔵門線
  { id: 'hanzomon',      name: '半蔵門',      lat: 35.6815, lon: 139.7449, lines: ['東京メトロ半蔵門線'] },
  { id: 'suiten_gu_mae', name: '水天宮前',    lat: 35.6820, lon: 139.7854, lines: ['東京メトロ半蔵門線'] },
  { id: 'kinshicho',     name: '錦糸町',      lat: 35.6981, lon: 139.8143, lines: ['東京メトロ半蔵門線', 'JR総武線'] },

  // 東京メトロ 南北線
  { id: 'shirokanedai',  name: '白金台',      lat: 35.6394, lon: 139.7228, lines: ['東京メトロ南北線', '都営三田線'] },
  { id: 'shirokanetakanawa',name: '白金高輪', lat: 35.6421, lon: 139.7296, lines: ['東京メトロ南北線', '都営三田線'] },
  { id: 'azabujuban',    name: '麻布十番',    lat: 35.6552, lon: 139.7369, lines: ['東京メトロ南北線', '都営大江戸線'] },
  { id: 'roppongi1chome',name: '六本木一丁目',lat: 35.6649, lon: 139.7366, lines: ['東京メトロ南北線'] },
  { id: 'komagome',      name: '駒込',        lat: 35.7362, lon: 139.7487, lines: ['東京メトロ南北線', 'JR山手線'] },
  { id: 'nishigahara',   name: '西ケ原',      lat: 35.7487, lon: 139.7440, lines: ['東京メトロ南北線'] },
  { id: 'oji',           name: '王子',        lat: 35.7584, lon: 139.7373, lines: ['東京メトロ南北線', 'JR京浜東北線'] },
  { id: 'akabaneiwabuci',name: '赤羽岩淵',   lat: 35.7780, lon: 139.7218, lines: ['東京メトロ南北線'] },

  // 東京メトロ 副都心線
  { id: 'zoshigaya',     name: '雑司が谷',    lat: 35.7269, lon: 139.7176, lines: ['東京メトロ副都心線'] },
  { id: 'nishiwaseda',   name: '西早稲田',    lat: 35.7085, lon: 139.7179, lines: ['東京メトロ副都心線'] },
  { id: 'higashishinjuku',name: '東新宿',     lat: 35.6967, lon: 139.7059, lines: ['東京メトロ副都心線', '都営大江戸線'] },

  // 東葉高速鉄道（東西線直通）
  { id: 'nishifunabashi',  name: '西船橋',      lat: 35.7025, lon: 139.9454, lines: ['東京メトロ東西線', '東葉高速鉄道', 'JR総武線', 'JR武蔵野線'] },
  { id: 'tokaijin',        name: '東海神',      lat: 35.7041, lon: 139.9614, lines: ['東葉高速鉄道'] },
  { id: 'iiyama',          name: '飯山満',      lat: 35.7089, lon: 139.9836, lines: ['東葉高速鉄道'] },
  { id: 'kitanarashino',   name: '北習志野',    lat: 35.7118, lon: 139.9960, lines: ['東葉高速鉄道', '新京成電鉄'] },
  { id: 'funabashinichimai',name: '船橋日大前', lat: 35.7143, lon: 140.0134, lines: ['東葉高速鉄道'] },
  { id: 'yachiyo_midorigaoka', name: '八千代緑が丘', lat: 35.7226, lon: 140.0340, lines: ['東葉高速鉄道'] },
  { id: 'yachiyo_chuo',    name: '八千代中央',  lat: 35.7281, lon: 140.0512, lines: ['東葉高速鉄道'] },
  { id: 'murakami',        name: '村上',        lat: 35.7333, lon: 140.0629, lines: ['東葉高速鉄道'] },
  { id: 'toyokatsudata',   name: '東葉勝田台',  lat: 35.7243, lon: 140.0805, lines: ['東葉高速鉄道', '京成本線'] },

  // 東西線・江戸川区方面
  { id: 'kasai',        name: '葛西',        lat: 35.6673, lon: 139.8686, lines: ['東京メトロ東西線'] },
  { id: 'nishikasai',   name: '西葛西',      lat: 35.6646, lon: 139.8527, lines: ['東京メトロ東西線'] },
  { id: 'minami_sunamachi', name: '南砂町',  lat: 35.6742, lon: 139.8271, lines: ['東京メトロ東西線'] },
  { id: 'tatsumi',      name: '辰巳',        lat: 35.6530, lon: 139.8126, lines: ['東京メトロ有楽町線'] },
  { id: 'shinkiba',     name: '新木場',      lat: 35.6461, lon: 139.8218, lines: ['東京メトロ有楽町線', 'JRりんかい線', 'ゆりかもめ'] },
  { id: 'urayasu',      name: '浦安',        lat: 35.6659, lon: 139.8948, lines: ['東京メトロ東西線'] },
  { id: 'maihama',      name: '舞浜',        lat: 35.6326, lon: 139.8812, lines: ['JR京葉線'] },
  { id: 'ichikawa',     name: '市川',        lat: 35.7199, lon: 139.9307, lines: ['JR総武線'] },
  { id: 'funabashi',    name: '船橋',        lat: 35.6977, lon: 139.9832, lines: ['JR総武線', '東武野田線'] },
  { id: 'gyotoku',      name: '行徳',        lat: 35.6869, lon: 139.9149, lines: ['東京メトロ東西線'] },
  { id: 'myoden',       name: '妙典',        lat: 35.6866, lon: 139.9027, lines: ['東京メトロ東西線'] },

  // 追加駅
  { id: 'osaki',        name: '大崎',        lat: 35.6197, lon: 139.7283, lines: ['JR山手線', '東急池上線'] },
  { id: 'gotanda',      name: '五反田',      lat: 35.6260, lon: 139.7230, lines: ['JR山手線', '東急池上線', '都営浅草線'] },
  { id: 'meguro',       name: '目黒',        lat: 35.6334, lon: 139.7156, lines: ['JR山手線', '東急目黒線', '東京メトロ南北線', '都営三田線'] },
  { id: 'hamamatsucho', name: '浜松町',      lat: 35.6554, lon: 139.7567, lines: ['JR山手線', 'ゆりかもめ', '東京モノレール'] },
  { id: 'shimbashi',    name: '新橋',        lat: 35.6662, lon: 139.7583, lines: ['JR山手線', '東京メトロ銀座線', 'ゆりかもめ', '都営浅草線'] },
  { id: 'ochanomizu',   name: '御茶ノ水',    lat: 35.6997, lon: 139.7650, lines: ['JR中央線', '東京メトロ丸ノ内線'] },
  { id: 'suidobashi',   name: '水道橋',      lat: 35.7017, lon: 139.7526, lines: ['JR中央線', '都営三田線'] },
  { id: 'asakusa',      name: '浅草',        lat: 35.7118, lon: 139.7964, lines: ['東京メトロ銀座線', '都営浅草線', '東武スカイツリーライン'] },
]

export const stationMap = new Map<string, Station>(
  stations.map((s) => [s.id, s])
)

export const stationByName = new Map<string, Station>(
  stations.map((s) => [s.name, s])
)
