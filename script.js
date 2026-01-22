// 전역 데이터 저장소
let procedureData = [];
let diseaseData = [];

// JSON 파일 로드
async function loadData() {
    try {
        // procedures.json 로드
        const procedureResponse = await fetch('procedures.json');
        if (procedureResponse.ok) {
            const procedureJson = await procedureResponse.json();
            procedureData = procedureJson.procedures;
            console.log('수가코드 데이터 로드 완료:', procedureData.length + '개');
        } else {
            console.warn('procedures.json을 찾을 수 없습니다. 기본 데이터 사용');
            procedureData = procedureCodes;
        }
        
        // diseases.json 로드
        const diseaseResponse = await fetch('diseases.json');
        if (diseaseResponse.ok) {
            const diseaseJson = await diseaseResponse.json();
            diseaseData = diseaseJson.diseases;
            console.log('질병코드 데이터 로드 완료:', diseaseData.length + '개');
        } else {
            console.warn('diseases.json을 찾을 수 없습니다. 기본 데이터 사용');
            diseaseData = diseaseCodes;
        }
    } catch (error) {
        console.error('데이터 로드 실패:', error);
        // 폴백: 기본 데이터 사용
        procedureData = procedureCodes;
        diseaseData = diseaseCodes;
    }
}

// 탭 전환 기능
document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const tabName = this.dataset.tab;
        
        // 모든 탭 버튼 비활성화
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        // 모든 컨텐츠 숨기기
        document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
        
        // 선택된 탭만 활성화
        this.classList.add('active');
        document.getElementById(tabName).classList.add('active');
    });
});

// Enter 키 검색
document.getElementById('procedureSearch').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        searchProcedure();
    }
});

document.getElementById('diseaseSearch').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        searchDisease();
    }
});

// 수가코드 검색
function searchProcedure() {
    const keyword = document.getElementById('procedureSearch').value.trim();
    const resultsDiv = document.getElementById('procedureResults');
    
    if (keyword === '') {
        resultsDiv.innerHTML = '<div class="no-results"><div class="no-results-icon">🔍</div><p>검색어를 입력하세요</p></div>';
        return;
    }
    
    const results = procedureData.filter(item => 
        item.code.includes(keyword) || 
        item.name.includes(keyword) ||
        item.category.includes(keyword) ||
        item.description.includes(keyword)
    );
    
    displayResults(results, resultsDiv, 'procedure');
}

// 질병코드 검색
function searchDisease() {
    const keyword = document.getElementById('diseaseSearch').value.trim();
    const resultsDiv = document.getElementById('diseaseResults');
    
    if (keyword === '') {
        resultsDiv.innerHTML = '<div class="no-results"><div class="no-results-icon">🔍</div><p>검색어를 입력하세요</p></div>';
        return;
    }
    
    const results = diseaseData.filter(item => 
        item.code.includes(keyword) || 
        item.name.includes(keyword) ||
        item.engName.includes(keyword) ||
        item.category.includes(keyword) ||
        item.description.includes(keyword)
    );
    
    displayResults(results, resultsDiv, 'disease');
}

// 검색 결과 표시
function displayResults(results, container, type) {
    if (results.length === 0) {
        container.innerHTML = '<div class="no-results"><div class="no-results-icon">❌</div><p>검색 결과가 없습니다</p></div>';
        return;
    }
    
    let html = '';
    
    results.forEach(item => {
        if (type === 'procedure') {
            const costDisplay = item.cost ? `<div class="result-cost">💰 ${item.cost.toLocaleString()}원</div>` : '';
            html += `
                <div class="result-item">
                    <div class="result-code">${escapeHtml(item.code)}</div>
                    <div class="result-name">${escapeHtml(item.name)}</div>
                    <div class="result-detail">
                        <strong>분류:</strong> ${escapeHtml(item.category)}<br>
                        <strong>설명:</strong> ${escapeHtml(item.description)}
                    </div>
                    ${costDisplay}
                </div>
            `;
        } else {
            html += `
                <div class="result-item">
                    <div class="result-code">${escapeHtml(item.code)}</div>
                    <div class="result-name">${escapeHtml(item.name)}</div>
                    <div class="result-detail">
                        <strong>영문명:</strong> ${escapeHtml(item.engName)}<br>
                        <strong>분류:</strong> ${escapeHtml(item.category)}<br>
                        <strong>설명:</strong> ${escapeHtml(item.description)}
                    </div>
                </div>
            `;
        }
    });
    
    container.innerHTML = html;
}

// XSS 방지
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// 비용 필터링 (수가코드)
function applyProcedureFilter() {
    const costMin = parseInt(document.getElementById('costMin').value) || 0;
    const costMax = parseInt(document.getElementById('costMax').value) || Infinity;
    const resultsDiv = document.getElementById('procedureResults');
    
    const results = procedureData.filter(item => {
        const cost = item.cost || 0;
        return cost >= costMin && cost <= costMax;
    });
    
    if (results.length === 0) {
        resultsDiv.innerHTML = '<div class="no-results"><div class="no-results-icon">💰</div><p>' + costMin.toLocaleString() + '원 ~ ' + (costMax === Infinity ? '무제한' : costMax.toLocaleString() + '원') + ' 범위의 항목이 없습니다</p></div>';
    } else {
        displayResults(results, resultsDiv, 'procedure');
    }
}

// 필터 초기화 (수가코드)
function resetProcedureFilter() {
    document.getElementById('costMin').value = '';
    document.getElementById('costMax').value = '';
    document.getElementById('procedureSearch').value = '';
    const resultsDiv = document.getElementById('procedureResults');
    resultsDiv.innerHTML = '<div class="no-results"><div class="no-results-icon">📋</div><p>수가코드를 검색해보세요 (' + procedureData.length + '개 데이터)</p></div>';
}

// 초기 메시지
window.addEventListener('DOMContentLoaded', function() {
    // 데이터 로드
    loadData().then(() => {
        const procedureDiv = document.getElementById('procedureResults');
        procedureDiv.innerHTML = '<div class="no-results"><div class="no-results-icon">📋</div><p>수가코드를 검색해보세요 (' + procedureData.length + '개 데이터)</p></div>';
        
        const diseaseDiv = document.getElementById('diseaseResults');
        diseaseDiv.innerHTML = '<div class="no-results"><div class="no-results-icon">📋</div><p>질병코드를 검색해보세요 (' + diseaseData.length + '개 데이터)</p></div>';
    });
});
