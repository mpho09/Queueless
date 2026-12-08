// THROWAWAY: fails on purpose to show that a red `check` blocks the merge (#10). Never merge.
import { test } from 'node:test'
import assert from 'node:assert/strict'

test('CI block demo: this test fails on purpose', () => {
  assert.equal(1 + 1, 3)
})
