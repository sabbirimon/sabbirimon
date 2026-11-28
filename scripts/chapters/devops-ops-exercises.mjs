/**
 * The Operations exercises for the DevOps Lab.
 *
 * The "Operations" chapter had the study material but no exercises, so the
 * chapter never showed up in the track. These four cover the chapter as it
 * is written: the golden signals, the runbook, the two health probes and
 * the backup you have to restore to trust.
 *
 * Learning labs: the code is checked in the browser and nothing here
 * touches a real AWS account or a real cluster.
 */

export const devopsOperationsExercises = [
  {
    id: 'ops-001-measure-the-four-golden-signals',
    language: 'bash',
    chapter: 'Operations',
    xp: 20,
    brief: 'Learning lab only: nothing here runs a real cluster, and no command you write touches a real system. Every other metric is a detail underneath one of four signals: latency, traffic, errors and saturation. A service can be slow, busy, broken, or close to its limit, and each one needs a different answer. Write the Prometheus queries that show all four, so the next person does not have to guess which one is hurting.',
    starter: {
      html: '',
      css: '',
      js: '# One query per golden signal.\n# Latency, traffic, errors, saturation.\n\n'
    },
    mustContain: [
      'histogram_quantile',
      'rate(',
      'sum(',
      'avg('
    ],
    mustMatch: [
      'histogram_quantile[\\s\\S]*rate\\(',
      'sum\\(rate\\(',
      'avg\\(rate\\('
    ],
    says: {
      'histogram_quantile[\\s\\S]*rate\\(': 'the query that shows the latency',
      'sum\\(rate\\(': 'the query that shows the traffic',
      'avg\\(rate\\(': 'the query that shows the error rate'
    },
    title: 'Measure the four golden signals'
  },
  {
    id: 'ops-002-write-the-runbook',
    language: 'bash',
    chapter: 'Operations',
    xp: 25,
    brief: 'Learning lab only: nothing here runs a real cluster, and no command you write touches a real system. A runbook is what somebody reads at three in the morning when they are tired, so it names the alert, the first three checks and the safe fix, in that order. Write the three checks for a service returning 5xx and the rollback that fixes it, so the answer does not depend on who is on call.',
    starter: {
      html: '',
      css: '',
      js: '# The alert, then the first three checks, then the safe fix.\n# Start with the logs, then the deploy history, then roll back.\n\n'
    },
    mustContain: [
      'kubectl',
      'logs',
      'rollout',
      'history',
      'undo'
    ],
    mustMatch: [
      'kubectl[\\s\\S]*logs[\\s\\S]*deployment/',
      'kubectl[\\s\\S]*rollout[\\s\\S]*history[\\s\\S]*deployment/',
      'kubectl[\\s\\S]*rollout[\\s\\S]*undo[\\s\\S]*deployment/'
    ],
    says: {
      'kubectl[\\s\\S]*logs[\\s\\S]*deployment/': 'the first check, which reads the logs',
      'kubectl[\\s\\S]*rollout[\\s\\S]*history[\\s\\S]*deployment/': 'the second check, which looks at the recent deploy',
      'kubectl[\\s\\S]*rollout[\\s\\S]*undo[\\s\\S]*deployment/': 'the safe fix, which rolls the deploy back'
    },
    title: 'Write the runbook'
  },
  {
    id: 'ops-003-set-the-two-health-probes',
    language: 'bash',
    chapter: 'Operations',
    xp: 25,
    brief: 'Learning lab only: nothing here runs a real cluster, and no command you write touches a real system. Two probes, and swapping them causes an outage instead of fixing one. Liveness asks whether to restart the container. Readiness asks whether to send it traffic. A failing readiness leaves the pod up but with no traffic, which is correct. A failing liveness restarts a container that was working fine, which is not. Write the probe configuration for each.',
    starter: {
      html: '',
      css: '',
      js: '# Liveness: restart the container if the process is dead.\n# Readiness: take the pod out of the service if it cannot serve.\n\n'
    },
    mustContain: [
      'livenessProbe',
      'readinessProbe',
      'httpGet',
      'path:',
      'port:'
    ],
    mustMatch: [
      'livenessProbe[\\s\\S]*httpGet[\\s\\S]*path:[\\s\\S]*port:',
      'readinessProbe[\\s\\S]*httpGet[\\s\\S]*path:[\\s\\S]*port:'
    ],
    says: {
      'livenessProbe[\\s\\S]*httpGet[\\s\\S]*path:[\\s\\S]*port:': 'the liveness probe, which asks whether to restart the container',
      'readinessProbe[\\s\\S]*httpGet[\\s\\S]*path:[\\s\\S]*port:': 'the readiness probe, which asks whether to send it traffic'
    },
    title: 'Set the two health probes'
  },
  {
    id: 'ops-004-back-it-up-and-prove-the-restore',
    language: 'bash',
    chapter: 'Operations',
    xp: 25,
    brief: 'Learning lab only: nothing here runs a real cluster, and no command you write touches a real system. A backup that has never been restored is a hope, not a backup. The dump is only half of it: you have to restore it somewhere and check the rows are there. RPO is how much data you can afford to lose and RTO is how long you can afford to be down, and both belong in the schedule you write. Write the dump, the restore into a scratch database, and the command that counts the rows back.',
    starter: {
      html: '',
      css: '',
      js: '# Dump it, restore it somewhere else, then count the rows.\n# An unrestored backup is not a backup.\n\n'
    },
    mustContain: [
      'pg_dump',
      'pg_restore',
      'psql',
      '-c',
      'count'
    ],
    mustMatch: [
      'pg_dump[\\s\\S]*notes',
      'pg_restore[\\s\\S]*notes',
      'psql[\\s\\S]*count'
    ],
    says: {
      'pg_dump[\\s\\S]*notes': 'the command that writes the backup',
      'pg_restore[\\s\\S]*notes': 'the command that restores it into a scratch database',
      'psql[\\s\\S]*count': 'the command that proves the restore worked'
    },
    title: 'Back it up and prove the restore'
  }
];

export default devopsOperationsExercises;
