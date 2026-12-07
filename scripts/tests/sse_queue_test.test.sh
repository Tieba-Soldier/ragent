#!/usr/bin/env bash
set -euo pipefail

script_dir=$(cd "$(dirname "$0")/.." && pwd)
tmp_dir=$(mktemp -d)
trap 'rm -rf "$tmp_dir"' EXIT
mkdir -p "$tmp_dir/bin"

cat > "$tmp_dir/bin/curl" <<'EOF'
#!/usr/bin/env bash
if [[ "${FAIL_SECOND:-0}" == 1 ]]; then
  for arg in "$@"; do
    if [[ "$arg" == 'question=probe_2' ]]; then
      exit 22
    fi
  done
fi
printf 'data: test\n'
EOF
chmod +x "$tmp_dir/bin/curl"

env PATH="$tmp_dir/bin:$PATH" TERM=xterm TOKEN='' QUESTION=probe CONCURRENCY=1 \
  LOG_DIR="$tmp_dir/success-logs" bash "$script_dir/sse_queue_test.sh" \
  > "$tmp_dir/success.out" 2>&1
grep -q 'Worker #1 completed successfully' "$tmp_dir/success.out"
grep -q 'All streams completed!' "$tmp_dir/success.out"
grep -q 'data: test' "$tmp_dir/success-logs/ragent_chat_1.log"

if env PATH="$tmp_dir/bin:$PATH" TERM=xterm TOKEN='' QUESTION=probe CONCURRENCY=2 \
  FAIL_SECOND=1 LOG_DIR="$tmp_dir/failure-logs" bash "$script_dir/sse_queue_test.sh" \
  > "$tmp_dir/failure.out" 2>&1; then
  echo 'Expected a failed stream to make the script fail' >&2
  exit 1
fi
grep -q 'Worker #1 completed successfully' "$tmp_dir/failure.out"
grep -q 'Worker #2 failed with exit code 22' "$tmp_dir/failure.out"
grep -q '1 of 2 streams failed' "$tmp_dir/failure.out"
if grep -q 'All streams completed!' "$tmp_dir/failure.out"; then
  echo 'Failure output incorrectly reports all streams completed' >&2
  exit 1
fi

echo 'SSE queue status checks passed (success and partial failure)'
