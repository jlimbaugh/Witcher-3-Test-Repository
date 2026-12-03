'use strict';

const { statSync } = require('node:fs');
const { resolve, sep } = require('node:path');
const { assignments, packages } = require('../dist/velen-asset-packages.js');

const dist = resolve(__dirname, '../dist');
const required = [
  'textButton', 'disclosureClosed', 'disclosureOpen',
  'frameCrown', 'frameFoot', 'frameRailLeft', 'frameRailRight',
  'illustratedActionFrame',
  'objectiveOpen', 'objectiveDone', 'warningStamp'
];
const requested = process.argv.slice(2);
const packageIds = new Set(requested.length ? requested : Object.values(assignments));
const failures = [];

for (const id of packageIds) {
  if (!Object.hasOwn(packages, id)) {
    failures.push(`Package ${id} has no manifest entry`);
    continue;
  }
  for (const role of required) {
    const path = packages[id][role];
    if (typeof path !== 'string' || !path.trim()) {
      failures.push(`Package ${id} · ${role}: approved export not assigned`);
      continue;
    }
    const file = resolve(dist, path);
    if (!file.startsWith(dist + sep) || !statSync(file, { throwIfNoEntry: false })?.isFile()) {
      failures.push(`Package ${id} · ${role}: missing production file ${path}`);
    }
  }
}

if (failures.length) {
  console.error(failures.join('\n'));
  process.exitCode = 1;
} else {
  console.log(`Velen packages verified: ${[...packageIds].join(', ')}`);
}
