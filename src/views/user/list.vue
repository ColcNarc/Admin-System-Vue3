<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getUserList } from '@/api/user'

const loading = ref(false)
const list = ref<any[]>([])
const total = ref(0)
const page = ref(1)
const size = ref(10)

const fetchData = async () => {
    loading.value = true
    try {
        const res = await getUserList({ page: page.value, size: size.value })
        list.value = res.list
        total.value = res.total
    }
    finally {
        loading.value = false
    }
}

onMounted(fetchData)
</script>

<template>
  <el-table :data="list" v-loading="loading" border>
    <el-table-column prop="id" label="ID" width="80" />
    <el-table-column prop="name" label="姓名" />
    <el-table-column prop="email" label="邮箱" />
  </el-table>
  <el-pagination
    v-model:current-page="page"
    :page-size="size"
    :total="total"
    @current-change="fetchData"
    layout="total, prev, pager, next"
  />
</template>