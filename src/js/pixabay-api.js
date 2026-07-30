import axios from 'axios';

const API_KEY = '56890764-f575e7c6d929219e34fdd3b09';
const BASE_URL = 'https://pixabay.com/api/';

function getImagesByQuery(query) {
  return axios
    .get(BASE_URL, {
      params: {
        key: API_KEY,
        q: query,
        image_type: 'photo',
        orientation: 'horizontal',
        safesearch: true,
      },
    })
    .then(response => response.data);
}

export { getImagesByQuery };