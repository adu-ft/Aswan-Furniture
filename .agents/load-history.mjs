import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

function readStdinSafe() {
  try {
    return fs.readFileSync(0, 'utf8');
  } catch {
    return '';
  }
}

function main() {
  const rawInput = readStdinSafe();
  let payload = {};
  if (rawInput.trim()) {
    try {
      payload = JSON.parse(rawInput);
    } catch {
      payload = {};
    }
  }

  const scriptDir = path.dirname(fileURLToPath(import.meta.url));
  const candidates = [
    path.resolve(scriptDir, '..', 'AGENT_HISTORY.md'),
    ...(Array.isArray(payload.workspacePaths)
      ? payload.workspacePaths.map((p) => path.resolve(p, 'AGENT_HISTORY.md'))
      : []),
    ...(payload.cwd ? [path.resolve(payload.cwd, 'AGENT_HISTORY.md')] : []),
  ];

  const historyPath = candidates.find((p) => fs.existsSync(p));
  if (!historyPath) {
    process.stdout.write('{}');
    return;
  }

  const content = fs.readFileSync(historyPath, 'utf8').replace(/\r\n/g, '\n');
  const marker = '## Log Entries';
  const markerIdx = content.indexOf(marker);
  const body = markerIdx >= 0 ? content.slice(markerIdx + marker.length).trim() : content.trim();

  // Include up to the 6 newest log entries (capped at ~5500 chars so startup context stays concise)
  const sections = body.split(/\n(?=### )/).filter(Boolean);
  const picked = [];
  let charCount = 0;
  for (const sec of sections.slice(0, 6)) {
    if (picked.length > 0 && charCount + sec.length > 5500) break;
    picked.push(sec.trim());
    charCount += sec.length;
  }

  if (picked.length === 0) {
    process.stdout.write('{}');
    return;
  }

  const message = [
    '[Auto-loaded Project History — latest entries from AGENT_HISTORY.md]',
    '',
    ...picked,
    '',
    'Reminder: Keep AGENTS.md and AGENT_HISTORY.md updated (prepend a new entry under ## Log Entries) before finishing any code, config, dependency, or Supabase change.',
  ].join('\n');

  process.stdout.write(
    JSON.stringify({
      injectSteps: [
        {
          systemMessage: {
            systemMessage: message,
          },
        },
      ],
    })
  );
}

main();
