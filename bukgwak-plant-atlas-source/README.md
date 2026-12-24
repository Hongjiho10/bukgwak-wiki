# 북곽 식물전자도감

경기북과학고등학교 22기 프로젝트 봉사활동용 정적 웹 도감입니다. Next.js App Router, TypeScript, Tailwind CSS로 만들었고 `npm run build`가 완전 정적 파일을 `out/`에 생성합니다. 식물 자료는 데이터베이스 없이 JSON 파일로 관리합니다.

## 로컬 실행

Node.js 22 이상을 설치하고 다음을 실행합니다.

```bash
npm ci
npm run dev
```

브라우저에서 `http://localhost:3000`을 엽니다. 배포용 정적 파일은 `npm run build`로 확인합니다. 두 명령 모두 등록된 JPG·PNG·WebP·AVIF 사진을 최대 1200px WebP로 자동 변환해 사용합니다. 원본 사진은 보존하며, 변환 파일은 Git에서 제외됩니다. `npm run typecheck`로 TypeScript 검사도 할 수 있습니다.

## 새 식물 추가하기

사이트의 `/editor`에서 식물 이름, 분류, 설명, 사진을 입력하고 **게시용 ZIP 내려받기**를 누르면 아래 파일 구조가 자동으로 만들어집니다. ZIP의 압축을 풀어 프로젝트에 복사한 뒤 게시 권한이 있는 편집자가 GitHub에 올리면 됩니다. 이 폼에는 로그인 기능이 없으며, 폼을 이용하는 것과 실제 사이트에 게시하는 권한은 다릅니다.

1. `content/plants/`에 `slug.json` 파일을 만듭니다. `slug`는 영문 소문자, 숫자, 하이픈만 쓰며 파일명과 정확히 같아야 합니다. 예: `new-plant.json`의 `slug`는 `new-plant`.
2. 사진이 있다면 `public/images/plants/<slug>/` 폴더에 넣습니다. 파일명은 영문·숫자·하이픈·밑줄을 사용하고 확장자는 JPG, PNG, WebP, AVIF, SVG 중 하나로 둡니다. 대표 사진은 보통 `cover.jpg`로 저장합니다. 사진이 없으면 `thumbnail`을 생략하면 됩니다.
3. JSON에 식물 내용을 입력합니다. 아래 예시와 기존 파일을 참고하세요. `sections`의 일곱 항목은 모두 선택 사항입니다. `body`가 빈 섹션은 화면에 나타나지 않습니다.
4. `npm run build`로 내용과 사진 경로를 검증합니다. 잘못된 JSON, 잘못된 사진 경로, 파일명과 다른 `slug`가 있으면 빌드가 실패합니다.
5. 배포 주소를 설정하고 `npm run qr`로 해당 식물의 새 QR을 만듭니다. 코드를 수정할 필요가 없습니다.

### 지정 편집자의 게시 권한 설정

