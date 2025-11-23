// Placeholder for hooks
export const useNotifications = () => {
  return {
    notifications: [],
    unreadCount: 0,
    markAsRead: async () => {},
    markAllAsRead: async () => {},
  };
};

export const useAnalytics = () => {
  return {
    data: null,
    loading: false,
    error: null,
  };
};

export const useImageUpload = () => {
  return {
    uploadImage: async (file: File, options: { bucket: string; folder?: string; maxSizeMB?: number }) => {
      // Simulated upload - in real app, would upload to Supabase storage
      return 'https://via.placeholder.com/300';
    },
    deleteImage: async (url: string, bucket: string) => {
      // Simulated delete
      return true;
    },
    uploading: false,
    progress: 0,
    error: null,
  };
};
