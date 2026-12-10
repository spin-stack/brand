# syntax=docker/dockerfile:1
# check=skip=InvalidDefaultArgInFrom
# The shooter's Chromium, at the Playwright image versions.yaml pins, with playwright-core installed
# from the lockfile through Socket Firewall. The images are handed in by the Taskfile (versions args).
ARG GOLANG_IMAGE
ARG NODE_IMAGE
ARG PLAYWRIGHT_IMAGE

# go-tools' sfw, at the go-tools go.mod requires. Installed by version, so it builds against
# go-tools' own go.sum and this module's needs none of sfw's dependencies.
FROM ${GOLANG_IMAGE} AS sfw
WORKDIR /src
COPY go.mod go.sum ./
RUN --mount=type=cache,id=brand-target-gomod,target=/go/pkg/mod \
    CGO_ENABLED=0 GOBIN=/ go install "github.com/spin-stack/go-tools/cmd/sfw@$(go list -m -f '{{.Version}}' github.com/spin-stack/go-tools)"

# The install, in a Node with corepack: the Playwright image's Node has none. playwright-core is
# JavaScript alone, so what is installed here runs on the Playwright image's Node.
FROM ${NODE_IMAGE} AS deps
ENV CI=true COREPACK_ENABLE_DOWNLOAD_PROMPT=0
# The slim image has no CA store: sfw fetches the firewall from GitHub over TLS.
RUN apt-get update && apt-get install -y --no-install-recommends ca-certificates \
 && rm -rf /var/lib/apt/lists/*
COPY --from=sfw /sfw /usr/local/bin/sfw
WORKDIR /deps
COPY target/package.json target/pnpm-lock.yaml target/pnpm-workspace.yaml ./
RUN corepack enable pnpm && corepack install
RUN --mount=type=cache,id=brand-target-sfw,target=/root/.cache/spin-stack/sfw \
    --mount=type=secret,id=github_token,env=GITHUB_TOKEN \
    sfw pnpm install --frozen-lockfile

# shoot.mjs requires playwright-core from /deps.
FROM ${PLAYWRIGHT_IMAGE}
COPY --from=deps /deps /deps
