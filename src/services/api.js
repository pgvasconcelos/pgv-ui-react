import axios from "axios";

const api = axios.create({
      baseURL: 'https://strapi.pedrogv.work/api'

});
export default api;