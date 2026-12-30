// 제공 자료와 보충 근거를 반영한 질환 정보입니다.
const diseases = [
    {
        "name":  "고혈압",
        "category":  "순환기계",
        "definition":  "혈관 속 혈액의 압력이 정상보다 높아진 질환입니다.",
        "symptoms":  [
                         "대부분 증상이 없으며 일부에서 두통이나 어지러움이 나타날 수 있습니다."
                     ],
        "care":  [
                     "혈압을 정기적으로 측정하고 저염식과 규칙적인 운동을 실천하세요."
                 ],
        "warnings":  [
                         "심한 두통, 가슴통증, 호흡곤란 등이 발생하면 즉시 진료받으세요."
                     ],
        "sources":  [
                        {
                            "url":  "https://health.kdca.go.kr/",
                            "title":  "제공 자료의 출처 기관 · 질병관리청 국가건강정보포털 (기관 안내)"
                        }
                    ]
    },
    {
        "name":  "저혈압",
        "category":  "순환기계",
        "definition":  "혈압이 정상 범위보다 낮아 어지러움 등의 증상이 나타날 수 있는 질환입니다.",
        "symptoms":  [
                         "어지러움",
                         "피로감",
                         "시야 흐림",
                         "실신"
                     ],
        "care":  [
                     "갑자기 일어나지 말고 충분히 휴식하며 수분 섭취를 관리하세요.",
                     "누운 자세에서 앉고, 잠시 쉬었다가 천천히 일어나세요.",
                     "어지러움이나 실신이 반복되면 원인 확인을 위해 진료받으세요."
                 ],
        "warnings":  [
                         "의식을 잃거나 심한 혼란, 식은땀 등이 나타나면 응급 진료받으세요."
                     ],
        "sources":  [
                        {
                            "url":  "https://www.amc.seoul.kr/asan/healthinfo/disease/diseaseList.do",
                            "title":  "제공 자료의 출처 기관 · 서울아산병원 (기관 안내)"
                        },
                        {
                            "url":  "https://www.nhs.uk/conditions/low-blood-pressure-hypotension/",
                            "title":  "보충 근거 · NHS · 저혈압"
                        }
                    ]
    },
    {
        "name":  "급성심근경색증",
        "category":  "순환기계",
        "definition":  "심장에 혈액을 공급하는 관상동맥이 막혀 심장근육이 손상되는 질환입니다.",
        "symptoms":  [
                         "가슴 통증",
                         "식은땀",
                         "호흡곤란",
                         "메스꺼움"
                     ],
        "care":  [
                     "처방된 약을 복용하고 정기적으로 심장 상태를 확인하세요."
                 ],
        "warnings":  [
                         "갑작스러운 가슴 통증이 발생하면 즉시 119에 신고하세요."
                     ],
        "sources":  [
                        {
                            "url":  "https://health.kdca.go.kr/",
                            "title":  "제공 자료의 출처 기관 · 질병관리청 (기관 안내)"
                        }
                    ]
    },
    {
        "name":  "협심증",
        "category":  "순환기계",
        "definition":  "관상동맥이 좁아져 심장근육에 충분한 산소가 공급되지 않는 질환입니다.",
        "symptoms":  [
                         "가슴 압박감",
                         "흉통",
                         "어깨와 팔의 통증"
                     ],
        "care":  [
                     "무리한 활동을 피하고 처방된 약을 정확하게 복용하세요."
                 ],
        "warnings":  [
                         "통증이 심하거나 지속되면 심근경색 가능성이 있으므로 119에 신고하세요."
                     ],
        "sources":  [
                        {
                            "url":  "https://www.amc.seoul.kr/asan/healthinfo/disease/diseaseList.do",
                            "title":  "제공 자료의 출처 기관 · 서울아산병원 (기관 안내)"
                        }
                    ]
    },
    {
        "name":  "심부전",
        "category":  "순환기계",
        "definition":  "심장이 혈액을 충분히 내보내지 못해 신체에 필요한 혈액 공급이 부족해지는 질환입니다.",
        "symptoms":  [
                         "호흡곤란",
                         "발목 부종",
                         "피로감."
                     ],
        "care":  [
                     "체중과 부종을 관찰하고 의료진의 지시에 따라 수분과 염분을 관리하세요.",
                     "규칙적으로 체중을 측정하고 호흡곤란·부종 변화를 기록하세요.",
                     "활동량과 운동은 심장재활팀 또는 의료진과 상의하세요."
                 ],
        "warnings":  [
                         "갑자기 숨이 차거나 부종이 심해지면 즉시 진료받으세요.",
                         "갑작스러운 체중 증가는 체액이 쌓이는 신호일 수 있어 의료진에게 알리세요."
                     ],
        "sources":  [
                        {
                            "url":  "https://www.amc.seoul.kr/asan/healthinfo/disease/diseaseList.do",
                            "title":  "제공 자료의 출처 기관 · 서울아산병원 (기관 안내)"
                        },
                        {
                            "url":  "https://www.nhs.uk/conditions/heart-failure/",
                            "title":  "보충 근거 · NHS · 심부전"
                        }
                    ]
    },
    {
        "name":  "부정맥",
        "category":  "순환기계",
        "definition":  "심장의 전기 신호에 이상이 생겨 심장박동이 불규칙해지는 질환입니다.",
        "symptoms":  [
                         "두근거림",
                         "어지러움",
                         "피로감",
                         "실신."
                     ],
        "care":  [
                     "맥박 변화를 관찰하고 처방된 약을 규칙적으로 복용하세요."
                 ],
        "warnings":  [
                         "실신, 심한 가슴 통증, 호흡곤란이 나타나면 응급진료를 받으세요."
                     ],
        "sources":  [
                        {
                            "url":  "https://www.amc.seoul.kr/asan/healthinfo/disease/diseaseList.do",
                            "title":  "제공 자료의 출처 기관 · 서울아산병원 (기관 안내)"
                        }
                    ]
    },
    {
        "name":  "뇌졸중",
        "category":  "순환기계·신경계",
        "definition":  "뇌혈관이 막히거나 터져 뇌 조직이 손상되는 질환입니다.",
        "symptoms":  [
                         "한쪽 마비",
                         "언어장애",
                         "어지러움",
                         "시야장애."
                     ],
        "care":  [
                     "혈압과 건강 상태를 관리하고 의료진의 재활 지시에 따르세요."
                 ],
        "warnings":  [
                         "갑작스러운 얼굴·팔 마비나 언어장애가 나타나면 즉시 119에 신고하세요."
                     ],
        "sources":  [
                        {
                            "url":  "https://www.amc.seoul.kr/asan/healthinfo/disease/diseaseList.do",
                            "title":  "제공 자료의 출처 기관 · 서울아산병원 뇌졸중 질환백과 (기관 안내)"
                        }
                    ]
    },
    {
        "name":  "이상지질혈증(고지혈증)",
        "category":  "순환기계",
        "definition":  "혈액 속 콜레스테롤이나 중성지방 수치가 비정상적인 상태입니다.",
        "symptoms":  [
                         "대부분 특별한 증상이 없습니다."
                     ],
        "care":  [
                     "균형 잡힌 식사와 규칙적인 운동을 실천하고 정기적으로 혈액검사를 받으세요."
                 ],
        "warnings":  [
                         "가슴 통증이나 갑작스러운 마비가 발생하면 즉시 응급진료를 받으세요."
                     ],
        "sources":  [
                        {
                            "url":  "https://health.kdca.go.kr/",
                            "title":  "제공 자료의 출처 기관 · 질병관리청 (기관 안내)"
                        }
                    ]
    },
    {
        "name":  "천식",
        "category":  "호흡기계",
        "definition":  "기관지에 만성적인 염증이 생겨 기도가 좁아지는 질환입니다.",
        "symptoms":  [
                         "기침",
                         "쌕쌕거리는 숨소리",
                         "호흡곤란",
                         "가슴 답답함."
                     ],
        "care":  [
                     "알레르기 유발 물질을 피하고 처방된 흡입제를 사용하세요.",
                     "흡입기 사용법을 의료진에게 확인하고 개인별 천식 행동계획을 마련하세요.",
                     "증상이 심해지는 유발 요인과 흡입기 사용 빈도를 기록하세요."
                 ],
        "warnings":  [
                         "숨쉬기 어렵거나 흡입제를 사용해도 호전되지 않으면 응급진료를 받으세요.",
                         "흡입기를 평소보다 자주 찾거나 치료로 조절되지 않으면 진료받으세요."
                     ],
        "sources":  [
                        {
                            "url":  "https://health.kdca.go.kr/",
                            "title":  "제공 자료의 출처 기관 · 질병관리청 (기관 안내)"
                        },
                        {
                            "url":  "https://www.nhs.uk/conditions/asthma/",
                            "title":  "보충 근거 · NHS · 천식"
                        }
                    ]
    },
    {
        "name":  "폐렴",
        "category":  "호흡기계",
        "definition":  "세균이나 바이러스 등의 감염으로 폐에 염증이 생기는 질환입니다.",
        "symptoms":  [
                         "기침",
                         "발열",
                         "가래",
                         "호흡곤란",
                         "흉통."
                     ],
        "care":  [
                     "충분히 휴식하고 수분을 섭취하며 처방된 치료를 따르세요."
                 ],
        "warnings":  [
                         "호흡곤란이나 의식 변화가 나타나면 즉시 진료받으세요."
                     ],
        "sources":  [
                        {
                            "url":  "https://www.amc.seoul.kr/asan/healthinfo/disease/diseaseList.do",
                            "title":  "제공 자료의 출처 기관 · 서울아산병원 (기관 안내)"
                        }
                    ]
    },
    {
        "name":  "폐결핵",
        "category":  "호흡기계",
        "definition":  "결핵균이 폐에 감염되어 염증을 일으키는 전염성 질환입니다.",
        "symptoms":  [
                         "2주 이상 지속되는 기침",
                         "가래",
                         "발열",
                         "야간 발한."
                     ],
        "care":  [
                     "처방된 약을 꾸준히 복용하고 기침 예절과 환기를 실천하세요."
                 ],
        "warnings":  [
                         "약을 임의로 중단하지 말고 전염성 여부와 격리 지침을 의료진에게 확인하세요."
                     ],
        "sources":  [
                        {
                            "url":  "https://health.kdca.go.kr/",
                            "title":  "제공 자료의 출처 기관 · 질병관리청 (기관 안내)"
                        }
                    ]
    },
    {
        "name":  "기관지염",
        "category":  "호흡기계",
        "definition":  "폐로 공기를 전달하는 기관지에 염증이 발생하는 질환입니다.",
        "symptoms":  [
                         "기침",
                         "가래",
                         "가슴 답답함",
                         "피로감."
                     ],
        "care":  [
                     "충분한 휴식과 수분 섭취를 하고 담배 연기를 피하세요."
                 ],
        "warnings":  [
                         "고열이나 호흡곤란, 피가 섞인 가래가 나타나면 진료받으세요."
                     ],
        "sources":  [
                        {
                            "url":  "https://www.amc.seoul.kr/asan/healthinfo/disease/diseaseList.do",
                            "title":  "제공 자료의 출처 기관 · 서울아산병원 (기관 안내)"
                        }
                    ]
    },
    {
        "name":  "폐암",
        "category":  "호흡기계",
        "definition":  "폐 조직의 세포가 비정상적으로 증식하여 악성 종양을 형성하는 질환입니다.",
        "symptoms":  [
                         "지속적인 기침",
                         "객혈",
                         "흉통",
                         "체중 변화."
                     ],
        "care":  [
                     "처방된 치료를 따르고 호흡 상태와 영양 상태를 관리하세요."
                 ],
        "warnings":  [
                         "객혈이나 심한 호흡곤란이 나타나면 의료진에게 즉시 알리세요."
                     ],
        "sources":  [
                        {
                            "url":  "https://www.cancer.go.kr/",
                            "title":  "제공 자료의 출처 기관 · 국가암정보센터 (기관 안내)"
                        }
                    ]
    },
    {
        "name":  "만성폐쇄성폐질환",
        "category":  "호흡기계",
        "definition":  "기도와 폐에 지속적인 손상이 발생해 공기 흐름이 제한되는 만성 질환입니다.",
        "symptoms":  [
                         "만성 기침",
                         "가래",
                         "호흡곤란."
                     ],
        "care":  [
                     "금연하고 처방된 흡입제를 사용하며 호흡 재활을 실천하세요."
                 ],
        "warnings":  [
                         "평소보다 호흡곤란이 심해지거나 입술이 파래지면 응급진료를 받으세요."
                     ],
        "sources":  [
                        {
                            "url":  "https://health.kdca.go.kr/",
                            "title":  "제공 자료의 출처 기관 · 질병관리청 (기관 안내)"
                        }
                    ]
    },
    {
        "name":  "위염",
        "category":  "소화기계",
        "definition":  "위 점막에 염증이 발생하는 질환입니다.",
        "symptoms":  [
                         "속쓰림",
                         "복통",
                         "메스꺼움",
                         "소화불량."
                     ],
        "care":  [
                     "자극적인 음식을 피하고 규칙적으로 식사하세요."
                 ],
        "warnings":  [
                         "피를 토하거나 검은색 변이 나오면 즉시 진료받으세요."
                     ],
        "sources":  [
                        {
                            "url":  "https://www.amc.seoul.kr/asan/healthinfo/disease/diseaseList.do",
                            "title":  "제공 자료의 출처 기관 · 서울아산병원 (기관 안내)"
                        }
                    ]
    },
    {
        "name":  "위궤양",
        "category":  "소화기계",
        "definition":  "위 점막이 손상되어 위벽에 상처가 생기는 질환입니다.",
        "symptoms":  [
                         "명치 통증",
                         "속쓰림",
                         "메스꺼움."
                     ],
        "care":  [
                     "처방된 약을 복용하고 규칙적인 식사를 하세요."
                 ],
        "warnings":  [
                         "심한 복통, 토혈, 검은색 변이 나타나면 응급진료를 받으세요."
                     ],
        "sources":  [
                        {
                            "url":  "https://www.amc.seoul.kr/asan/healthinfo/disease/diseaseList.do",
                            "title":  "제공 자료의 출처 기관 · 서울아산병원 (기관 안내)"
                        }
                    ]
    },
    {
        "name":  "위암",
        "category":  "소화기계",
        "definition":  "위 점막의 세포가 비정상적으로 증식하여 발생하는 악성 종양입니다.",
        "symptoms":  [
                         "소화불량",
                         "복통",
                         "식욕 저하",
                         "체중 변화."
                     ],
        "care":  [
                     "영양 상태를 관리하고 치료 후 정기검진을 받으세요."
                 ],
        "warnings":  [
                         "지속적인 복통이나 출혈 증상이 나타나면 진료받으세요."
                     ],
        "sources":  [
                        {
                            "url":  "https://www.cancer.go.kr/",
                            "title":  "제공 자료의 출처 기관 · 국가암정보센터 (기관 안내)"
                        }
                    ]
    },
    {
        "name":  "대장암",
        "category":  "소화기계",
        "definition":  "대장 점막의 세포가 비정상적으로 증식하여 발생하는 악성 종양입니다.",
        "symptoms":  [
                         "배변 습관 변화",
                         "혈변",
                         "복통",
                         "빈혈."
                     ],
        "care":  [
                     "균형 잡힌 식사를 하고 정기적인 검진과 치료를 받으세요."
                 ],
        "warnings":  [
                         "혈변이나 지속적인 복통이 나타나면 진료받으세요."
                     ],
        "sources":  [
                        {
                            "url":  "https://www.cancer.go.kr/",
                            "title":  "제공 자료의 출처 기관 · 국가암정보센터 (기관 안내)"
                        }
                    ]
    },
    {
        "name":  "간염",
        "category":  "소화기계",
        "definition":  "바이러스나 약물 등 여러 원인으로 간에 염증이 생기는 질환입니다.",
        "symptoms":  [
                         "피로감",
                         "황달",
                         "식욕 저하",
                         "메스꺼움."
                     ],
        "care":  [
                     "충분히 휴식하고 처방된 치료를 따르며 간에 부담을 주는 물질을 피하세요."
                 ],
        "warnings":  [
                         "황달이 심해지거나 의식 변화가 생기면 즉시 진료받으세요."
                     ],
        "sources":  [
                        {
                            "url":  "https://health.kdca.go.kr/",
                            "title":  "제공 자료의 출처 기관 · 질병관리청 (기관 안내)"
                        }
                    ]
    },
    {
        "name":  "간경변",
        "category":  "소화기계",
        "definition":  "간에 지속적인 손상이 발생하여 정상 조직이 흉터 조직으로 바뀌는 질환입니다.",
        "symptoms":  [
                         "복수",
                         "황달",
                         "피로감",
                         "부종."
                     ],
        "care":  [
                     "정기적으로 간 기능을 확인하고 의료진의 식사 및 약물 지침을 따르세요."
                 ],
        "warnings":  [
                         "토혈, 검은색 변, 의식 변화가 발생하면 응급진료를 받으세요."
                     ],
        "sources":  [
                        {
                            "url":  "https://www.amc.seoul.kr/asan/healthinfo/disease/diseaseList.do",
                            "title":  "제공 자료의 출처 기관 · 서울아산병원 (기관 안내)"
                        }
                    ]
    },
    {
        "name":  "췌장염",
        "category":  "소화기계",
        "definition":  "소화효소를 만드는 췌장에 염증이 발생하는 질환입니다.",
        "symptoms":  [
                         "심한 상복부 통증",
                         "구토",
                         "메스꺼움",
                         "발열."
                     ],
        "care":  [
                     "의료진의 치료와 식사 지침을 따르고 통증 변화를 관찰하세요."
                 ],
        "warnings":  [
                         "갑작스러운 심한 복통과 반복적인 구토가 나타나면 즉시 진료받으세요."
                     ],
        "sources":  [
                        {
                            "url":  "https://www.amc.seoul.kr/asan/healthinfo/disease/diseaseList.do",
                            "title":  "제공 자료의 출처 기관 · 서울아산병원 (기관 안내)"
                        }
                    ]
    },
    {
        "name":  "당뇨병",
        "category":  "내분비계",
        "definition":  "인슐린이 부족하거나 제대로 작용하지 않아 혈액 속 포도당이 높아지는 질환입니다.",
        "symptoms":  [
                         "갈증",
                         "잦은 소변",
                         "피로감",
                         "식욕 증가."
                     ],
        "care":  [
                     "혈당을 확인하고 규칙적인 식사와 운동, 처방된 약물치료를 실천하세요.",
                     "발을 청결하고 건조하게 유지하고 상처나 피부 변화를 확인하세요.",
                     "정기적인 혈당 평가와 눈·발 등 합병증 검사를 의료진과 상의하세요."
                 ],
        "warnings":  [
                         "의식 저하나 심한 탈수 증상이 나타나면 응급진료를 받으세요."
                     ],
        "sources":  [
                        {
                            "url":  "https://health.kdca.go.kr/",
                            "title":  "제공 자료의 출처 기관 · 질병관리청 당뇨병 정보 (기관 안내)"
                        },
                        {
                            "url":  "https://111.wales.nhs.uk/diabetes%2Ctype2/",
                            "title":  "보충 근거 · NHS Wales · 제2형 당뇨병 건강 관리"
                        }
                    ]
    },
    {
        "name":  "갑상샘기능항진증",
        "category":  "내분비계",
        "definition":  "갑상샘 호르몬이 과도하게 분비되어 신체 대사가 빨라지는 질환입니다.",
        "symptoms":  [
                         "심장 두근거림",
                         "손 떨림",
                         "땀 증가",
                         "체중 변화."
                     ],
        "care":  [
                     "처방된 약을 복용하고 충분히 휴식하며 심박수 변화를 관찰하세요."
                 ],
        "warnings":  [
                         "고열, 심한 두근거림, 의식 변화가 발생하면 응급진료를 받으세요."
                     ],
        "sources":  [
                        {
                            "url":  "https://www.amc.seoul.kr/asan/healthinfo/disease/diseaseList.do",
                            "title":  "제공 자료의 출처 기관 · 서울아산병원 (기관 안내)"
                        }
                    ]
    },
    {
        "name":  "갑상샘기능저하증",
        "category":  "내분비계",
        "definition":  "갑상샘 호르몬이 충분히 만들어지지 않아 신체 대사가 느려지는 질환입니다.",
        "symptoms":  [
                         "피로감",
                         "추위에 민감함",
                         "변비",
                         "피부 건조."
                     ],
        "care":  [
                     "처방된 호르몬제를 규칙적으로 복용하고 정기적으로 검사를 받으세요."
                 ],
        "warnings":  [
                         "심한 무기력이나 의식 저하가 나타나면 즉시 진료받으세요."
                     ],
        "sources":  [
                        {
                            "url":  "https://www.amc.seoul.kr/asan/healthinfo/disease/diseaseList.do",
                            "title":  "제공 자료의 출처 기관 · 서울아산병원 (기관 안내)"
                        }
                    ]
    },
    {
        "name":  "치매",
        "category":  "신경계",
        "definition":  "뇌 기능이 저하되어 기억력과 판단력 등 인지 기능에 문제가 생기는 증후군입니다.",
        "symptoms":  [
                         "기억력 저하",
                         "언어장애",
                         "판단력 저하",
                         "길 찾기 어려움."
                     ],
        "care":  [
                     "규칙적인 생활을 유지하고 안전한 환경을 제공하며 인지 활동을 도우세요."
                 ],
        "warnings":  [
                         "갑자기 의식이나 인지 상태가 변하면 다른 질환 가능성도 있으므로 진료받으세요."
                     ],
        "sources":  [
                        {
                            "url":  "https://www.nid.or.kr/",
                            "title":  "제공 자료의 출처 기관 · 중앙치매센터 (기관 안내)"
                        }
                    ]
    },
    {
        "name":  "파킨슨병",
        "category":  "신경계",
        "definition":  "뇌에서 도파민을 만드는 신경세포가 점차 손상되는 퇴행성 신경질환입니다.",
        "symptoms":  [
                         "손 떨림",
                         "근육 경직",
                         "움직임 느려짐",
                         "균형 장애."
                     ],
        "care":  [
                     "낙상을 예방하고 규칙적인 재활 운동과 약물 복용을 도우세요."
                 ],
        "warnings":  [
                         "갑자기 움직임이 어려워지거나 반복적으로 넘어지면 의료진에게 알리세요."
                     ],
        "sources":  [
                        {
                            "url":  "https://www.amc.seoul.kr/asan/healthinfo/disease/diseaseList.do",
                            "title":  "제공 자료의 출처 기관 · 서울아산병원 (기관 안내)"
                        }
                    ]
    },
    {
        "name":  "뇌전증",
        "category":  "신경계",
        "definition":  "뇌 신경세포의 전기적 활동에 이상이 생겨 반복적으로 발작이 발생하는 질환입니다.",
        "symptoms":  [
                         "의식 변화",
                         "경련",
                         "멍하게 바라보기",
                         "감각 이상."
                     ],
        "care":  [
                     "처방된 약을 규칙적으로 복용하고 안전한 환경을 유지하세요.",
                     "발작 시작 시각과 지속 시간을 기록하고 주변의 위험한 물건을 치우세요."
                 ],
        "warnings":  [
                         "발작이 5분 이상 지속되거나 연속적으로 발생하면 119에 신고하세요. 발작 중에는 억지로 몸을 붙잡거나 입에 물건을 넣지 마세요.",
                         "경련이 멈춘 뒤 옆으로 눕히고 완전히 회복하기 전에는 음식이나 물을 주지 마세요. 처음 발생한 발작이나 회복 없이 이어지는 발작은 119에 도움을 요청하세요."
                     ],
        "sources":  [
                        {
                            "url":  "https://www.amc.seoul.kr/asan/healthinfo/disease/diseaseList.do",
                            "title":  "제공 자료의 출처 기관 · 서울아산병원 (기관 안내)"
                        },
                        {
                            "url":  "https://www.nhs.uk/symptoms/what-to-do-if-someone-has-a-seizure-fit/",
                            "title":  "보충 근거 · NHS · 발작 응급처치"
                        }
                    ]
    },
    {
        "name":  "편두통",
        "category":  "신경계",
        "definition":  "반복적으로 발생하는 두통 질환으로 신경계와 관련된 여러 증상이 동반될 수 있습니다.",
        "symptoms":  [
                         "한쪽 또는 양쪽의 두통",
                         "메스꺼움",
                         "빛과 소리에 대한 민감성."
                     ],
        "care":  [
                     "규칙적인 수면과 식사를 유지하고 두통 발생 양상을 기록하세요.",
                     "두통의 빈도와 강도, 동반 증상 및 사용한 약을 일지에 적어 진료 때 보여주세요."
                 ],
        "warnings":  [
                         "갑자기 발생한 극심한 두통이나 마비, 언어장애가 있으면 즉시 응급진료를 받으세요."
                     ],
        "sources":  [
                        {
                            "url":  "https://www.amc.seoul.kr/asan/healthinfo/disease/diseaseList.do",
                            "title":  "제공 자료의 출처 기관 · 서울아산병원 (기관 안내)"
                        },
                        {
                            "url":  "https://www.newcastle-hospitals.nhs.uk/services/neurosciences/neurology/headache-clinic/",
                            "title":  "보충 근거 · Newcastle Hospitals NHS · 두통 진료와 일지"
                        }
                    ]
    },
    {
        "name":  "알츠하이머병",
        "category":  "신경계",
        "definition":  "뇌 신경세포가 점차 손상되면서 기억력과 인지 기능이 저하되는 퇴행성 뇌질환입니다.",
        "symptoms":  [
                         "최근 기억력 저하",
                         "언어 능력 저하",
                         "판단력 감소."
                     ],
        "care":  [
                     "익숙한 생활환경을 유지하고 일정한 일과와 인지 활동을 도우세요."
                 ],
        "warnings":  [
                         "갑작스러운 혼란이나 의식 변화가 발생하면 의료진에게 알리세요."
                     ],
        "sources":  [
                        {
                            "url":  "https://www.nid.or.kr/",
                            "title":  "제공 자료의 출처 기관 · 중앙치매센터 (기관 안내)"
                        }
                    ]
    },
    {
        "name":  "골다공증",
        "category":  "근골격계",
        "definition":  "뼈의 양과 강도가 감소하여 골절 위험이 높아지는 질환입니다.",
        "symptoms":  [
                         "초기에는 증상이 거의 없으며 골절이나 허리 통증이 나타날 수 있습니다."
                     ],
        "care":  [
                     "균형 잡힌 식사와 안전한 신체활동을 실천하고 낙상을 예방하세요."
                 ],
        "warnings":  [
                         "가벼운 충격에도 골절이 발생할 수 있으므로 심한 통증이 있으면 진료받으세요."
                     ],
        "sources":  [
                        {
                            "url":  "https://www.amc.seoul.kr/asan/healthinfo/disease/diseaseList.do",
                            "title":  "제공 자료의 출처 기관 · 서울아산병원 (기관 안내)"
                        }
                    ]
    },
    {
        "name":  "퇴행성관절염",
        "category":  "근골격계",
        "definition":  "관절을 보호하는 연골이 점차 손상되어 통증과 염증이 발생하는 질환입니다.",
        "symptoms":  [
                         "관절 통증",
                         "뻣뻣함",
                         "움직임 제한."
                     ],
        "care":  [
                     "관절에 무리가 가지 않는 운동과 휴식을 적절히 병행하세요."
                 ],
        "warnings":  [
                         "관절이 갑자기 붓거나 붉어지고 열이 나면 진료받으세요."
                     ],
        "sources":  [
                        {
                            "url":  "https://www.amc.seoul.kr/asan/healthinfo/disease/diseaseList.do",
                            "title":  "제공 자료의 출처 기관 · 서울아산병원 (기관 안내)"
                        }
                    ]
    },
    {
        "name":  "류마티스관절염",
        "category":  "근골격계",
        "definition":  "면역체계가 자신의 관절 조직을 공격하여 만성적인 염증을 일으키는 자가면역질환입니다.",
        "symptoms":  [
                         "관절 통증",
                         "부종",
                         "아침 관절 뻣뻣함."
                     ],
        "care":  [
                     "처방된 약을 복용하고 관절에 무리가 가지 않도록 관리하세요."
                 ],
        "warnings":  [
                         "관절 통증과 부종이 심해지거나 발열이 동반되면 진료받으세요."
                     ],
        "sources":  [
                        {
                            "url":  "https://www.amc.seoul.kr/asan/healthinfo/disease/diseaseList.do",
                            "title":  "제공 자료의 출처 기관 · 서울아산병원 (기관 안내)"
                        }
                    ]
    },
    {
        "name":  "추간판탈출증",
        "category":  "근골격계",
        "definition":  "척추뼈 사이의 추간판이 돌출되어 주변 신경을 압박하는 질환입니다.",
        "symptoms":  [
                         "허리 통증",
                         "목 통증",
                         "팔다리 저림",
                         "근력 저하."
                     ],
        "care":  [
                     "올바른 자세를 유지하고 의료진이 권장하는 운동을 하세요."
                 ],
        "warnings":  [
                         "갑자기 다리 힘이 약해지거나 대소변 조절에 문제가 생기면 응급진료를 받으세요."
                     ],
        "sources":  [
                        {
                            "url":  "https://www.amc.seoul.kr/asan/healthinfo/disease/diseaseList.do",
                            "title":  "제공 자료의 출처 기관 · 서울아산병원 (기관 안내)"
                        }
                    ]
    },
    {
        "name":  "골절",
        "category":  "근골격계",
        "definition":  "외부 충격이나 질환 등으로 뼈가 부러지거나 금이 가는 상태입니다.",
        "symptoms":  [
                         "통증",
                         "부종",
                         "움직임 제한",
                         "변형."
                     ],
        "care":  [
                     "손상 부위를 보호하고 의료진의 고정 및 재활 지침을 따르세요."
                 ],
        "warnings":  [
                         "심한 통증, 감각 이상, 피부색 변화가 발생하면 즉시 의료진에게 알리세요."
                     ],
        "sources":  [
                        {
                            "url":  "https://www.amc.seoul.kr/asan/healthinfo/disease/diseaseList.do",
                            "title":  "제공 자료의 출처 기관 · 서울아산병원 (기관 안내)"
                        }
                    ]
    },
    {
        "name":  "만성콩팥병",
        "category":  "비뇨기계",
        "definition":  "콩팥 기능이 장기간 저하되어 노폐물과 수분을 제대로 배출하지 못하는 질환입니다.",
        "symptoms":  [
                         "부종",
                         "피로감",
                         "소변 변화",
                         "식욕 저하."
                     ],
        "care":  [
                     "정기적으로 콩팥 기능을 확인하고 의료진의 식사 및 수분 관리 지침을 따르세요.",
                     "염분·칼륨·인 섭취와 수분량은 콩팥 기능 및 검사 결과에 따라 의료진·영양사와 정하세요.",
                     "처방 외 약이나 건강기능식품을 사용하기 전 의료진에게 확인하세요."
                 ],
        "warnings":  [
                         "소변량이 급격히 줄거나 심한 호흡곤란이 발생하면 진료받으세요."
                     ],
        "sources":  [
                        {
                            "url":  "https://health.kdca.go.kr/",
                            "title":  "제공 자료의 출처 기관 · 질병관리청 (기관 안내)"
                        },
                        {
                            "url":  "https://www.nhs.uk/conditions/kidney-disease/living-with/",
                            "title":  "보충 근거 · NHS · 만성콩팥병 생활 관리"
                        }
                    ]
    },
    {
        "name":  "방광염",
        "category":  "비뇨기계",
        "definition":  "세균 등의 감염으로 방광에 염증이 발생하는 질환입니다.",
        "symptoms":  [
                         "배뇨 시 통증",
                         "잦은 소변",
                         "잔뇨감."
                     ],
        "care":  [
                     "충분한 수분 섭취를 유지하고 처방된 약을 복용하세요."
                 ],
        "warnings":  [
                         "발열이나 옆구리 통증이 동반되면 신장 감염 가능성이 있으므로 진료받으세요."
                     ],
        "sources":  [
                        {
                            "url":  "https://www.amc.seoul.kr/asan/healthinfo/disease/diseaseList.do",
                            "title":  "제공 자료의 출처 기관 · 서울아산병원 (기관 안내)"
                        }
                    ]
    },
    {
        "name":  "신우신염",
        "category":  "비뇨기계",
        "definition":  "세균 감염으로 콩팥과 신우에 염증이 발생하는 질환입니다.",
        "symptoms":  [
                         "고열",
                         "오한",
                         "옆구리 통증",
                         "메스꺼움."
                     ],
        "care":  [
                     "처방된 항생제를 복용하고 충분히 휴식하세요."
                 ],
        "warnings":  [
                         "고열과 심한 오한, 의식 변화가 발생하면 즉시 진료받으세요."
                     ],
        "sources":  [
                        {
                            "url":  "https://www.amc.seoul.kr/asan/healthinfo/disease/diseaseList.do",
                            "title":  "제공 자료의 출처 기관 · 서울아산병원 (기관 안내)"
                        }
                    ]
    },
    {
        "name":  "요로결석",
        "category":  "비뇨기계",
        "definition":  "소변이 이동하는 요로에 결석이 형성되어 통증이나 소변 장애를 일으키는 질환입니다.",
        "symptoms":  [
                         "옆구리 통증",
                         "혈뇨",
                         "메스꺼움",
                         "구토."
                     ],
        "care":  [
                     "의료진의 지시에 따라 수분 섭취와 식습관을 관리하세요."
                 ],
        "warnings":  [
                         "발열과 오한, 소변 배출 장애가 동반되면 신속히 진료받으세요."
                     ],
        "sources":  [
                        {
                            "url":  "https://www.amc.seoul.kr/asan/healthinfo/disease/diseaseList.do",
                            "title":  "제공 자료의 출처 기관 · 서울아산병원 (기관 안내)"
                        }
                    ]
    },
    {
        "name":  "자궁근종",
        "category":  "생식기계",
        "definition":  "자궁 근육층에 발생하는 양성 종양입니다.",
        "symptoms":  [
                         "생리량 증가",
                         "골반 통증",
                         "빈뇨",
                         "빈혈."
                     ],
        "care":  [
                     "생리량과 통증 변화를 관찰하고 정기검진을 받으세요."
                 ],
        "warnings":  [
                         "심한 출혈이나 갑작스러운 복통이 발생하면 진료받으세요."
                     ],
        "sources":  [
                        {
                            "url":  "https://www.amc.seoul.kr/asan/healthinfo/disease/diseaseList.do",
                            "title":  "제공 자료의 출처 기관 · 서울아산병원 (기관 안내)"
                        }
                    ]
    },
    {
        "name":  "자궁내막증",
        "category":  "생식기계",
        "definition":  "자궁 안쪽에 있어야 할 자궁내막과 비슷한 조직이 자궁 밖에서 자라는 질환입니다.",
        "symptoms":  [
                         "생리통",
                         "골반 통증",
                         "성교통",
                         "난임."
                     ],
        "care":  [
                     "통증과 생리 주기를 기록하고 정기적으로 진료받으세요."
                 ],
        "warnings":  [
                         "심한 골반 통증이나 비정상적인 출혈이 발생하면 진료받으세요."
                     ],
        "sources":  [
                        {
                            "url":  "https://www.amc.seoul.kr/asan/healthinfo/disease/diseaseList.do",
                            "title":  "제공 자료의 출처 기관 · 서울아산병원 (기관 안내)"
                        }
                    ]
    },
    {
        "name":  "자궁경부암",
        "category":  "생식기계",
        "definition":  "자궁과 질이 연결되는 자궁경부에 악성 종양이 발생하는 질환입니다.",
        "symptoms":  [
                         "비정상적인 질 출혈",
                         "골반 통증",
                         "분비물 변화."
                     ],
        "care":  [
                     "정기적인 검진을 받고 의료진의 치료 지침을 따르세요."
                 ],
        "warnings":  [
                         "비정상적인 출혈이 반복되면 진료받으세요."
                     ],
        "sources":  [
                        {
                            "url":  "https://www.cancer.go.kr/",
                            "title":  "제공 자료의 출처 기관 · 국가암정보센터 (기관 안내)"
                        }
                    ]
    },
    {
        "name":  "전립선암",
        "category":  "생식기계",
        "definition":  "남성의 전립선 세포가 비정상적으로 증식하여 발생하는 악성 종양입니다.",
        "symptoms":  [
                         "배뇨 곤란",
                         "잦은 소변",
                         "혈뇨 등이 나타날 수 있습니다."
                     ],
        "care":  [
                     "정기검진을 받고 치료 후 배뇨 상태를 관찰하세요."
                 ],
        "warnings":  [
                         "소변이 나오지 않거나 혈뇨가 나타나면 진료받으세요."
                     ],
        "sources":  [
                        {
                            "url":  "https://www.cancer.go.kr/",
                            "title":  "제공 자료의 출처 기관 · 국가암정보센터 (기관 안내)"
                        }
                    ]
    },
    {
        "name":  "아토피피부염",
        "category":  "피부계",
        "definition":  "피부 장벽 기능과 면역 반응의 이상으로 만성적인 염증과 가려움증이 나타나는 질환입니다.",
        "symptoms":  [
                         "피부 건조",
                         "가려움증",
                         "발진",
                         "습진."
                     ],
        "care":  [
                     "보습제를 사용하고 피부를 청결하게 유지하며 자극 물질을 피하세요.",
                     "손톱을 짧게 유지해 긁어서 피부가 손상되는 일을 줄이세요.",
                     "보습제와 처방된 외용제의 사용 방법을 의료진에게 확인하세요."
                 ],
        "warnings":  [
                         "피부에 진물이 나거나 감염이 의심되면 진료받으세요."
                     ],
        "sources":  [
                        {
                            "url":  "https://health.kdca.go.kr/",
                            "title":  "제공 자료의 출처 기관 · 질병관리청 (기관 안내)"
                        },
                        {
                            "url":  "https://www.nhs.uk/conditions/atopic-eczema/",
                            "title":  "보충 근거 · NHS · 아토피피부염"
                        }
                    ]
    },
    {
        "name":  "건선",
        "category":  "피부계",
        "definition":  "면역체계의 이상으로 피부 세포가 빠르게 증식하여 염증과 각질이 발생하는 만성 피부질환입니다.",
        "symptoms":  [
                         "붉은 반점",
                         "두꺼운 각질",
                         "가려움증."
                     ],
        "care":  [
                     "피부를 촉촉하게 유지하고 처방된 연고와 약물을 사용하세요."
                 ],
        "warnings":  [
                         "피부 증상이 갑자기 심해지거나 관절 통증이 동반되면 진료받으세요."
                     ],
        "sources":  [
                        {
                            "url":  "https://www.amc.seoul.kr/asan/healthinfo/disease/diseaseList.do",
                            "title":  "제공 자료의 출처 기관 · 서울아산병원 (기관 안내)"
                        }
                    ]
    },
    {
        "name":  "두드러기",
        "category":  "피부계",
        "definition":  "피부에 일시적으로 부풀어 오르는 발진과 가려움증이 발생하는 질환입니다.",
        "symptoms":  [
                         "붉은 발진",
                         "피부 부종",
                         "심한 가려움증."
                     ],
        "care":  [
                     "의심되는 유발 물질을 피하고 처방된 약을 복용하세요."
                 ],
        "warnings":  [
                         "입술이나 혀가 붓거나 호흡곤란이 발생하면 즉시 119에 신고하세요."
                     ],
        "sources":  [
                        {
                            "url":  "https://www.amc.seoul.kr/asan/healthinfo/disease/diseaseList.do",
                            "title":  "제공 자료의 출처 기관 · 서울아산병원 (기관 안내)"
                        }
                    ]
    },
    {
        "name":  "무좀",
        "category":  "피부계",
        "definition":  "곰팡이균이 피부에 감염되어 발생하는 피부질환입니다.",
        "symptoms":  [
                         "발가락 사이 가려움",
                         "각질",
                         "피부 갈라짐."
                     ],
        "care":  [
                     "발을 깨끗이 씻고 완전히 말리며 개인 수건을 사용하세요."
                 ],
        "warnings":  [
                         "염증이나 통증이 심해지면 진료받으세요."
                     ],
        "sources":  [
                        {
                            "url":  "https://health.kdca.go.kr/",
                            "title":  "제공 자료의 출처 기관 · 질병관리청 (기관 안내)"
                        }
                    ]
    },
    {
        "name":  "우울증",
        "category":  "정신건강",
        "definition":  "지속적인 우울감과 흥미 저하가 나타나 일상생활에 어려움을 주는 정신건강 질환입니다.",
        "symptoms":  [
                         "우울감",
                         "의욕 저하",
                         "수면 변화",
                         "집중력 저하."
                     ],
        "care":  [
                     "규칙적인 생활을 돕고 주변 사람들과 소통하며 전문적인 상담과 치료를 받도록 지원하세요."
                 ],
        "warnings":  [
                         "일상생활이 어려워질 정도로 증상이 심해지거나 안전이 걱정되는 상황이면 즉시 보호자와 의료진에게 알리세요."
                     ],
        "sources":  [
                        {
                            "url":  "https://www.ncmh.go.kr/",
                            "title":  "제공 자료의 출처 기관 · 국립정신건강센터 (기관 안내)"
                        }
                    ]
    },
    {
        "name":  "불안장애",
        "category":  "정신건강",
        "definition":  "일상적인 상황에서도 지나친 불안과 걱정이 지속되어 생활에 영향을 주는 질환입니다.",
        "symptoms":  [
                         "불안감",
                         "긴장",
                         "두근거림",
                         "수면장애."
                     ],
        "care":  [
                     "편안한 환경을 조성하고 규칙적인 생활과 전문적인 치료를 도우세요."
                 ],
        "warnings":  [
                         "불안으로 일상생활이 어려워지거나 신체 증상이 심해지면 전문적인 진료를 받으세요."
                     ],
        "sources":  [
                        {
                            "url":  "https://www.ncmh.go.kr/",
                            "title":  "제공 자료의 출처 기관 · 국립정신건강센터 (기관 안내)"
                        }
                    ]
    },
    {
        "name":  "공황장애",
        "category":  "정신건강",
        "definition":  "갑작스럽고 강한 공황발작이 반복되며 다시 발작이 발생할 것에 대한 걱정이 지속되는 질환입니다.",
        "symptoms":  [
                         "심장 두근거림",
                         "호흡곤란",
                         "어지러움",
                         "극심한 불안감."
                     ],
        "care":  [
                     "안정적인 환경을 제공하고 처방된 치료를 꾸준히 받도록 도우세요."
                 ],
        "warnings":  [
                         "처음 발생한 심한 가슴 통증이나 호흡곤란은 다른 응급질환일 수 있으므로 즉시 진료받으세요."
                     ],
        "sources":  [
                        {
                            "url":  "https://www.ncmh.go.kr/",
                            "title":  "제공 자료의 출처 기관 · 국립정신건강센터 (기관 안내)"
                        }
                    ]
    },
    {
        "name":  "조현병",
        "category":  "정신건강",
        "definition":  "사고와 감정, 지각 및 행동에 영향을 주는 만성 정신질환입니다.",
        "symptoms":  [
                         "환청",
                         "망상",
                         "사고의 혼란",
                         "사회적 위축."
                     ],
        "care":  [
                     "안정적인 환경을 유지하고 처방된 약물과 전문적인 치료를 꾸준히 받도록 도우세요."
                 ],
        "warnings":  [
                         "갑작스러운 증상 악화나 안전 문제가 발생하면 보호자와 의료진에게 즉시 알리세요."
                     ],
        "sources":  [
                        {
                            "url":  "https://www.ncmh.go.kr/",
                            "title":  "제공 자료의 출처 기관 · 국립정신건강센터 (기관 안내)"
                        }
                    ]
    },
    {
        "name":  "인플루엔자",
        "category":  "감염성 질환",
        "definition":  "인플루엔자 바이러스에 감염되어 발생하는 급성 호흡기 질환입니다.",
        "symptoms":  [
                         "고열",
                         "기침",
                         "인후통",
                         "근육통",
                         "피로감."
                     ],
        "care":  [
                     "충분히 휴식하고 수분을 섭취하며 손 씻기와 기침 예절을 실천하세요."
                 ],
        "warnings":  [
                         "호흡곤란이나 의식 변화가 나타나면 즉시 진료받으세요."
                     ],
        "sources":  [
                        {
                            "url":  "https://health.kdca.go.kr/",
                            "title":  "제공 자료의 출처 기관 · 질병관리청 (기관 안내)"
                        }
                    ]
    },
    {
        "name":  "코로나19",
        "category":  "감염성 질환",
        "definition":  "코로나19 바이러스에 감염되어 발생하는 호흡기 감염병입니다.",
        "symptoms":  [
                         "발열",
                         "기침",
                         "인후통",
                         "피로감",
                         "후각 및 미각 변화."
                     ],
        "care":  [
                     "휴식과 수분 섭취를 유지하고 손 씻기와 기침 예절을 실천하세요."
                 ],
        "warnings":  [
                         "심한 호흡곤란이나 의식 변화가 나타나면 응급진료를 받으세요."
                     ],
        "sources":  [
                        {
                            "url":  "https://health.kdca.go.kr/",
                            "title":  "제공 자료의 출처 기관 · 질병관리청 (기관 안내)"
                        }
                    ]
    },
    {
        "name":  "홍역",
        "category":  "감염성 질환",
        "definition":  "홍역 바이러스에 의해 발생하는 전염성이 매우 높은 급성 감염병입니다.",
        "symptoms":  [
                         "고열",
                         "기침",
                         "콧물",
                         "결막염",
                         "피부 발진."
                     ],
        "care":  [
                     "감염 예방 수칙을 지키고 충분히 휴식하며 의료진의 지침을 따르세요."
                 ],
        "warnings":  [
                         "홍역이 의심되면 다른 사람과의 접촉을 피하고 의료기관에 먼저 전화해 방문 방법을 확인하세요."
                     ],
        "sources":  [
                        {
                            "url":  "https://health.kdca.go.kr/",
                            "title":  "제공 자료의 출처 기관 · 질병관리청 (기관 안내)"
                        }
                    ]
    },
    {
        "name":  "수두",
        "category":  "감염성 질환",
        "definition":  "수두-대상포진 바이러스에 의해 발생하는 전염성 감염병입니다.",
        "symptoms":  [
                         "발열",
                         "가려움증",
                         "물집 형태의 발진."
                     ],
        "care":  [
                     "피부를 청결하게 유지하고 손톱을 짧게 관리하며 충분히 휴식하세요."
                 ],
        "warnings":  [
                         "피부에 심한 염증이 생기거나 호흡곤란이 나타나면 진료받으세요."
                     ],
        "sources":  [
                        {
                            "url":  "https://health.kdca.go.kr/",
                            "title":  "제공 자료의 출처 기관 · 질병관리청 (기관 안내)"
                        }
                    ]
    },
    {
        "name":  "폐렴구균 감염증",
        "category":  "감염성 질환",
        "definition":  "폐렴구균이라는 세균에 감염되어 폐렴, 수막염, 균혈증 등을 일으키는 질환입니다.",
        "symptoms":  [
                         "발열",
                         "기침",
                         "호흡곤란",
                         "흉통."
                     ],
        "care":  [
                     "손 씻기와 호흡기 위생을 지키고 예방접종 여부를 확인하세요."
                 ],
        "warnings":  [
                         "고열, 심한 호흡곤란, 의식 변화가 발생하면 응급진료를 받으세요."
                     ],
        "sources":  [
                        {
                            "url":  "https://health.kdca.go.kr/",
                            "title":  "제공 자료의 출처 기관 · 질병관리청 (기관 안내)"
                        }
                    ]
    },
    {
        "name":  "백내장",
        "category":  "눈 질환",
        "definition":  "눈의 수정체가 혼탁해져 빛이 제대로 통과하지 못하는 질환입니다.",
        "symptoms":  [
                         "시야 흐림",
                         "눈부심",
                         "시력 저하."
                     ],
        "care":  [
                     "정기적으로 안과 검진을 받고 눈을 보호하세요."
                 ],
        "warnings":  [
                         "갑작스러운 시력 저하나 심한 눈 통증이 나타나면 즉시 진료받으세요."
                     ],
        "sources":  [
                        {
                            "url":  "https://www.amc.seoul.kr/asan/healthinfo/disease/diseaseList.do",
                            "title":  "제공 자료의 출처 기관 · 서울아산병원 (기관 안내)"
                        }
                    ]
    },
    {
        "name":  "녹내장",
        "category":  "눈 질환",
        "definition":  "시신경이 손상되어 시야가 점차 좁아질 수 있는 질환입니다.",
        "symptoms":  [
                         "초기에는 증상이 거의 없으며 시야 감소가 나타날 수 있습니다."
                     ],
        "care":  [
                     "정기적인 안과 검진을 받고 처방된 안약을 사용하세요."
                 ],
        "warnings":  [
                         "심한 눈 통증, 두통, 구토, 갑작스러운 시력 저하가 나타나면 응급진료를 받으세요."
                     ],
        "sources":  [
                        {
                            "url":  "https://www.amc.seoul.kr/asan/healthinfo/disease/diseaseList.do",
                            "title":  "제공 자료의 출처 기관 · 서울아산병원 (기관 안내)"
                        }
                    ]
    },
    {
        "name":  "결막염",
        "category":  "눈 질환",
        "definition":  "눈의 흰자와 눈꺼풀 안쪽을 덮는 결막에 염증이 발생하는 질환입니다.",
        "symptoms":  [
                         "눈 충혈",
                         "가려움",
                         "눈물",
                         "눈곱."
                     ],
        "care":  [
                     "손을 자주 씻고 눈을 비비지 않으며 개인 수건을 사용하세요."
                 ],
        "warnings":  [
                         "심한 통증이나 시력 저하가 나타나면 안과 진료를 받으세요."
                     ],
        "sources":  [
                        {
                            "url":  "https://www.amc.seoul.kr/asan/healthinfo/disease/diseaseList.do",
                            "title":  "제공 자료의 출처 기관 · 서울아산병원 (기관 안내)"
                        }
                    ]
    },
    {
        "name":  "망막질환",
        "category":  "눈 질환",
        "definition":  "빛을 감지하는 눈 안쪽의 망막에 이상이 발생하는 질환을 통틀어 말합니다.",
        "symptoms":  [
                         "시야 흐림",
                         "시력 저하",
                         "물체가 휘어 보임."
                     ],
        "care":  [
                     "정기적인 안과 검진을 받고 기저질환을 관리하세요."
                 ],
        "warnings":  [
                         "갑자기 시야가 가려지거나 번쩍이는 빛과 비문증이 급격히 증가하면 즉시 안과 진료를 받으세요."
                     ],
        "sources":  [
                        {
                            "url":  "https://www.amc.seoul.kr/asan/healthinfo/disease/diseaseList.do",
                            "title":  "제공 자료의 출처 기관 · 서울아산병원 (기관 안내)"
                        }
                    ]
    },
    {
        "name":  "중이염",
        "category":  "귀·코·목",
        "definition":  "고막 안쪽의 중이에 염증이나 감염이 발생하는 질환입니다.",
        "symptoms":  [
                         "귀 통증",
                         "발열",
                         "귀 먹먹함",
                         "청력 저하."
                     ],
        "care":  [
                     "처방된 약을 복용하고 귀를 청결하게 관리하세요."
                 ],
        "warnings":  [
                         "심한 귀 통증이나 귀 뒤쪽 부종이 나타나면 진료받으세요."
                     ],
        "sources":  [
                        {
                            "url":  "https://www.amc.seoul.kr/asan/healthinfo/disease/diseaseList.do",
                            "title":  "제공 자료의 출처 기관 · 서울아산병원 (기관 안내)"
                        }
                    ]
    },
    {
        "name":  "알레르기 비염",
        "category":  "귀·코·목",
        "definition":  "꽃가루나 집먼지진드기 등의 알레르기 유발 물질에 반응하여 코 점막에 염증이 생기는 질환입니다.",
        "symptoms":  [
                         "재채기",
                         "콧물",
                         "코막힘",
                         "코 가려움."
                     ],
        "care":  [
                     "알레르기 유발 물질을 피하고 실내 환경을 청결하게 유지하세요."
                 ],
        "warnings":  [
                         "호흡곤란이나 심한 알레르기 반응이 나타나면 즉시 진료받으세요."
                     ],
        "sources":  [
                        {
                            "url":  "https://health.kdca.go.kr/",
                            "title":  "제공 자료의 출처 기관 · 질병관리청 (기관 안내)"
                        }
                    ]
    },
    {
        "name":  "부비동염",
        "category":  "귀·코·목",
        "definition":  "코 주변의 빈 공간인 부비동에 염증이 발생하는 질환입니다.",
        "symptoms":  [
                         "코막힘",
                         "누런 콧물",
                         "얼굴 통증",
                         "두통."
                     ],
        "care":  [
                     "충분한 수분을 섭취하고 실내 습도를 적절하게 유지하세요."
                 ],
        "warnings":  [
                         "눈 주위 부종이나 시력 변화, 심한 두통이 발생하면 진료받으세요."
                     ],
        "sources":  [
                        {
                            "url":  "https://www.amc.seoul.kr/asan/healthinfo/disease/diseaseList.do",
                            "title":  "제공 자료의 출처 기관 · 서울아산병원 (기관 안내)"
                        }
                    ]
    },
    {
        "name":  "편도염",
        "category":  "귀·코·목",
        "definition":  "목 안쪽에 위치한 편도에 바이러스나 세균 감염으로 염증이 발생하는 질환입니다.",
        "symptoms":  [
                         "목 통증",
                         "발열",
                         "삼킴 곤란",
                         "편도 부종."
                     ],
        "care":  [
                     "충분히 휴식하고 수분을 섭취하며 처방된 치료를 따르세요."
                 ],
        "warnings":  [
                         "침도 삼키기 어렵거나 호흡곤란이 발생하면 즉시 진료받으세요."
                     ],
        "sources":  [
                        {
                            "url":  "https://www.amc.seoul.kr/asan/healthinfo/disease/diseaseList.do",
                            "title":  "제공 자료의 출처 기관 · 서울아산병원 (기관 안내)"
                        }
                    ]
    },
    {
        "name":  "빈혈",
        "category":  "혈액계",
        "definition":  "혈액 속 헤모글로빈이나 적혈구가 부족하여 신체에 산소를 충분히 공급하지 못하는 상태입니다.",
        "symptoms":  [
                         "피로감",
                         "어지러움",
                         "창백함",
                         "두근거림."
                     ],
        "care":  [
                     "균형 잡힌 식사를 하고 원인에 맞는 치료를 받으세요."
                 ],
        "warnings":  [
                         "심한 호흡곤란이나 실신, 가슴 통증이 나타나면 즉시 진료받으세요."
                     ],
        "sources":  [
                        {
                            "url":  "https://www.amc.seoul.kr/asan/healthinfo/disease/diseaseList.do",
                            "title":  "제공 자료의 출처 기관 · 서울아산병원 (기관 안내)"
                        }
                    ]
    },
    {
        "name":  "백혈병",
        "category":  "혈액계",
        "definition":  "혈액을 만드는 골수에서 비정상적인 백혈구 세포가 과도하게 증식하는 혈액암입니다.",
        "symptoms":  [
                         "피로감",
                         "빈혈",
                         "발열",
                         "멍과 출혈."
                     ],
        "care":  [
                     "감염 예방을 위해 손 위생을 지키고 치료 및 영양 관리를 도우세요."
                 ],
        "warnings":  [
                         "고열이나 출혈이 발생하면 즉시 의료진에게 알리세요."
                     ],
        "sources":  [
                        {
                            "url":  "https://www.cancer.go.kr/",
                            "title":  "제공 자료의 출처 기관 · 국가암정보센터 (기관 안내)"
                        }
                    ]
    },
    {
        "name":  "혈우병",
        "category":  "혈액계",
        "definition":  "혈액응고에 필요한 특정 응고인자가 부족하여 출혈이 쉽게 발생하는 유전성 질환입니다.",
        "symptoms":  [
                         "쉽게 멍이 듦",
                         "코피",
                         "관절 출혈",
                         "출혈 지속."
                     ],
        "care":  [
                     "출혈을 예방하고 처방된 응고인자 치료를 따르세요."
                 ],
        "warnings":  [
                         "머리 손상이나 멈추지 않는 출혈이 발생하면 즉시 진료받으세요."
                     ],
        "sources":  [
                        {
                            "url":  "https://www.amc.seoul.kr/asan/healthinfo/disease/diseaseList.do",
                            "title":  "제공 자료의 출처 기관 · 서울아산병원 (기관 안내)"
                        }
                    ]
    },
    {
        "name":  "림프종",
        "category":  "혈액계",
        "definition":  "면역체계의 일부인 림프구에서 발생하는 악성 종양입니다.",
        "symptoms":  [
                         "림프절 부종",
                         "발열",
                         "야간 발한",
                         "체중 변화."
                     ],
        "care":  [
                     "감염 예방과 영양 관리에 신경 쓰고 치료 일정을 지키세요."
                 ],
        "warnings":  [
                         "원인을 알 수 없는 발열이나 림프절 크기 변화가 지속되면 진료받으세요."
                     ],
        "sources":  [
                        {
                            "url":  "https://www.cancer.go.kr/",
                            "title":  "제공 자료의 출처 기관 · 국가암정보센터 (기관 안내)"
                        }
                    ]
    },
    {
        "name":  "전신홍반루푸스",
        "category":  "면역계",
        "definition":  "면역체계가 자신의 신체 조직을 공격하여 여러 장기에 염증을 일으키는 자가면역질환입니다.",
        "symptoms":  [
                         "피부 발진",
                         "관절통",
                         "피로감",
                         "발열."
                     ],
        "care":  [
                     "자외선을 피하고 정기적으로 검사받으며 처방된 약을 복용하세요."
                 ],
        "warnings":  [
                         "흉통, 호흡곤란, 소변량 감소 등 새로운 증상이 나타나면 진료받으세요."
                     ],
        "sources":  [
                        {
                            "url":  "https://www.amc.seoul.kr/asan/healthinfo/disease/diseaseList.do",
                            "title":  "제공 자료의 출처 기관 · 서울아산병원 (기관 안내)"
                        }
                    ]
    },
    {
        "name":  "알레르기질환",
        "category":  "면역계",
        "definition":  "면역체계가 특정 물질에 과민하게 반응하여 여러 증상을 일으키는 질환입니다.",
        "symptoms":  [
                         "피부 발진",
                         "가려움",
                         "재채기",
                         "콧물",
                         "눈물."
                     ],
        "care":  [
                     "알레르기 유발 물질을 확인하고 접촉을 피하세요."
                 ],
        "warnings":  [
                         "혀나 목이 붓거나 호흡곤란, 어지러움이 동반되면 즉시 119에 신고하세요."
                     ],
        "sources":  [
                        {
                            "url":  "https://health.kdca.go.kr/",
                            "title":  "제공 자료의 출처 기관 · 질병관리청 (기관 안내)"
                        }
                    ]
    }
];