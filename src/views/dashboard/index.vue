<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useUserStore } from '@/stores/user'
import { getUserList } from '@/api/user'

const userStore = useUserStore()
const username = computed(() => userStore.name || '管理员')

const loading = ref(false)
const totalUsers = ref(0)
const tableData = ref<any[]>([])

const stats = computed(() => [
  { label: '用户总数', value: totalUsers.value, color: '#409eff' },
  { label: '今日访问', value: 56, color: '#67c23a' },
  { label: '待处理工单', value: 12, color: '#e6a23c' },
])

const fetchOverview = async () => {
  loading.value = true
  try {
    const res = await getUserList({ page: 1, size: 5 })
    totalUsers.value = res.total
    tableData.value = res.list
  } finally {
    loading.value = false
  }
}

onMounted(fetchOverview)
</script>

<template>
  <div class="dashboard">
    <el-card shadow="never" class="welcome-card">
      <h2 class="welcome-title">欢迎回来，{{ username }}</h2>
      <p class="welcome-desc">
        这是 Vue3 + TypeScript 后台管理系统示例，包含登录鉴权、路由守卫、接口联调与表格分页。
      </p>
    </el-card>

    <el-row :gutter="16" class="stat-row">
      <el-col v-for="item in stats" :key="item.label" :span="8">
        <el-card shadow="hover">
          <div class="stat-label">{{ item.label }}</div>
          <div class="stat-value" :style="{ color: item.color }">{{ item.value }}</div>
        </el-card>
      </el-col>
    </el-row>

    <el-card shadow="never" class="table-card">
      <template #header>
        <div class="card-header">
          <span>最近用户</span>
          <el-button type="primary" link :loading="loading" @click="fetchOverview">
            刷新数据
          </el-button>
        </div>
      </template>

      <el-table :data="tableData" v-loading="loading" border>
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="name" label="姓名" />
        <el-table-column prop="email" label="邮箱" />
      </el-table>
    </el-card>
  </div>
</template>

<style scoped>
.dashboard {
  padding: 4px;
}
.welcome-card {
  margin-bottom: 16px;
}
.welcome-title {
  margin: 0 0 8px;
  font-size: 20px;
}
.welcome-desc {
  margin: 0;
  color: #909399;
  font-size: 14px;
}
.stat-row {
  margin-bottom: 16px;
}
.stat-label {
  color: #909399;
  font-size: 14px;
  margin-bottom: 8px;
}
.stat-value {
  font-size: 28px;
  font-weight: 600;
}
.card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
</style>