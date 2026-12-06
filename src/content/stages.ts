// The case study's own concept map: each stage is a node, and each labelled edge says how one stage led to the next.

export type Role = 'led' | 'helped' | 'team'

/** Reflection is mine alone and not a project stage, so it carries no marker. */

export interface Stage {
  id: string
  label: string
  role: Role | null
}

export const STAGES: readonly Stage[] = [
  { id: 'problem', label: 'Problem', role: 'helped' },
  { id: 'research', label: 'Research', role: 'led' },
  { id: 'lofi', label: 'Lo-fi', role: 'team' },
  { id: 'hifi', label: 'Hi-fi', role: 'helped' },
  { id: 'app', label: 'Working app', role: 'led' },
  { id: 'reflection', label: 'Reflection', role: null },
]

/** EDGES[i] joins STAGES[i] to STAGES[i + 1]. */
export const EDGES: readonly string[] = ['explored through', 'informed', 'refined into', 'built as', 'led to']

export const STAGE_IDS = STAGES.map((s) => s.id)

export const ROLE_TEXT: Record<Role, string> = {
  led: 'I led this stage',
  helped: 'I contributed to this stage',
  team: 'a team stage',
}
