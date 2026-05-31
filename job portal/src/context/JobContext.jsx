import { createContext, useState, useContext } from 'react';
import { dummyJobs } from '../data/dummyJobs';

const JobContext = createContext();

export const useJobs = () => useContext(JobContext);

export const JobProvider = ({ children }) => {
  const [jobs, setJobs] = useState(dummyJobs);
  const [savedJobs, setSavedJobs] = useState([]);
  const [appliedJobs, setAppliedJobs] = useState([]);

  // Actions for Recruiters
  const addJob = (job) => {
    setJobs([{ ...job, id: Date.now() }, ...jobs]);
  };

  const deleteJob = (id) => {
    setJobs(jobs.filter(j => j.id !== id));
  };

  // Actions for Candidates
  const saveJob = (id) => {
    if (!savedJobs.includes(id)) {
      setSavedJobs([...savedJobs, id]);
    }
  };

  const unsaveJob = (id) => {
    setSavedJobs(savedJobs.filter(jobId => jobId !== id));
  };

  const applyJob = (id) => {
    if (!appliedJobs.includes(id)) {
      setAppliedJobs([...appliedJobs, id]);
    }
  };

  return (
    <JobContext.Provider value={{
      jobs,
      savedJobs,
      appliedJobs,
      addJob,
      deleteJob,
      saveJob,
      unsaveJob,
      applyJob
    }}>
      {children}
    </JobContext.Provider>
  );
};
