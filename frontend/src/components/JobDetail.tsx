import React from 'react';
import { useParams } from 'react-router-dom';
import { useQuery, gql } from '@apollo/client';
import Editor from '@monaco-editor/react';

const GET_JOB = gql`
  query GetJob($id: ID!) {
    jobResult(jobId: $id) {
      id
      diff
      repoId
      status
      result
      createdAt
    }
  }
`;

function JobDetail() {
  const { id } = useParams<{ id: string }>();
  const { loading, error, data } = useQuery(GET_JOB, {
    variables: { id },
    pollInterval: 2000
  });

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  const job = data?.jobResult;
  if (!job) return <div>Job not found</div>;

  return (
    <div>
      <h2>Code Review Details</h2>
      <div style={{ marginBottom: '20px' }}>
        <p><strong>Repository:</strong> {job.repoId}</p>
        <p><strong>Status:</strong> {job.status}</p>
        <p><strong>Created:</strong> {new Date(job.createdAt).toLocaleString()}</p>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <h3>Diff</h3>
        <div style={{ border: '1px solid #ccc', borderRadius: '4px' }}>
          <Editor
            height="300px"
            defaultLanguage="diff"
            value={job.diff}
            options={{
              readOnly: true,
              minimap: { enabled: false }
            }}
          />
        </div>
      </div>

      {job.result && (
        <div>
          <h3>AI Review Results</h3>
          <div style={{ backgroundColor: '#f5f5f5', padding: '15px', borderRadius: '4px' }}>
            <h4>Summary</h4>
            <p>{job.result.summary}</p>

            {job.result.issues?.length > 0 && (
              <div>
                <h4>Issues Found</h4>
                {job.result.issues.map((issue: any, index: number) => (
                  <div key={index} style={{ 
                    margin: '10px 0', 
                    padding: '10px', 
                    border: '1px solid #ddd',
                    borderRadius: '4px'
                  }}>
                    <div><strong>Line {issue.line}:</strong> {issue.message}</div>
                    <div><strong>Type:</strong> {issue.type}</div>
                    <div><strong>Severity:</strong> {issue.severity}</div>
                  </div>
                ))}
              </div>
            )}

            {job.result.suggestions?.length > 0 && (
              <div>
                <h4>Suggestions</h4>
                <ul>
                  {job.result.suggestions.map((suggestion: string, index: number) => (
                    <li key={index}>{suggestion}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default JobDetail;
