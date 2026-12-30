// 질환 정보만 모아 둔 파일. 보건과 팀원이 이 파일의 글을 검토·수정하면 됩니다.
const diseases = [
  {
    name: "고혈압",
    category: "순환기",
    definition: "수축기혈압 140mmHg 이상 또는 이완기혈압 90mmHg 이상인 상태입니다.",
    symptoms: ["대부분 특별한 증상이 없음", "일부는 두통, 어지러움, 두근거림, 호흡곤란"],
    care: ["음식을 싱겁게 먹기", "주 5회 이상, 하루 30분 이상 유산소 운동", "금연하고 술 줄이기", "혈압을 정기적으로 측정하기", "처방약을 임의로 끊지 않기"],
    warnings: ["가슴 통증, 심한 호흡곤란, 갑작스러운 마비나 말 어눌함이 있으면 즉시 119", "증상이 변하거나 혈압 변동이 크면 바로 진료받기"],
    sources: [
      { title: "질병관리청 국가건강정보포털: 고혈압", url: "https://health.kdca.go.kr/healthinfo/biz/health/gnrlzHealthInfo/gnrlzHealthInfo/gnrlzHealthInfoView.do?cntnts_sn=6765" }
    ]
  },
  {
    name: "당뇨병",
    category: "내분비",
    definition: "인슐린이 부족하거나 제대로 작용하지 않아 혈당이 높아지는 질환입니다.",
    symptoms: ["물을 많이 마심, 소변을 자주 봄, 많이 먹음", "피로, 무기력", "증상이 없을 수도 있음"],
    care: ["혈당을 정기적으로 확인하기", "규칙적으로 식사하고 운동하기", "저혈당에 대비해 사탕이나 주스 지니기"],
    warnings: ["식은땀, 손 떨림, 어지러움은 저혈당 신호일 수 있음", "혈당 70mg/dL 미만이고 의식이 있으면 당분 15~20g 섭취 후 15분 뒤 다시 측정", "의식이 없으면 음식을 먹이지 말고 즉시 119"],
    sources: [
      { title: "질병관리청 국가건강정보포털: 저혈당", url: "https://health.kdca.go.kr/healthinfo/biz/health/gnrlzHealthInfo/gnrlzHealthInfo/gnrlzHealthInfoView.do?cntnts_sn=6900" },
      { title: "정책브리핑(질병관리청): Q&A로 알아보는 당뇨병", url: "https://www.korea.kr/news/healthView.do?newsId=148936400" }
    ]
  }
];
