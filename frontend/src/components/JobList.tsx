import React from 'react';
import { useQuery, gql } from '@apollo/client';
import { Link } from 'react-router-dom';
import { ReviewJob } from '../types';

const GET_JOBS = gql`
  query GetMyJobs {
    myJobs {
      id
      repoId
      status
      createdAt
    }
  }
`;

function JobList() {
  const { loading, error, data } = useQuery(GET_JOBS, {
    pollInterval: 5000
  });

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <div>
      <h2>My Review Jobs</h2>
      {data?.myJobs?.map((job: ReviewJob) => (
        <div key={job.id} style={{ 
          border: '1px solid #ccc', 
          padding: '10px', 
          margin: '10px 0',
          borderRadius: '4px'
        }}>
          <div>
            <strong>Repository:</strong> {job.repoId}
          </div>
          <div>
            <strong>Status:</strong> {job.status}
          </div>
          <div>
            <strong>Created:</strong> {new Date(job.createdAt).toLocaleString()}
          </div>
          <Link to={`/job/${job.id}`}>View Details</Link>
        </div>
      ))}
    </div>
  );
}

export default JobList;
