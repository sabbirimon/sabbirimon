#!/usr/bin/env node
/**
 * Add the AWS VPC simulator exercises to the DevOps Lab.
 *
 * They sit under the chapter "AWS and the VPC simulator", which teaches
 * the simulator. The exercises are learning labs: the code is checked
 * in the browser and nothing here touches a real AWS account.
 *
 * The run is idempotent. An exercise whose id is already in the file is
 * left alone, and an exercise that is already there with a newer
 * version is replaced by the newer one.
 */

import fs from 'node:fs';
import { awsSimulatorExercises } from './chapters/aws-sim-exercises.mjs';

const file = new URL('../docs/data/lab-track-devops.json', import.meta.url);
const track = JSON.parse(fs.readFileSync(file, 'utf8'));

const existing = new Map(track.exercises.map(exercise => [exercise.id, exercise]));
let added = 0;
let replaced = 0;

for (const exercise of awsSimulatorExercises) {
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
