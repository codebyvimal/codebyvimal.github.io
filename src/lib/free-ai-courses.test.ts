import test from "node:test";
import assert from "node:assert/strict";
import {
  buildBlogPostingJsonLd,
  CANONICAL_URL,
  COURSE_STEPS,
  EXTRA_RESOURCES,
  findUnfilledPlaceholders,
  isValidExternalUrl,
  OG_IMAGE,
  PAGE_COPY,
  PAGE_SEO,
  PUBLISH_DATE,
} from "./free-ai-courses";

test("has four numbered steps and seven total course cards", () => {
  assert.equal(COURSE_STEPS.length, 4);
  assert.deepEqual(
    COURSE_STEPS.map((s) => s.heading),
    ["1. Understand", "2. Use", "3. Code", "4. Build"]
  );
  const totalCards = COURSE_STEPS.reduce((sum, step) => sum + step.courses.length, 0);
  assert.equal(totalCards, 7);
  assert.equal(COURSE_STEPS[0].courses[0].title, "Introduction to AI");
  assert.equal(COURSE_STEPS[3].courses[0].note, undefined);
});

test("every course card has descriptive alt text and local image asset", () => {
  for (const step of COURSE_STEPS) {
    for (const course of step.courses) {
      assert.ok(course.image.startsWith("/assets/aistudio/"), `${course.id} should use attached image`);
      assert.ok(course.imageAlt.trim().length > 20, `${course.id} needs descriptive alt text`);
    }
  }
});

test("all external URLs are valid and no placeholders remain", () => {
  for (const step of COURSE_STEPS) {
    for (const course of step.courses) {
      assert.equal(isValidExternalUrl(course.url), true, `${course.title} needs a valid URL`);
    }
  }
  for (const extra of EXTRA_RESOURCES) {
    assert.equal(isValidExternalUrl(extra.url), true, `${extra.label} needs a valid URL`);
  }
  assert.deepEqual(findUnfilledPlaceholders(), []);
});

test("builds BlogPosting JSON-LD and OG image metadata with required SEO fields", () => {
  assert.equal(OG_IMAGE.width, 1200);
  assert.equal(OG_IMAGE.height, 630);
  assert.equal(isValidExternalUrl(OG_IMAGE.url), true);

  const ld = buildBlogPostingJsonLd();
  assert.equal(ld["@type"], "BlogPosting");
  assert.equal(ld.headline, PAGE_COPY.title);
  assert.equal(ld.description, PAGE_SEO.description);
  assert.equal(ld.image, OG_IMAGE.url);
  assert.equal(ld.url, CANONICAL_URL);
  assert.equal(ld.author.name, "Vimal Prasath");
  assert.equal(ld.datePublished, PUBLISH_DATE);
});
