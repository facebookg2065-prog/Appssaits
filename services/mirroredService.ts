import { DownloadLink } from '../types';

/**
 * MOCK API SERVICE
 * In a real application, this would talk to your backend which holds the API Key:
 * bb1fb3db1c65b140dfc89f7b1e5d02d9
 *
 * Your backend would then call: https://www.mirrored.to/p/api
 */

export const fetchDownloadLinks = async (fileId: string): Promise<DownloadLink[]> => {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 800));

  // In a real app, you might fetch specific links for a specific file hash/ID.
  // Here we just return mocked data for demo purposes.
  return [
    { id: 'm1', host: 'Mirrored.to', url: `https://mirrored.to/files/${fileId}`, speed: 'Fast', status: 'Active' },
    { id: 'm2', host: 'Zippyshare', url: `https://www45.zippyshare.com/v/${fileId}/file.html`, speed: 'Medium', status: 'Active' },
    { id: 'm3', host: 'MediaFire', url: `https://mediafire.com/file/${fileId}`, speed: 'Fast', status: 'Active' },
    { id: 'm4', host: 'Google Drive', url: `https://drive.google.com/file/d/${fileId}`, speed: 'Max', status: 'Active' },
    { id: 'm5', host: 'SendSpace', url: `https://sendspace.com/file/${fileId}`, speed: 'Slow', status: 'Down' },
  ];
};
