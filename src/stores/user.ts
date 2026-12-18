import { defineStore } from 'pinia'
import { ref } from 'vue'
import { login as loginApi, getUserInfo } from '@/api/user'
import { setToken, removeToken, getToken } from '@/utils/auth'

export const useUserStore = defineStore('user', ()=> {
    const token = ref(getToken() || '')
    const name = ref('')
    const roles = ref<string[]>([])

    const login = async (username: string, password: string) => {
        const res = await loginApi({ username, password})
        token.value = res.token
        setToken(res.token)
    }

    const fetchUserInfo = async () => {
        const res = await getUserInfo()
        name.value = res.name
        roles.value = res.roles
    }

    const logout = () => {
        token.value = ''
        name.value = ''
        roles.value = []
        removeToken()
    }

    return { token, name, roles, login, fetchUserInfo, logout }
})