import request from './request'

export interface LoginParams {
  username: string
  password: string
}

export const login = (data: LoginParams) =>
  request.get<any[]>('/users', { params: { username: data.username } }).then((list) => {
    const user = list.find((u) => u.password === data.password)
    if (!user) return Promise.reject(new Error('用户名或密码错误'))
    return { token: user.token }
  })

export const getUserInfo = () =>
  request.get<any[]>('/users').then((list) => {
    const user = list[0]
    return { name: user.name, roles: user.roles }
  })

export const getUserList = (params: { page: number; size: number }) =>
  request.get<any[]>('/userList').then((list) => {
    const start = (params.page - 1) * params.size
    return {
      list: list.slice(start, start + params.size),
      total: list.length,
    }
  })