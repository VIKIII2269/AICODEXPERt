import { buildReviewPrompt } from '../src/utils/promptBuilder';

describe('Prompt Builder', () => {
  test('should build valid review prompt', () => {
    const diff = '+console.log("test");';
    const repoId = 'test-repo';

    const prompt = buildReviewPrompt(diff, repoId);

    expect(prompt).toContain('test-repo');
    expect(prompt).toContain(diff);
    expect(prompt).toContain('JSON');
  });
});
