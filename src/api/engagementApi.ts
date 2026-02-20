export const likePost = async (_postId: string) => {
  await new Promise(resolve => setTimeout(() => resolve({ success: true }), 500));
  return { success: true };
};

export const addComment = async (_postId: string, _comment: string) => {
  await new Promise(resolve => setTimeout(() => resolve({ success: true }), 1000));
  return { success: true, id: Math.random().toString() };
};

export const reportPost = async (_postId: string, _reason: string) => {
  await new Promise(resolve => setTimeout(() => resolve({ success: true }), 800));
  return { success: true };
};
