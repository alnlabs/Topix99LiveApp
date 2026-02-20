export interface AISummaryRequest {
  content: string;
  maxLength?: number;
}

export const summarizeContent = async ({ content, maxLength = 150 }: AISummaryRequest) => {
  // Simulate AI processing delay
  await new Promise(resolve => setTimeout(() => resolve({ success: true }), 1500));

  // Mock summary logic
  if (content.length <= maxLength) return content;

  return content.substring(0, maxLength) + '... [AI Summary]';
};

export const getSmartTrendingScore = async (_postId: string) => {
  // Simulate calculation delay
  await new Promise(resolve => setTimeout(() => resolve({ success: true }), 500));
  return Math.random() * 100;
};
