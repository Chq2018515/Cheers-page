<template>
    <div>
      <van-nav-bar title="*item list*" />
  
      <van-field v-model="form.type" label="类型" placeholder="请输入类型"/>
      <van-field v-model="form.startDate" label="开始时间" placeholder="请选择开始时间"
      readonly @click="show=true"/>
      <van-calendar
        v-model:show="show"
        @confirm="onConfirm"
      />
      <van-field v-model="form.endDate" label="结束时间" placeholder="请输入结束时间"
      readonly @click="show=true"/>
      <van-calendar
        v-model:show="show"
        @confirm="onConfirm"
      />
      <van-button type="primary" block @click="search">
        查询
      </van-button>
      <van-list>
        <van-cell
          v-for="item in list"
          :key="item.id"
          :title="item.name"
          :label="item.type"
        />
      </van-list>
    </div>
  </template>
  
  <script setup>
  import { ref } from 'vue'
  import request from '../api/request'
  
  const show = ref(false)
  const form = ref({
    type: '',
    startDate: '',
    endDate: ''
  })
  const list = ref([])
  const onConfirm = (value) => {
    date.value = formatDate(value)
    show.value = false
  }
  const formatDate = (date) => {
    return `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`
  }
  const search = async () => {
    try {
      const res = await request.post('/list', form.value)
      list.value = res
    } catch (e) {
      console.error('请求失败', e)
    }
  }
  
  </script>