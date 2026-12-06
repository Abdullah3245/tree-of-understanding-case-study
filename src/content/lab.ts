// The Requirement Lab run on the app's built-in 583-file test set (src/content/lab-results.json), in plain words.
// "Partly measured" marks a check that passed but covers only part of its requirement.
import lab from '@/content/lab-results.json'

export type LabStatus = 'pass' | 'partial' | 'manual'

export interface LabRow {
  requirement: string
  check: string
  result: string
  status: LabStatus
}

const reopen = lab.reopen

export const LAB_ROWS: LabRow[] = [
  {
    requirement: 'R3',
    check: 'List the files',
    result: '583 files listed in 3.2 ms, each with its name, type, size and date modified.',
    status: 'pass',
  },
  {
    requirement: 'R4',
    check: 'Link without copying',
    result: 'After one file was linked to 3 concepts: still 583 files, 1 copy of the file, and every checksum unchanged.',
    status: 'pass',
  },
  {
    requirement: 'R5',
    check: 'A large map',
    result:
      'A 50-concept map with 80 labelled links is ready to test. The 50 fps target for panning and zooming wasn’t measured in this run.',
    status: 'partial',
  },
  {
    requirement: 'R6',
    check: 'Focus on a concept',
    result:
      '150 of 150 highlighted sets match the graph search, each worked out in 0.1 ms or less. The time until the map repaints, which the 100 ms target covers, wasn’t measured.',
    status: 'partial',
  },
  {
    requirement: 'R8',
    check: 'First index',
    result: '583 files read and indexed from scratch in 170 ms against a 10 s budget.',
    status: 'pass',
  },
  {
    requirement: 'R8',
    check: 'Reopen the app',
    result: `Usable ${reopen.ms} ms after a reload with ${reopen.files} files, against a 1 s budget.`,
    status: 'pass',
  },
  {
    requirement: 'R9',
    check: 'Search inside files',
    result: '10 of 10 phrase searches put the expected file in the top 3. Slowest 1.2 ms against a 100 ms budget.',
    status: 'pass',
  },
  {
    requirement: 'R9',
    check: 'Search filters',
    result: 'Six filters, such as type:pdf and is:unlinked, return exactly the expected files.',
    status: 'pass',
  },
  {
    requirement: 'R10',
    check: 'Suggest a concept',
    result:
      'Right first suggestion for 10 of 10 unlinked sample files (target: 8 of 10), slowest 1.9 ms, with no network requests. Not yet tried on real downloaded lecture files.',
    status: 'pass',
  },
  {
    requirement: 'R11',
    check: 'Files stay on the device',
    result: 'Only the app itself and Google Fonts were requested. No request contained a file name.',
    status: 'pass',
  },
  {
    requirement: 'R11',
    check: 'Demo mode',
    result: '13 private files hidden from every list, 14 note previews blurred, and the name shown as Demo Student.',
    status: 'pass',
  },
  {
    requirement: 'R11',
    check: 'Passcode storage',
    result: 'Needs a passcode to be set first, so this stays a manual check.',
    status: 'manual',
  },
  {
    requirement: 'R12',
    check: 'Folders match the map',
    result: 'On every map, folder rows equal concepts and file rows equal links.',
    status: 'pass',
  },
]

const count = (status: LabStatus) => LAB_ROWS.filter((r) => r.status === status).length

export const LAB_SUMMARY = {
  files: lab.scale.files,
  passed: count('pass'),
  partial: count('partial'),
  manual: count('manual'),
  total: LAB_ROWS.length,
}

export const STATUS_TEXT: Record<LabStatus, string> = {
  pass: 'Pass',
  partial: 'Partly measured',
  manual: 'Manual',
}
