# GitHub 인증 설정 가이드

## 방법 1: Personal Access Token (PAT) 사용 (권장)

### 1단계: GitHub에서 토큰 생성

1. GitHub 웹사이트에 로그인
2. 우측 상단 프로필 아이콘 클릭 → **Settings**
3. 왼쪽 사이드바에서 **Developer settings** 클릭
4. **Personal access tokens** → **Tokens (classic)** 클릭
5. **Generate new token** → **Generate new token (classic)** 클릭
6. 토큰 설정:
   - **Note**: `todo-backend` 또는 원하는 이름 입력
   - **Expiration**: 원하는 기간 선택 (예: 90 days, 1 year)
   - **Select scopes**: `repo` 체크박스 선택 (모든 repo 권한)
     - 또는 필요한 권한만 선택:
       - `repo` - 전체 저장소 접근
       - `workflow` - GitHub Actions 워크플로우 (필요한 경우)
7. 페이지 하단 **Generate token** 버튼 클릭
8. **생성된 토큰을 복사** (한 번만 표시되므로 반드시 복사!)

### 2단계: Windows Credential Manager에 저장

#### 방법 A: Git Credential Manager 사용 (자동)

1. 푸시 시도:
   ```bash
   git push -u origin main
   ```

2. 인증 창이 나타나면:
   - **Username**: GitHub 사용자명 입력
   - **Password**: 생성한 Personal Access Token 입력 (비밀번호가 아님!)

3. Windows Credential Manager에 자동 저장됨

#### 방법 B: 수동으로 Credential Manager에 저장

1. Windows 검색에서 **Credential Manager** 실행
2. **Windows Credentials** 탭 선택
3. **Generic Credentials** 섹션에서 `git:https://github.com` 찾기
4. 없으면 **Add a generic credential** 클릭:
   - **Internet or network address**: `git:https://github.com`
   - **User name**: GitHub 사용자명
   - **Password**: Personal Access Token
5. **OK** 클릭

### 3단계: 푸시 테스트

```bash
git push -u origin main
```

---

## 방법 2: SSH 키 사용

### 1단계: SSH 키 생성

1. PowerShell 또는 Git Bash 열기
2. 다음 명령어 실행 (이메일은 GitHub 이메일로 변경):
   ```bash
   ssh-keygen -t ed25519 -C "your_email@example.com"
   ```
3. 파일 저장 위치 확인 (기본: `C:\Users\korea\.ssh\id_ed25519`)
4. Passphrase 입력 (선택사항, 엔터로 건너뛰기 가능)

### 2단계: SSH 키를 GitHub에 등록

1. 공개 키 복사:
   ```bash
   cat ~/.ssh/id_ed25519.pub
   ```
   또는 Windows에서:
   ```powershell
   Get-Content ~/.ssh/id_ed25519.pub
   ```

2. GitHub 웹사이트:
   - **Settings** → **SSH and GPG keys**
   - **New SSH key** 클릭
   - **Title**: `Windows PC` 또는 원하는 이름
   - **Key**: 복사한 공개 키 붙여넣기
   - **Add SSH key** 클릭

### 3단계: 원격 저장소 URL을 SSH로 변경

```bash
git remote set-url origin git@github.com:yvh51011/vibe-coding-hub.git
```

### 4단계: SSH 연결 테스트

```bash
ssh -T git@github.com
```

"Hi yvh51011! You've successfully authenticated..." 메시지가 나오면 성공!

### 5단계: 푸시 테스트

```bash
git push -u origin main
```

---

## 방법 3: GitHub CLI 사용 (가장 간단)

### 1단계: GitHub CLI 설치

```powershell
winget install GitHub.cli
```

또는 공식 사이트에서 다운로드: https://cli.github.com/

### 2단계: GitHub 인증

```bash
gh auth login
```

- **GitHub.com** 선택
- **HTTPS** 또는 **SSH** 선택
- **Login with a web browser** 선택
- 브라우저에서 인증 완료

### 3단계: 푸시

```bash
git push -u origin main
```

---

## 문제 해결

### 인증 오류가 계속 발생하는 경우

1. **Credential Manager 초기화**:
   ```bash
   git credential-manager-core erase
   ```
   푸시 시도 시 다시 인증 정보 입력

2. **원격 저장소 URL 확인**:
   ```bash
   git remote -v
   ```

3. **토큰 권한 확인**:
   - GitHub Settings → Developer settings → Personal access tokens
   - 토큰의 `repo` 권한이 있는지 확인

4. **SSH 에이전트 시작** (SSH 사용 시):
   ```bash
   eval "$(ssh-agent -s)"
   ssh-add ~/.ssh/id_ed25519
   ```

---

## 추천 방법

- **초보자**: Personal Access Token (방법 1)
- **개발자**: SSH 키 (방법 2) - 한 번 설정하면 계속 사용 가능
- **가장 간단**: GitHub CLI (방법 3)

