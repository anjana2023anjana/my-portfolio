export type Job = {
  id: string;
  title: string;
  company: string;
  location: string;
  type: string;
  description: string;
};

// Dummy data for your job portal
const mockJobs: Job[] = [
  { 
    id: '1', 
    title: 'Frontend Developer', 
    company: 'TechCorp', 
    location: 'Remote', 
    type: 'Full-time', 
    description: 'Looking for a React and Next.js developer.' 
  },
  { 
    id: '2', 
    title: 'Backend Engineer', 
    company: 'DataSystems', 
    location: 'New York', 
    type: 'Contract', 
    description: 'Node.js and PostgreSQL expert needed.' 
  },
  { 
    id: '3', 
    title: 'Full Stack Developer', 
    company: 'StartupInc', 
    location: 'San Francisco', 
    type: 'Full-time', 
    description: 'React and Python stack.' 
  },
];

export async function getJobs(query: string = ''): Promise<Job[]> {
  // Simulate a network delay to act like a real database
  await new Promise((resolve) => setTimeout(resolve, 500));

  if (!query) return mockJobs;

  // Filter jobs based on the search query
  const lowerQuery = query.toLowerCase();
  return mockJobs.filter(
    (job) => 
      job.title.toLowerCase().includes(lowerQuery) || 
      job.company.toLowerCase().includes(lowerQuery)
  );
}
