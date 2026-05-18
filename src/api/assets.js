import client from './client';

export const getAssets = (params = {}) => {
  return client.get('/assets', { params });
};

export const getAssetById = (id) => {
  return client.get(`/assets/${id}`);
};

export const getAssetVersions = (assetId) => {
  return client.get(`/assets/${assetId}/versions`);
};

export const createAsset = (data) => {
  return client.post('/assets', data);
};

export const updateAsset = (id, data) => {
  return client.put(`/assets/${id}`, data);
};

export const deleteAsset = (id) => {
  return client.delete(`/assets/${id}`);
};

export const createAssetVersion = (assetId, data) => {
  return client.post(`/assets/${assetId}/versions`, data);
};

export const getAllAssets = () => {
  return client.get('/assets/admin/list');
};