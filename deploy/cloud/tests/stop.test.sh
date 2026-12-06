#!/usr/bin/env bash
set -euo pipefail

test_dir="$(mktemp -d)"
trap 'rm -rf "$test_dir"' EXIT
cp "$(dirname "$0")/../stop.sh" "$test_dir/stop.sh"
mkdir "$test_dir/bin"
cat > "$test_dir/bin/docker" <<'EOF'
#!/usr/bin/env bash
printf '%s\n' "$*" > "$DOCKER_ARGS_FILE"
EOF
chmod +x "$test_dir/bin/docker"

export PATH="$test_dir/bin:$PATH"
export DOCKER_ARGS_FILE="$test_dir/docker-args"

bash "$test_dir/stop.sh"
[[ "$(cat "$DOCKER_ARGS_FILE")" == "compose down" ]]

touch "$test_dir/.env"
bash "$test_dir/stop.sh"
[[ "$(cat "$DOCKER_ARGS_FILE")" == "compose --env-file .env down" ]]
