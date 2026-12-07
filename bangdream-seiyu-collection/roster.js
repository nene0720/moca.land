/*
  밴드와 캐릭터 · 성우 명단
  ─────────────────────────────────────────────
  - 화면의 카드와 밴드 필터는 이 순서대로 나옵니다.
  - members 한 줄: [ id, 캐릭터, 성우 ]   (성우가 없으면 생략)
  - id 는 data.js 의 SIGNS 에서 쓰므로, 한번 정한 뒤에는 바꾸지 마세요. (이름이나 성우 표기를 고치는 것은 괜찮습니다.)
  - color 는 화면용 밴드 대표색입니다.
*/
const ROSTER = [
  { band: 'Poppin\'Party', color: '#ff3377', members: [
    ['kasumi',    '토야마 카스미',      '아이미'],
    ['tae',       '하나조노 타에',      '오오츠카 사에'],
    ['rimi',      '우시고메 리미',      '니시모토 리미'],
    ['saaya',     '야마부키 사아야',    '오오하시 아야카'],
    ['arisa',     '이치가야 아리사',    '이토 아야사'],
  ] },
  { band: 'Afterglow', color: '#ee3344', members: [
    ['ran',       '미타케 란',          '사쿠라 아야네'],
    ['moca',      '아오바 모카',        '미사와 사치카'],
    ['himari',    '우에하라 히마리',    '카토 에미리'],
    ['tomoe',     '우다가와 토모에',    '히카사 요코'],
    ['tsugumi',   '하자와 츠구미',      '카네모토 히사코'],
  ] },
  { band: 'Pastel*Palettes', color: '#33ddaa', members: [
    ['aya',       '마루야마 아야',      '마에시마 아미'],
    ['hina',      '히카와 히나',        '오자와 아리'],
    ['chisato',   '시라사기 치사토',    '우에사카 스미레'],
    ['maya',      '야마토 마야',        '나카가미 이쿠미'],
    ['eve',       '와카미야 이브',      '하타 사와코'],
  ] },
  { band: 'Roselia', color: '#3344aa', members: [
    ['yukina',    '미나토 유키나',      '아이바 아이나'],
    ['sayo',      '히카와 사요',        '쿠도 하루카'],
    ['lisa',      '이마이 리사',        '나카시마 유키'],
    ['ako',       '우다가와 아코',      '사쿠라가와 메구'],
    ['rinko',     '시로카네 린코',      '시자키 카논'],
  ] },
  { band: '헬로, 해피 월드!', color: '#ffdd00', members: [
    ['kokoro',    '츠루마키 코코로',    '이토 미쿠'],
    ['kaoru',     '세타 카오루',        '타도코로 아즈사'],
    ['hagumi',    '키타자와 하구미',    '요시다 유리'],
    ['kanon',     '마츠바라 카논',      '토요타 모에'],
    ['misaki',    '오쿠사와 미사키/미셸', '쿠로사와 토모요'],
  ] },
  { band: 'Morfonica', color: '#33aaff', members: [
    ['mashiro',   '쿠라타 마시로',      '신도 아마네'],
    ['toko',      '키리가야 토우코',    '스구타 히나'],
    ['nanami',    '히로마치 나나미',    '니시오 유카'],
    ['tsukushi',  '후타바 츠쿠시',      'mika'],
    ['rui',       '야시오 루이',        'Ayasa'],
  ] },
  { band: 'RAISE A SUILEN', color: '#33cccc', members: [
    ['layer',     '레이야(와카나 레이)',   'Raychell'],
    ['lock',      '록(아사히 롯카)',       '코하라 리코'],
    ['masking',   '마스킹(사토 마스키)',   '나츠메'],
    ['pareo',     '파레오(뉴바라 레오나)', '쿠라치 레오'],
    ['chu2',      '츄츄(타마데 치유)',     '츠무기 리사'],
  ] },
  { band: 'MyGO!!!!!', color: '#0088bb', members: [
    ['tomori',    '타카마츠 토모리',    '요우미야 히나'],
    ['anon',      '치하야 아논',        '타테이시 린'],
    ['rana',      '카나메 라나',        '아오키 히나'],
    ['soyo',      '나가사키 소요',      '코히나타 미카'],
    ['taki',      '시이나 타키',        '하야시 코코'],
  ] },
  { band: 'Ave Mujica', color: '#881144', members: [
    ['uika',      '미스미 우이카',      '사사키 리코'],
    ['mutsumi',   '와카바 무츠미',      '와타세 유즈키'],
    ['umiri',     '야하타 우미리',      '오카다 메이'],
    ['nyamu',     '유텐지 냐무',        '요네자와 아카네'],
    ['sakiko',    '토가와 사키코',      '타카오 카논'],
  ] },
  { band: '무겐다이 뮤타입', color: '#ff7788', members: [
    ['arare',     '나카마치 아라레'],
    ['nonoka',    '미야나가 노노카'],
    ['ritsu',     '미네츠키 리츠'],
    ['miyako',    '후지 미야코'],
    ['yuno',      '센고쿠 유노'],
  ] },
  { band: 'millsage', color: '#aa22ee', members: [
    ['hotaru',    '시오미 호타루',      '야쿠시지 리아'],
    ['natsume',   '이자와 나츠메',      '치하루'],
    ['nagi',      '코토히라 나기',      '유이카와 아사키'],
    ['mahoro',    '하마사키 마호로',    '이고마 유리에'],
    ['houka',     '이즈미 호우카',      '사키카와 히나노'],
  ] },
  { band: '일가 Dumb Rock!', color: '#ffaa33', members: [
    ['raika',     '스가 라이카',        '타치바나 메이'],
    ['miku',      '마하시 미쿠',        '스즈미 사쿠라'],
    ['yomogi',    '야쿠라 요모기',      '하나미야 니나'],
    ['chieri',    '우메자토 치에리',    '히시카와 하나'],
    ['shizuku',   '시노미야 시즈쿠',    '토오노 히카루'],
  ] },
];

// 아래는 명단에서 자동으로 만드는 값 (고칠 필요 없음)
const BANDS = Object.fromEntries(ROSTER.map(({ band, color }) => [band, color]));
const CHARACTERS = ROSTER.flatMap(({ band, members }) =>
  members.map(([id, character, cv = '']) => ({ id, character, cv, band })));
