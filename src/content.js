export const content = {
  serviceName: '대신해드립니다',
  header: {
    navLabel: '주요 메뉴',
    themeToggle: {
      dark: '다크 모드로 전환',
      light: '라이트 모드로 전환',
    },
    links: [
      { label: '서비스 소개', href: '#services' },
      { label: '이용 방법', href: '#how-it-works' },
      { label: '대기자 등록', href: '#waitlist' },
    ],
  },
  hero: {
    eyebrow: '미뤄둔 일을 편하게 맡겨보세요',
    title: '시간이 없어 미뤄둔 일, 맡겨보세요',
    description:
      '전구 교체부터 등교 도움까지, 직접 하기 어려운 일을 대신해드려요.',
    cta: '대기자 등록하기',
    ctaHref: '#waitlist',
  },
  services: {
    id: 'services',
    title: '이런 일, 혼자서 미루고 있지 않나요?',
    description: '시간이나 손이 부족해 미뤄둔 일에 도움을 요청해보세요.',
    items: [
      {
        title: '전구 교체',
        description: '교체가 막막한 전구, 도움을 요청해보세요.',
        icon: 'bulb',
      },
      {
        title: '아이 등교 도움',
        description: '등교에 도움이 필요할 때 요청해보세요.',
        icon: 'school',
      },
      {
        title: '미뤄둔 일',
        description: '직접 하기 어려운 일이 있다면 편하게 알려주세요.',
        icon: 'clock',
      },
    ],
  },
  howItWorks: {
    id: 'how-it-works',
    title: '신청부터 완료까지, 간단하게',
    description: '필요한 일을 신청하고, 진행 과정을 확인해보세요.',
    steps: [
      {
        title: '신청',
        description: '필요한 일을 알려주세요.',
      },
      {
        title: '수락',
        description: '요청을 확인하고 진행 여부를 안내해요.',
      },
      {
        title: '진행',
        description: '정한 내용에 따라 일을 진행해요.',
      },
      {
        title: '완료',
        description: '요청한 일을 마무리해요.',
      },
    ],
  },
  waitlist: {
    id: 'waitlist',
    eyebrow: '대기자 등록',
    title: '서비스 소식을 가장 먼저 받아보세요',
    description: '이메일을 등록하고 서비스 소식을 받아보세요.',
    emailLabel: '이메일 주소',
    emailPlaceholder: 'email@example.com',
    submit: '등록하기',
    error: '올바른 이메일 주소를 입력해주세요.',
    done: '대기자 등록이 완료되었습니다.',
    countLabel: '이 브라우저에서 등록된 대기자: {count}명',
  },
  finalCta: {
    id: 'final-cta',
    title: '미뤄둔 일에 도움을 요청해보세요',
    description: '대기자 명단에 등록하고 서비스 소식을 받아보세요.',
    cta: '대기자 등록하기',
    ctaHref: '#waitlist',
  },
  footer: {
    copyright: '대신해드립니다',
  },
}
