import test from "node:test";
import assert from "node:assert/strict";
import { guides, search } from "./docs/match.mjs";

const slugs = query => search(query).map(({guide}) => guide.slug);

test("every listed name resolves to exactly one guide, preserving the matched alias", () => {
  for (const guide of guides) {
    for (const matched of guide.aliases) {
      assert.deepEqual(search(matched), [{ guide, matched }], matched);
    }
  }
});

test("English, acronyms and Korean converge, including pasted typography", () => {
  for (const query of ["double eyelid", " Double–EYELID  Surgery ", "des", "ＤＥＳ", "쌍꺼풀수술", "쌍꺼풀 수술".normalize("NFD")]) {
    assert.deepEqual(slugs(query), ["des"], query);
  }
  for (const query of ["nose job", "NOSE-JOB", "rhinoplasty", "코 성형"]) {
    assert.deepEqual(slugs(query), ["rhinoplasty"], query);
  }
});

test("revision modifier works on either side, and by itself stays ambiguous", () => {
  for (const query of ["revision DES", "des revision", "double eyelid surgery revision", "쌍꺼풀 재수술"]) {
    assert.deepEqual(slugs(query), ["des-revision"], query);
  }
  for (const query of ["revision nose job", "rhinoplasty revision", "코재수술"]) {
    assert.deepEqual(slugs(query), ["rhinoplasty-revision"], query);
  }
  for (const query of ["revision", "재수", "재수술"]) {
    assert.deepEqual(slugs(query), ["des-revision", "rhinoplasty-revision"], query);
  }
});

test("prefixes suggest guides without duplicating them, exact names win", () => {
  assert.deepEqual(slugs("double ey"), ["des", "des-revision"]);
  assert.deepEqual(slugs("double eyelid"), ["des"]);
  assert.deepEqual(slugs("double eyelid r"), ["des-revision"]);
  assert.deepEqual(slugs("revision rh"), ["rhinoplasty-revision"]);
  assert.equal(search(" NOSE-job ")[0].matched, "Nose job");
});

test("empty query browses all four, unknown or embedded words do not match", () => {
  assert.equal(search("  ").length, 4);
  assert.ok(search("").every(result => result.matched === ""));
  for (const query of ["polynucleotides", "PDRN / Polynucleotides", "dental", "Botox", "DES xyz", "----"]) {
    assert.deepEqual(slugs(query), [], query);
  }
});
