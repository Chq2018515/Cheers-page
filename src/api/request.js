import axios from 'axios'

const service = axios.create({
  baseURL: 'http://localhost:8080/item/v1', // 你的后端地址
  timeout: 5000
})

service.interceptors.response.use(
  response => response.data,
  error => {
    console.error(error)
    return Promise.reject(error)
  }
)

export default service