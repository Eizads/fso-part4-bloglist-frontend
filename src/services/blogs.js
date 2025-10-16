import axios from 'axios'
const baseUrl = '/api/blogs'

const getAll = () => {
    const request = axios.get(baseUrl);
    return request.then(res => res.data).catch(error => {  console.error(error)
        throw error})
}
const getById = (id) => {
    const request = axios.get(`${baseUrl}/${id}`);
    return request.then(res => res.data).catch(error => {
        console.error(error)
        throw error
    })
}

const create = (obj) => {
    return axios.post(baseUrl, obj).then(res => res.data).catch(error => {
        console.error(error)
        throw error
    });

}
const update = (id, obj) => {
    return axios.put(`${baseUrl}/${id}`, obj).then(res => res.data).catch(error =>{
        console.error(error)
        throw error
    })

}
const deleted = (id) => {
    return axios.delete(`${baseUrl}/${id}`).catch(error =>{
        console.error(error)
        throw error
    })
}

export default {
    getAll, getById, create, update, deleted
}