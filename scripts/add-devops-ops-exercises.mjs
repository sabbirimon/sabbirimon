#!/usr/bin/env node
/**
 * Add the Operations exercises to the DevOps Lab.
 *
 * The chapter "Operations" had the study material but no exercises, so it
 * never appeared in the track. These are learning labs: the code is checked
 * in the browser and nothing here touches a real cluster.
 *
 * The run is idempotent. An exercise whose id is already in the file is
 * left alone, and an exercise that is already there with a newer
 * version is replaced by the newer one.
 */

import fs from 'node:fs';
import { devopsOperationsExercises } from './chapters/devops-ops-exercises.mjs';

const file = new URL('../docs/data/lab-track-devops.json', import.meta.url);
const track = JSON.parse(fs.readFileSync(file, 'utf8'));

const existing = new Map(track.exercises.map(exercise => [exercise.id, exercise]));
let added = 0;
let replaced = 0;

for (const exercise of devopsOperationsExercises) {
  const current = existing.get(exercise.id);
  if (!current) {
    track.exercises.push(exercise);
    added += 1;
    console.log('added ' + exercise.id);
  } else if (JSON.stringify(current) !== JSON.stringify(exercise)) {
    track.exercises[track.exercises.indexOf(current)] = exercise;
    replaced += 1;
    console.log('replaced ' + exercise.id);
  }
}

fs.writeFileSync(file, JSON.stringify(track, null, 2) + '\n');
console.log('\n' + added + ' added, ' + replaced + ' replaced, ' + track.exercises.length + ' in total');
