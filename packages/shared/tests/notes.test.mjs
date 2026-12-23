import assert from "node:assert/strict";
import test from "node:test";
import { createNoteNodeSchema } from "@some-agent/shared";

const id = "1c477df5-8a77-465e-a0b1-38da2642abf0";

test("the built package exports a working node-creation schema", () => {
  const body = { id, content: "Hello" };
  const result = createNoteNodeSchema.safeParse(body);
  assert.equal(result.success, true);
  assert.deepEqual(result.data, body);
});

test("empty node content remains valid", () => {
  assert.equal(createNoteNodeSchema.safeParse({ id, content: "" }).success, true);
});

for (const [description, body] of [
  ["invalid UUID", { id: "not-a-uuid", content: "Hello" }],
  ["missing UUID", { content: "Hello" }],
  ["numeric UUID", { id: 123, content: "Hello" }],
  ["missing content", { id }],
  ["null content", { id, content: null }],
  ["numeric content", { id, content: 123 }],
]) {
  test(`rejects ${description}`, () => {
    assert.equal(createNoteNodeSchema.safeParse(body).success, false);
  });
}

test("unknown fields are stripped; caller identity is not part of this body", () => {
  const result = createNoteNodeSchema.safeParse({
    id,
    content: "Hello",
    userId: 99,
    note_id: "untrusted-note-id",
  });
  assert.equal(result.success, true);
  assert.deepEqual(result.data, { id, content: "Hello" });
});
