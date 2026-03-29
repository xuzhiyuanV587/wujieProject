<template>
  <div>
   <el-dialog
  title="提示"
    v-model="dialogVisible"
  width="30%"
  :append-to-body="appendToBody"
  :before-close="handleClose">
  <span>这是一段信息</span>
  <span> appendToBody= {{ appendToBody }}</span>
 <template #footer>
    <span class="dialog-footer">
      <el-button @click="dialogVisible = false">取 消</el-button>
      <el-button type="primary" @click="dialogVisible = false">确 定</el-button>
    </span>
  </template>
</el-dialog>
  </div>
</template>
<script setup>
import { ref,computed } from 'vue'
const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false
  },
  appendToBody:{
    type: Boolean,
    default: true
  }
});
const emit = defineEmits(['update:modelValue'])
const dialogVisible = computed({
    get: () => props.modelValue,
    set: (val) => {
     emit('update:modelValue', val)
    }
})
const handleClose = () => {
  dialogVisible.value = false
}
</script>
<style scoped>
.dialog-footer {
  text-align: right;
}
</style>