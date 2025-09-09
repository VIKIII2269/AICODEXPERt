export function buildReviewPrompt(diff: string, repoId: string): string {
  return `
Please review this code diff and provide feedback in JSON format:

Repository: ${repoId}
Diff:
${diff}

Please respond with JSON containing:
{
  "summary": "Brief overview of changes",
  "issues": [
    {
      "line": number,
      "type": "bug|style|performance|security",
      "message": "Issue description",
      "severity": "low|medium|high"
    }
  ],
  "suggestions": ["improvement suggestions"]
}
  `.trim();
}
