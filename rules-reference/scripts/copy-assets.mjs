/**
 * Copies icons into public/assets/icons from:
 *  1. the local Foundry VTT install (optional, see foundry-config.yaml)
 *  2. common_resources/assets/icons (wins if both contain the same file)
 *
 * The Foundry path is read from foundry-vtt/reclaim-the-realm/foundry-config.yaml,
 * the same machine-specific, git-ignored file used by the Foundry module.
 */
import fs from 'node:fs';
import path from 'node:path';

const repoRoot = path.resolve(import.meta.dirname, '..', '..');
const configPath = path.join(repoRoot, 'foundry-vtt', 'reclaim-the-realm', 'foundry-config.yaml');
const commonIcons = path.join(repoRoot, 'common_resources', 'assets', 'icons');
const target = path.join(repoRoot, 'rules-reference', 'public', 'assets', 'icons');

function fail(message) {
  console.error(`Error: ${message}`);
  process.exit(1);
}

/** Reads the single `installPath` key, so no YAML dependency is needed. */
function readInstallPath() {
  const line = fs.readFileSync(configPath, 'utf-8').match(/^installPath:[ \t]*(.*)$/m)?.[1].trim();
  const match = line?.match(/^(?:("(?:[^"\\]|\\.)*")|'([^']*)'|([^"'#].*?))(?:\s+#.*)?$/);
  if (!match) fail(`No valid "installPath" found in ${configPath}`);
  const [, doubleQuoted, singleQuoted, plain] = match;
  if (!doubleQuoted) return singleQuoted ?? plain;
  try {
    return JSON.parse(doubleQuoted);
  } catch {
    fail(`Invalid "installPath" in ${configPath}. Escape backslashes (\\\\) or use single quotes.`);
  }
}

function findFoundryIcons(installPath) {
  // Electron installs nest the app in resources/app, Node installs do not
  const candidates = [
    path.join(installPath, 'resources', 'app', 'public', 'icons'),
    path.join(installPath, 'public', 'icons'),
  ];
  return candidates.find(dir => fs.existsSync(dir))
    ?? fail(`No Foundry icons found, check "installPath" in ${configPath}. Looked in:\n  ${candidates.join('\n  ')}`);
}

function copyIcons(source) {
  console.log(`Copying ${source}`);
  fs.cpSync(source, target, { recursive: true });
}

if (fs.existsSync(configPath)) {
  copyIcons(findFoundryIcons(readInstallPath()));
} else {
  console.warn(
    `Warning: skipping Foundry icons, some icons will be missing. To include them, create\n  ${configPath}\n`
    + `with the content:\n  installPath: '/path/to/foundry'`
  );
}
copyIcons(commonIcons);
console.log(`Icons copied to ${target}`);
