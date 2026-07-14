import axios from "axios";

const BACKEND_URL = "";
export const API = `${BACKEND_URL}/api`;

export const api = axios.create({
    baseURL: API
});

// Mock API interceptor to append .html for static hosting support (like Vercel)
api.interceptors.request.use(config => {
  if (config.url) {
    const [path, query] = config.url.split('?');
    if (!path.endsWith('.html')) {
      config.url = path + '.html' + (query ? '?' + query : '');
    }
  }
  return config;
});

// Mock API interceptor to filter data on the client side since the server is static HTML JSON.
api.interceptors.response.use(response => {
  if (Array.isArray(response.data) && response.config.params) {
    let filtered = response.data;
    const { params } = response.config;
    
    if (params.search) {
      const q = params.search.toLowerCase();
      filtered = filtered.filter(item => 
        JSON.stringify(item).toLowerCase().includes(q)
      );
    }
    
    for (const [key, value] of Object.entries(params)) {
      if (key !== 'search' && value !== undefined && value !== 'all' && value !== '') {
        filtered = filtered.filter(item => item[key] === value);
      }
    }
    response.data = filtered;
  }
  return response;
});

export const LOGO_URL = "https://customer-assets.emergentagent.com/job_project-oversight-13/artifacts/n77oi54j_IMG-20260704-WA0099.jpg";

export async function downloadFile(url, filename) {
    const res = await fetch(url);
    const blob = await res.blob();
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
}