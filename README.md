# SINGULARITY : FRONTIER

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/J4Nul46/RPG_SINGU)

1. **Deploy to Cloudflare** → Cloudflare 로그인 → GitHub 연결 → 새 배포용 저장소 이름 선택.
2. **D1**과 **Durable Objects** 기본 설정을 확인한다. 새 DB는 빈 월드다. 기존 계정이 필요하면 기존 D1과 원래 PEPPER를 사용한다.
3. **Secrets**에 PEPPER(비밀번호 관리자로 만든 무작위 32자 이상)와 ADMIN_PASSWORD(초기 관리자 비밀번호 12~128자)를 서로 다르게 입력한다. GitHub에는 입력하지 않는다.
4. **Deploy** → **Visit** → 회원가입. 관리자는 예약된 아이디로 로그인하고 **관리**를 클릭한다.

첫 관리자 로그인 시에만 초기 비밀번호로 계정을 만든다. 이후 기존 암호를 유지한다. 기존 인증기 사용자는 같은 ADMIN_TOTP를 Cloudflare의 **Settings → Variables and Secrets**에 Secret으로 유지한다. PEPPER를 변경하면 기존 비밀번호를 검증할 수 없다.

게임과 서버는 Workers Static Assets, D1, SQLite Durable Objects로 실행된다. 배포 시 DB 바인딩에 적용되지 않은 SQL만 실행한다. 업데이트는 Cloudflare가 연결한 배포용 저장소에 반영한다. 버튼을 다시 눌러 새 프로젝트를 만들면 이전 데이터가 이전되지 않는다. 무료 플랜 한도에 도달하면 유료 전환 전에 사용량을 확인한다.

[Cloudflare 버튼 배포 안내](https://developers.cloudflare.com/workers/platform/deploy-buttons/)
