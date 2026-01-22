// 수가코드 데이터 (의료행위)
const procedureCodes = [
    {
        code: '99001',
        name: '집중 외래 진찰료 1',
        category: '진찰료',
        description: '초진 시 30분 이상 상담'
    },
    {
        code: '99002',
        name: '집중 외래 진찰료 2',
        category: '진찰료',
        description: '재진 시 20분 이상 상담'
    },
    {
        code: '99201',
        name: '초음파검사',
        category: '초음파 검사',
        description: '부위별 초음파 검사'
    },
    {
        code: '99202',
        name: '흉부 단순촬영',
        category: 'X-ray 검사',
        description: '가슴 부위 X선 촬영'
    },
    {
        code: '99203',
        name: '복부 단순촬영',
        category: 'X-ray 검사',
        description: '복부 부위 X선 촬영'
    },
    {
        code: '99204',
        name: '혈액검사',
        category: '검사료',
        description: '일반혈액검사'
    },
    {
        code: '99205',
        name: '혈당검사',
        category: '검사료',
        description: '혈당 측정'
    },
    {
        code: '99206',
        name: '심전도',
        category: '특수검사',
        description: '심장 기능 검사'
    },
    {
        code: '99207',
        name: '스트레스 검사',
        category: '특수검사',
        description: '운동부하 심전도'
    },
    {
        code: '99208',
        name: '내시경검사',
        category: '내시경',
        description: '위/장 내시경'
    },
    {
        code: '99209',
        name: '치료주입료',
        category: '투약',
        description: '정맥주사 치료'
    },
    {
        code: '99210',
        name: '근육주사',
        category: '투약',
        description: '근육 주입'
    }
];

// 질병코드 데이터 (ICD-10)
const diseaseCodes = [
    {
        code: 'J00',
        name: '급성 비염(코감기)',
        engName: 'Acute Nasopharyngitis',
        category: '호흡기질환',
        description: '바이러스성 감기'
    },
    {
        code: 'J01',
        name: '급성 부비동염',
        engName: 'Acute Sinusitis',
        category: '호흡기질환',
        description: '부비동 감염'
    },
    {
        code: 'J02',
        name: '급성 인두염',
        engName: 'Acute Pharyngitis',
        category: '호흡기질환',
        description: '목의 염증'
    },
    {
        code: 'J03',
        name: '급성 편도염',
        engName: 'Acute Tonsillitis',
        category: '호흡기질환',
        description: '편도선 감염'
    },
    {
        code: 'J04',
        name: '급성 후두염',
        engName: 'Acute Laryngitis',
        category: '호흡기질환',
        description: '성대의 염증'
    },
    {
        code: 'I10',
        name: '필수(원발성)고혈압',
        engName: 'Essential Hypertension',
        category: '순환계질환',
        description: '혈압 상승'
    },
    {
        code: 'I11',
        name: '고혈압성 심질환',
        engName: 'Hypertensive Heart Disease',
        category: '순환계질환',
        description: '고혈압으로 인한 심장질환'
    },
    {
        code: 'I21',
        name: '급성심근경색증',
        engName: 'Acute Myocardial Infarction',
        category: '순환계질환',
        description: '심장 마비'
    },
    {
        code: 'E10',
        name: '인슐린 의존성 당뇨병',
        engName: 'Type 1 Diabetes Mellitus',
        category: '대사질환',
        description: '제1형 당뇨'
    },
    {
        code: 'E11',
        name: '인슐린 비의존성 당뇨병',
        engName: 'Type 2 Diabetes Mellitus',
        category: '대사질환',
        description: '제2형 당뇨'
    },
    {
        code: 'M79.3',
        name: '근육병증',
        engName: 'Myopathy',
        category: '근골격질환',
        description: '근육 질환'
    },
    {
        code: 'M54',
        name: '등통증',
        engName: 'Dorsalgia',
        category: '근골격질환',
        description: '척추 통증'
    },
    {
        code: 'K21',
        name: '위식도역류질환',
        engName: 'Gastro-Esophageal Reflux Disease',
        category: '소화기질환',
        description: 'GERD'
    },
    {
        code: 'K29',
        name: '위염 및 십이지장염',
        engName: 'Gastritis and Duodenitis',
        category: '소화기질환',
        description: '위 염증'
    },
    {
        code: 'F32',
        name: '우울증',
        engName: 'Depressive Episode',
        category: '정신질환',
        description: '주요 우울장애'
    },
    {
        code: 'F41',
        name: '불안장애',
        engName: 'Anxiety Disorder',
        category: '정신질환',
        description: '불안증'
    }
];
