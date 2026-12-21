# Nexora Consulting Website

Nexora Consulting 웹사이트 프로젝트입니다. GitHub Pages로 정적 페이지를 배포합니다.

## 주요 화면
- [메인 홈페이지](https://10213gigong.github.io/grok-demo/)
- [서비스 안내](https://10213gigong.github.io/grok-demo/services.html)
- [프로젝트 사례](https://10213gigong.github.io/grok-demo/cases.html)
- [경영 진단](https://10213gigong.github.io/grok-demo/diagnosis.html)
- [산업 지도](https://10213gigong.github.io/grok-demo/industry-map.html)
- [Nexora Lab](https://10213gigong.github.io/grok-demo/innovation-hub.html)

## 도구 및 기능
- 경영 진단, ROI 계산기, 서비스 추천
- 업무 프로세스 설계, 보고서 작성, 프로젝트 진행 현황판
- 3D 공장 탐색, 산업 지도, 운영 인사이트 대시보드
- 날씨·시간대 테마, 화면 설정, 통합 검색, 선택형 펫 캐릭터

## 기술 구성
- HTML, CSS, JavaScript 기반 정적 웹사이트
- GitHub Pages 배포
- Open-Meteo 날씨 API 사용 (API 키 불필요)
- 사용자 작성 데이터는 각 도구의 브라우저 localStorage에 저장되며 서버로 동기화되지 않습니다.

## 데이터와 공개 전 확인 사항
- 프로젝트 사례 및 KPI는 별도 표시가 없는 한 설명용 예시·가정 데이터이며 실제 고객사 실적이나 검증된 성과가 아닙니다.
- 공식 운영 주체, 사업자 정보, 사업장 주소, 전화번호, 이메일 및 개인정보 보호책임자 정보를 확인한 뒤 실제 연락처를 등록해야 합니다.
- 경영진·임직원·조직도·채용 공고·행사 일정은 실제 인물 및 운영 현황과 대조한 뒤 공개해야 합니다.
- 공식 연락처와 사업장 정보는 사용 권한이 확인되기 전까지 공개하지 않습니다.
- 외부 공개 전 개인정보 처리방침, 이용약관, 법적 고지 및 문의 절차를 실제 운영 방식에 맞게 검토해야 합니다.
- 브라우저 실기기·보조기기 검증은 코드 정적 검사와 별도로 수행해야 합니다.

## 배포 및 검사
GitHub Actions의 Pages workflow가 보안 감사, JavaScript 구문 검사 후 GitHub Pages에 배포합니다.
