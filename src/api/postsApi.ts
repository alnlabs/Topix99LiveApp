// Mock data until backend is ready
const MOCK_POSTS = [
  {
    id: '1',
    title: 'Pothole on MG Road',
    content: 'A large pothole has developed near the city center. Be careful!',
    category: 'Road Issue',
    latitude: 17.385,
    longitude: 78.4867,
    city: 'Hyderabad',
    area: 'MG Road',
    likes_count: 12,
    comments_count: 3,
    created_at: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'Local Community Event',
    content: 'Join us for a park cleanup this Saturday at 10 AM.',
    category: 'Events',
    latitude: 17.3912,
    longitude: 78.4901,
    city: 'Hyderabad',
    area: 'Banjara Hills',
    likes_count: 45,
    comments_count: 8,
    created_at: new Date().toISOString(),
  },
];

export const getPosts = async (_params?: { lat?: number; lng?: number; radius?: number }) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(() => resolve(MOCK_POSTS), 1000));
  return MOCK_POSTS;
};
