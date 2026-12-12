# 환생 루프

웹 방치형 RPG. 브라우저에서 `index.html`을 열면 바로 플레이할 수 있습니다(빌드 과정 없음).

## 구성

| 경로 | 내용 |
|---|---|
| `index.html` | 게임 본체(HTML·CSS·JS 한 파일). 영웅 도트·스킬 아이콘 등 작은 이미지는 base64로 들어 있음 |
| `skill-effects.js` | 스킬·평타 이펙트 재생기와 이펙트 시트 정보 |
| `monster-motion.js`, `monster-animations.js` | 몬스터 포즈 시트 재생·배치 |
| `unity-theme.css`, `mobile-layout.css` | 화면 테마·모바일 레이아웃 |
| `img/items.webp` | 아이템 아이콘 시트(64×64 칸, 이름↔좌표는 `index.html`의 `ITEM_IMG`) |
| `img/monster-sheets*`, `img/monster-refined` | 몬스터 지역별 포즈 시트 |
| `img/regions` | 지역 배경 |
| `img/skill-surge` | 스킬 이펙트 시트·아이콘 |
| `img/garden`, `img/ui`, `img/skill-motion` | 텃밭·상태 아이콘 등 |

## 실행

```
python -m http.server 8000   # 또는 아무 정적 서버
```
브라우저에서 http://localhost:8000 접속. 저장은 브라우저 localStorage(`rebirth-loop-save-v2`)에 됩니다.

## 배포

정적 사이트라 Vercel·GitHub Pages 등에 그대로 올리면 됩니다(`vercel.json` 포함).

## 참고

- 이 저장소는 오프라인(단일 브라우저) 버전입니다. 계정·서버 저장·거래소가 있는 온라인 버전은 별도 소스(`rebirth-loop-online`)로 관리합니다.
