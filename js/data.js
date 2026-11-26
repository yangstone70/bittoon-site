/* ===========================================================
   빛툰 홈페이지 데이터 파일
   - 작품을 추가/수정하려면 이 파일만 고치면 됩니다.
   - 이미지는 img/full(원본 크기)과 img/thumb(목록용)에 같은 이름으로 넣으세요.
   =========================================================== */

const I = (key, nums) => nums.map(n => `${key}-${String(n).padStart(2, "0")}.jpg`);

window.BITTOON = {
  /* 상단 분류 탭 */
  categories: [
    { id: "all", label: "전체" },
    { id: "textbook", label: "교과서 삽화" },
    { id: "history", label: "학습·역사만화" },
    { id: "pr", label: "정책·홍보만화" },
    { id: "serial", label: "연재·카툰" },
    { id: "character", label: "캐릭터·일러스트" }
  ],

  /* 빛툰 작업 (양석환 대표 작업) */
  projects: [
    {
      id: "special", cat: "textbook", year: "2024–2025",
      title: "특수학교 교과서 (2022 개정)",
      client: "건양대·공주대·대구대·전남대 산학협력단",
      cover: "cover/special-05.jpg",
      desc: "고등학교 농생명·사무지원·시각장애 자립생활·직업과 자립, 초등학교 수학 5·6과 실과 5·6. 캐릭터와 배경 디자인, 콘티, 데생, 펜터치, 채색까지 삽화 전 과정을 맡아 납품했습니다.",
      images: I("special", [1,2,3,4,5,6,7,8,9,10,11,12]).concat(["design-boards-07.jpg", "design-boards-08.jpg"])
    },
    {
      id: "un", cat: "history", year: "2023",
      title: "6·25전쟁 12명의 유엔군 영웅",
      client: "전쟁기념관 · 정보디자인연구소",
      cover: "cover/un-01.jpg",
      desc: "6·25전쟁에 참전한 유엔군 영웅 12명의 이야기를 만화로 담았습니다. 캐릭터와 배경 디자인부터 콘티, 채색까지 그림 작업 전반을 빛툰이 맡았습니다.",
      images: I("un", [1,2,3,4]).concat(["design-boards-06.jpg"])
    },
    {
      id: "ilje", cat: "history", year: "2021",
      title: "박영규 선생님의 만화 일제강점실록 1–3",
      client: "웅진주니어",
      cover: "cover/ilje-01.jpg",
      desc: "1910년부터 1945년까지 일제강점기 35년을 세 권의 역사만화로 그렸습니다. 그림 작업 전반을 맡았습니다.",
      images: I("ilje", [1,2,3,4,5,6]).concat(["design-boards-05.jpg"])
    },
    {
      id: "wangjo", cat: "history", year: "2009–2011",
      title: "박영규 선생님의 만화 왕조실록 시리즈",
      client: "웅진주니어",
      cover: "cover/wangjo-01.jpg",
      desc: "만화 조선왕조실록 1·2·6권, 고구려왕조실록 1·2권, 신라왕조실록 2·3권. 캐릭터와 배경 디자인, 콘티, 데생, 펜터치, 채색까지 그림을 맡았습니다.",
      images: I("wangjo", [1,2,3,4,5,6,7,8,9,10]).concat(["design-boards-01.jpg","design-boards-02.jpg","design-boards-03.jpg","design-boards-04.jpg"])
    },
    {
      id: "kor56", cat: "textbook", year: "2016–2017",
      title: "특수학교 초등 국어 5·6 삽화",
      client: "원광대 산학협력단",
      cover: "thumb/kor56-02.jpg",
      desc: "특수학교 초등 국어 교과서의 단원 도입면(도비라)과 본문 삽화를 그렸습니다.",
      images: I("kor56", [1,2,3])
    },
    {
      id: "kor34", cat: "textbook", year: "2012–2013",
      title: "특수학교 초등 국어 3·4 삽화",
      client: "원광대 산학협력단",
      cover: "thumb/kor34-04.jpg",
      desc: "특수학교 초등 국어 교과서 본문 삽화와 만화를 그렸습니다. 같은 시기에 백석대 산학협력단의 중·고등 국어 삽화도 납품했습니다.",
      images: I("kor34", [1,2,3,4])
    },
    {
      id: "silgwa", cat: "textbook", year: "2012",
      title: "특수학교 초등 실과 삽화",
      client: "특수학교 교과서",
      cover: "thumb/silgwa-03.jpg",
      desc: "생활 속 장면을 담은 특수학교 초등 실과 교과서 삽화입니다.",
      images: I("silgwa", [2,3])
    },
    {
      id: "manual", cat: "textbook", year: "2011",
      title: "특수학교 직업교육 직무매뉴얼 삽화",
      client: "대한교과서 협업",
      cover: "thumb/manual-01.jpg",
      desc: "포장·조립, 음식 서비스, 사무 보조, 농업 직무를 단계별 그림으로 안내하는 직업교육 교재 삽화입니다.",
      images: I("manual", [1,2])
    },
    {
      id: "sanggo", cat: "history", year: "2007",
      title: "생생 상고사 – 치우대왕과 단군의 나라",
      client: "푸른디딤돌",
      cover: "thumb/sanggo-01.jpg",
      desc: "빛툰이 만화 원고를 만들고 협업 출판사가 편집과 유통을 맡은 역사만화 단행본입니다.",
      images: I("sanggo", [1,2])
    },
    {
      id: "survive", cat: "history", year: "2004–2007",
      title: "살아남기 시리즈 채색",
      client: "아이세움",
      cover: "thumb/survive-01.jpg",
      desc: "지진·남극·곤충세계·공룡세계·진시황릉·피라미드에서 살아남기 등 학습만화 10여 권의 채색을 맡았습니다.",
      images: I("survive", [1,2,3])
    },
    {
      id: "daekyo", cat: "history", year: "2005",
      title: "우리역사박물관 만화",
      client: "대교 · 기획사 생각과 느낌",
      cover: "thumb/daekyo-01.jpg",
      desc: "벽란도, 봉수 제도, 장승업 등 우리 역사 이야기를 짧은 만화로 그렸습니다.",
      images: I("daekyo", [1,2])
    },
    {
      id: "shinhan", cat: "pr", year: "2006",
      title: "신한은행 정보보안 만화",
      client: "지커뮤니케이션즈",
      cover: "thumb/shinhan-01.jpg",
      desc: "임직원 정보보안 교육용 만화 단행본입니다. 캐릭터를 디자인하고 매월 주제별 만화를 연재했습니다. 이 밖에 삼성정보통신, KTF, SKT, 소방방재청 등의 사보와 포스터 만화도 작업했습니다.",
      images: I("shinhan", [1,2])
    },
    {
      id: "kttc", cat: "pr", year: "2005",
      title: "한국기술거래소 홍보 간행물 일러스트",
      client: "한국기술거래소",
      cover: "thumb/kttc-01.jpg",
      desc: "기술 사업화 과정을 한눈에 보여 주는 홍보 간행물 일러스트입니다.",
      images: I("kttc", [1])
    },
    {
      id: "eland", cat: "pr", year: "2004",
      title: "이랜드 복지재단 홍보만화 ‘스크루지와 흥부’",
      client: "이랜드 복지재단",
      cover: "thumb/eland-01.jpg",
      desc: "나눔과 기부를 주제로 한 재단 홈페이지 홍보만화입니다.",
      images: I("eland", [1,2])
    },
    {
      id: "ion", cat: "pr", year: "2004",
      title: "한국이온 홍보만화",
      client: "한국이온",
      cover: "thumb/ion-01.jpg",
      desc: "기업 홍보용 컬러 만화입니다.",
      images: I("ion", [1])
    },
    {
      id: "games", cat: "serial", year: "2005",
      title: "게임 만화 연재 ‘GamWorld’",
      client: "더게임스 (전자신문 자회사)",
      cover: "thumb/games-01.jpg",
      desc: "게임 신문에 10여 회 연재한 게임 소재 컬러 만화입니다.",
      images: I("games", [1,2,3])
    },
    {
      id: "think", cat: "serial", year: "2002",
      title: "‘4학년 2반 모과장’ 연재",
      client: "한겨레 띵크머니",
      cover: "thumb/think-01.jpg",
      desc: "재테크 잡지에 12회 연재한 직장인 생활 만화입니다. 같은 시기 정부 홍보 만화잡지 ‘야호 코리아’에도 만화를 연재했습니다.",
      images: I("think", [1,2])
    },
    {
      id: "hunter", cat: "serial", year: "2001",
      title: "아빠는 사냥꾼",
      client: "좋은생각 디지털공모전 만화부문 1위",
      cover: "thumb/hunter-01.jpg",
      desc: "좋은생각 디지털공모전 만화부문 1위 수상작입니다.",
      images: I("hunter", [1,2])
    },
    {
      id: "beer", cat: "character", year: "2004",
      title: "부산 맥주 페스티벌 메인 캐릭터",
      client: "PNC",
      cover: "thumb/beer-01.jpg",
      desc: "판타지, 웨스턴, SF 등 콘셉트별로 디자인한 행사 메인 캐릭터 일러스트입니다.",
      images: I("beer", [1,2,3])
    }
  ],

  /* 작업 과정 보드 (메인의 '작업 과정' 섹션) */
  process: I("design-boards", [1,2,3,4,5,6,7,8]),

  /* 협력 작가 */
  artists: [
    {
      name: "성주삼", field: "역사만화 · 극화 · 일러스트",
      bio: "한국외국어대학교 사학과를 졸업하고 만화아카데미를 수료했습니다. 사학 전공을 살린 역사만화와 극화를 주로 그립니다.",
      credits: [
        "박영규 선생님의 만화 백제왕조실록 1·2권, 조선왕조실록 5권 (웅진)",
        "임진왜란 바다전쟁 (아울북, 2023)",
        "푸른 노인 (광복회, 2021)",
        "‘칼의 땅’ 일요신문 연재 (2014), ‘주막’ 코믹스퀘어·위비툰 연재",
        "‘우하하’ 낙농육우 연재 (2001–2008)"
      ],
      images: I("a-seong", [1,2,3,4,5,6,7])
    },
    {
      name: "유영승", field: "학습만화 · 웹툰 · 교과서 삽화", pen: "필명 유한검",
      bio: "출판 학습만화와 웹툰을 오가며 콘티부터 선화, 채색까지 전 공정을 작업합니다.",
      credits: [
        "박영규 선생님의 만화 조선·신라·고구려 왕조실록 (웅진)",
        "브리태니커 만화백과 10여 권 (아이세움)",
        "설민석의 그리스 로마 신화 대모험 (단꿈아이), 제중원 (김영사 주니어), 통째로 세계사 (휘슬러)",
        "웹툰 ‘갓진상’ (투믹스), ‘빙의검신 2’ 선화·‘천하제일 살수 2’ 데생 (카카오페이지)"
      ],
      images: I("a-yoo", [4,5,1,2,6])
    },
    {
      name: "홍재승", field: "교양만화 · 캐리커처 · 만화교육",
      bio: "교양서 만화와 일러스트, 디지털 캐리커처를 그리며, 한국만화영상진흥원 등에서 만화 강사로 활동하고 있습니다. 1997년 LG동아 국제만화전 스토리텔링 부문을 수상했습니다.",
      credits: [
        "세상에서 가장 좋은 직업 약사 (범문에듀케이션)",
        "만화로 배우는 중국 1등주 이야기 (한스미디어)",
        "알콩달콩 결혼의 역사가 궁금해!, 신화 속 상상동물 백과",
        "소설 『댓글부대』 홍보 웹툰 (인터파크)",
        "초등 교과서 실과·수학 삽화 (빛툰, 2025)"
      ],
      images: I("a-hong", [1,2,3,4,5,7])
    },
    {
      name: "김형진", field: "웹툰 · 콘티 · 캐리커처 · 교과서 삽화",
      bio: "2003년부터 만화를 그려 왔으며, 웹툰 콘티와 노블코믹스 각색, 교과서 삽화, 캐리커처를 작업합니다.",
      credits: [
        "실과 5–6 교과서 삽화 (미래엔, 2025)",
        "2026 정읍시 웹툰 공모전 최우수상, 2026 학산문화사 웹툰 공모전 우수상",
        "2023 국세청 웹툰 공모전 동상",
        "한국만화영상진흥원 웹툰 지원사업 선정 (2019·2021·2022)"
      ],
      images: I("a-kim", [4,5,6,3,1])
    },
    {
      name: "장수정", field: "시각디자인 · 컬러 · 일러스트",
      bio: "의상 디자이너로 일한 뒤 만화와 일러스트로 영역을 넓혔습니다. 컬러리스트기사 자격을 바탕으로 색채 계획과 채색을 맡습니다.",
      credits: [
        "특수학교 교과서 ‘초등 실과’ 삽화 (전남대 산학협력단, 2025)",
        "고등·초등 국어 교과서 삽화 (2017, 2024)",
        "단편만화 ‘운수 좋은 날’, ‘Return to Innocence’, ‘두 얼굴의 여자’",
        "밀알선교회 수어 안내 일러스트"
      ],
      images: I("a-jang", [1,2,3,4,6,7,8])
    }
  ],

  /* 유튜브 영상: 영상 주소의 v= 뒤 ID를 넣으면 '영상' 섹션이 나타납니다.
     예) { id: "dQw4w9WgXcQ", title: "작업 과정 타임랩스" } */
  videos: []
};
