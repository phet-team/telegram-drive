const baseURL = import.meta.env.VITE_API_URL || '/api';

const baseMime = (file) => (file?.mime_type || '').split(';')[0].trim().toLowerCase();

export const isImageFile = (file) => {
  const mt = baseMime(file);
  return mt.startsWith('image/') && mt !== 'image/svg+xml';
};

export const thumbUrl = (file) =>
  file?.thumb_token
    ? `${baseURL}/drive/files/${file.id}/thumb/?token=${encodeURIComponent(file.thumb_token)}`
    : '';