현재 공개 저장소는 [Hongjiho10/bukgwak-wiki](https://github.com/Hongjiho10/bukgwak-wiki)입니다. 지정 편집자 계정이 정해지면 소유자가 저장소 **Settings → Collaborators → Add people**에서 [초대](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/repository-access-and-collaboration/inviting-collaborators-to-a-personal-repository)합니다. 다른 사람에게는 쓰기 권한을 주지 마세요. 편집자는 `/editor`에서 받은 ZIP을 압축 해제해 폴더 구조대로 프로젝트에 복사하고, `npm run build` 확인 후 GitHub에 변경 사항을 올립니다. `main`에 반영되면 배포 워크플로가 QR과 사이트를 다시 만듭니다. 필요하면 `main` 브랜치에 [PR 승인 규칙](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches)을 추가해 검토 후 게시하도록 설정할 수 있습니다.

```json
{
  "slug": "new-plant",
  "name": "식물 이름",
  "scientificName": "Genus species Author",
  "classification": {
    "order": "○○목",
    "family": "○○과",
    "genus": "○○속",
    "species": "○○종"
  },
  "habitat": "서식지와 분포 설명",
  "campusLocation": "교내 위치",
  "thumbnail": "cover.jpg",
  "images": [{ "file": "leaf.jpg", "caption": "잎의 모습. 사진: 촬영자" }],
  "highlights": ["첫 번째 특징", "두 번째 특징"],
  "sections": {
    "morphology": {
      "body": "**마크다운**으로 자세한 내용을 씁니다.",
      "sources": ["https://example.org/source"]
    }
  }
}
```

필수 항목은 `slug`, `name`, `scientificName`, `classification`의 목·과·속·종, `habitat`, `campusLocation`, 1~3개의 `highlights`입니다. `romanized`, `englishName`, `otherNames`(`[{"lang":"일본어","value":"..."}]`), `thumbnail`, `thumbnailCaption`, `images`, `sections`는 선택 항목입니다. `thumbnailCaption`은 대표 사진 아래에 표시할 출처·설명입니다. 사진을 JSON에 적었다면 해당 파일이 실제로 있어야 합니다. 갤러리 사진에는 `caption`을 꼭 적으세요. 섹션의 표시 이름을 바꾸고 싶으면 `title`을 추가할 수 있습니다.

섹션 키는 `history`, `theory`, `components`, `morphology`, `landrace`, `scientificUse`, `folklore`입니다. 화면은 `lib/schema.ts`에 정의된 순서로 표시합니다. 새 섹션 종류를 추가할 때만 코드를 수정해야 합니다.

## 배포 주소와 QR 재생성

프로젝트 루트에 `.env.local`을 만들고 **실제** 배포 주소를 적습니다. 저장소 이름이 `plants`라면 보통 `https://사용자명.github.io/plants`입니다. 개인 사이트 저장소나 사용자 지정 도메인은 경로가 다를 수 있습니다.

```text
SITE_URL=https://사용자명.github.io/저장소명
```

```bash
npm run qr
```

`public/qr/<slug>.svg`(벡터)와 `public/qr/<slug>.png`(2400px 인쇄용)가 생깁니다. QR에는 `SITE_URL/plants/<slug>` 주소가 담깁니다. **팻말을 인쇄하기 전에 주소로 실제 페이지가 열리는지 확인하세요.** 주소나 저장소 이름이 바뀌면 QR을 다시 생성·인쇄해야 합니다.

## GitHub Pages 배포

현재 배포 주소는 <https://hongjiho10.github.io/bukgwak-wiki/>입니다. 공개 저장소에서는 프로젝트가 `bukgwak-plant-atlas-source/` 아래에 있고, `.github/workflows/main.yml`이 이 폴더를 빌드합니다. 아래 단계는 새 저장소로 옮길 때 참고할 수 있습니다.

1. GitHub에서 **공개 저장소**를 새로 만듭니다. 저장소 이름은 예를 들어 `bukgwak-plants`로 하고, GitHub의 초기 README·`.gitignore` 생성 옵션은 선택하지 않습니다. 이 프로젝트 폴더에서 아래 명령으로 코드를 `main` 브랜치에 올립니다. `<사용자명>`과 `<저장소명>`은 실제 값으로 바꿉니다.

   ```bash
   git init -b main
   git add .
   git commit -m "Initial plant atlas"
   git remote add origin https://github.com/<사용자명>/<저장소명>.git
   git push -u origin main
   ```

2. 저장소 **Settings → Pages → Build and deployment → Source**를 **GitHub Actions**로 설정합니다.
3. `main`에 push하면 `.github/workflows/deploy.yml`이 저장소 주소를 계산하고, QR 생성·정적 빌드 후 `out/`을 배포합니다. 사용자 지정 도메인이라면 저장소 **Settings → Secrets and variables → Actions → Variables**에 `SITE_URL`을 정확한 공개 주소로 넣습니다.
4. **Actions**의 배포 완료와 실제 식물 주소를 확인합니다. QR에 쓴 주소와 일치해야 합니다.

GitHub Pages가 아닌 로컬 빌드에서는 `SITE_URL`이 없으면 메타데이터 기준 주소가 `http://localhost:3000`입니다. 실제 QR 생성에는 HTTPS `SITE_URL`이 반드시 필요합니다.

## 자료와 인수인계 메모

- 뜰보리수를 포함한 10종은 제공된 10쪽짜리 팻말 PDF에서 옮겼고, 각 페이지에 포함된 참고 사진을 추출했습니다. 분류·학명은 해당 식물 JSON의 출처에 적힌 [Kew Science](https://powo.science.kew.org/) 등과 대조했습니다. 은행나무는 기존 예시 종입니다.
- **10종의 교내 위치와 사진 원촬영자·사용 권한은 PDF에 명시되지 않았습니다.** `campusLocation`을 현장 조사 결과로 바꾸고, 사진의 촬영자 및 게시 허락을 확인하세요. 대표 사진 아래에도 참고 사진임을 표시했습니다.
- 벚나무 팻말에는 자작나무 특징 설명이 반복되어 있어 사이트에는 옮기지 않았습니다. 홍단풍·회양목·자작나무는 팻말의 학명 표기와 현재 분류 간 차이를 각 상세 페이지의 학설 카드에 설명했습니다.
- 현재 공개 저장소는 사이트 파일이 `bukgwak-plant-atlas-source/` 아래에 있습니다. GitHub 웹 화면에서 새 식물을 직접 올릴 때는 그 폴더 안의 `content/plants/`와 `public/images/plants/`에 추가하세요.
- 학교 로고 원본과 참여 학생 명단도 제공받으면 `app/layout.tsx`의 임시 표기와 `app/about/page.tsx`를 교체하세요.
- 새 와이어프레임 PDF와 팻말 원본은 `docs/`에 보관하세요. 식물 설명에는 출처를, 외부 사진에는 촬영자·라이선스를 남기세요.
