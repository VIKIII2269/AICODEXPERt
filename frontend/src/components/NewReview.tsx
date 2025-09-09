import React, { useState } from 'react';
import { useMutation, gql } from '@apollo/client';
import { useNavigate } from 'react-router-dom';

const CREATE_REVIEW = gql`
  mutation CreateReview($diff: String!, $repoId: String!) {
    createReviewJob(diff: $diff, repoId: $repoId) {
      id
    }
  }
`;

function NewReview() {
  const [diff, setDiff] = useState('');
  const [repoId, setRepoId] = useState('');
  const [createReview, { loading }] = useMutation(CREATE_REVIEW);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const { data } = await createReview({ variables: { diff, repoId } });
      navigate(`/job/${data.createReviewJob.id}`);
    } catch (error) {
      console.error('Error creating review:', error);
    }
  };

  return (
    <div>
      <h2>New Code Review</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '10px' }}>
          <input
            type="text"
            placeholder="Repository ID"
            value={repoId}
            onChange={(e) => setRepoId(e.target.value)}
            style={{ width: '300px', padding: '8px' }}
            required
          />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <textarea
            placeholder="Paste your diff here..."
            value={diff}
            onChange={(e) => setDiff(e.target.value)}
            style={{ width: '100%', height: '300px', fontFamily: 'monospace' }}
            required
          />
        </div>
        <button type="submit" disabled={loading}>
          {loading ? 'Creating...' : 'Create Review'}
        </button>
      </form>
    </div>
  );
}

export default NewReview;
