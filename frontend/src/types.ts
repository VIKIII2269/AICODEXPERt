export interface ReviewJob {
  id: string;
  diff: string;
  repoId: string;
  status: string;
  result?: {
    summary: string;
    issues: Array<{
      line: number;
      type: string;
      message: string;
      severity: string;
    }>;
    suggestions: string[];
  };
  createdAt: string;
}
