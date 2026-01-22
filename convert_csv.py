import csv
import json
import os
import re

def clean_cost(cost_str):
    """비용 문자열을 숫자로 변환"""
    if not cost_str:
        return 0
    # 쉼표와 "원" 제거
    cleaned = re.sub(r'[,원\s]', '', cost_str)
    try:
        return int(cleaned)
    except:
        return 0

def convert_csv_to_json(csv_file_path):
    """CSV 파일을 JSON 형식으로 변환"""
    items = []
    try:
        with open(csv_file_path, 'r', encoding='utf-8-sig') as f:
            reader = csv.DictReader(f)
            for row in reader:
                if not row:
                    continue
                
                # 컬럼명 정규화
                row_keys = {k.strip(): v for k, v in row.items()}
                
                # 필드 추출
                code = row_keys.get('코드', '').strip()
                name = row_keys.get('항목명', '').strip()
                cost_str = row_keys.get('비용 (원)', row_keys.get('비용(원)', '')).strip()
                description = row_keys.get('비고', '').strip()
                category = row_keys.get('분류', '').strip()
                
                if not code or not name:
                    continue
                
                cost = clean_cost(cost_str)
                
                # 분류 자동 결정 (category가 없을 때)
                if not category:
                    if code.startswith('K'):
                        category = '주사료'
                    elif code.startswith('M'):
                        category = '처치료'
                    elif code.startswith('Q'):
                        category = '수술료'
                    elif code.startswith('T'):
                        category = '부목/기부스'
                    elif code.startswith('U'):
                        category = '치과'
                    elif code.startswith('R'):
                        category = '수술료'
                    else:
                        category = '기타'
                
                item = {
                    'code': code,
                    'name': name,
                    'category': category,
                    'description': description,
                    'cost': cost
                }
                items.append(item)
    
    except Exception as e:
        print(f"Error reading {csv_file_path}: {e}")
    
    return items

def main():
    data_dir = 'data'
    all_procedures = []
    
    # 기존 procedures.json 로드
    if os.path.exists('procedures.json'):
        with open('procedures.json', 'r', encoding='utf-8') as f:
            data = json.load(f)
            all_procedures = data.get('procedures', [])
    
    # CSV 파일들 처리
    csv_files = [
        '2번 - 2번.csv',
        '병원 진료 항목별 비용 안내 - 병원 진료 항목별 비용 안내.csv',
        '의원급 처치 및 수술료 상세 정리 - 의원급 처치 및 수술료 상세 정리.csv',
        '병원 처치 및 수술료 상세 정리 - 병원 처치 및 수술료 상세 정리.csv',
        '2025년 건강보험 주요 수가 정리 - 2025년 건강보험 주요 수가 정리.csv',
        '재활 물리치료 항목 및 4번 항목 안내 - 재활 물리치료 항목 및 4번 항목 안내.csv'
    ]
    
    for csv_file in csv_files:
        csv_path = os.path.join(data_dir, csv_file)
        if os.path.exists(csv_path):
            print(f"Processing {csv_file}...")
            items = convert_csv_to_json(csv_path)
            print(f"  - {len(items)} items added")
            all_procedures.extend(items)
        else:
            print(f"File not found: {csv_path}")
    
    # 중복 제거 (코드 기준)
    seen = set()
    unique_procedures = []
    for item in all_procedures:
        if item['code'] not in seen:
            seen.add(item['code'])
            unique_procedures.append(item)
    
    # procedures.json 저장
    output_data = {'procedures': unique_procedures}
    with open('procedures.json', 'w', encoding='utf-8') as f:
        json.dump(output_data, f, ensure_ascii=False, indent=2)
    
    print(f"\nTotal items: {len(unique_procedures)}")
    print("procedures.json updated successfully!")

if __name__ == '__main__':
    main()
