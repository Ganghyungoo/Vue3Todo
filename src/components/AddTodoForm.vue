

<template>
  <div class="wrapperClass">
    <input type="text" v-model="addTodoTitleText" class="form-control" placeholder="할 일 제목 입력"/>
    <textarea v-model="addTodoContent" class="form-control" placeholder="할 일 내용 입력"></textarea>

    <div class="row.auto">
      <button class="btn btn-primary btn-sm col-auto" @click="submitForm">
        추가
      </button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'AddTodoForm',
  props: {
    wrapperClass: {
      type: String,
      default: "d-flex flex-column gap-2"
    }
  },
  data() {
    return {
      addTodoTitleText: "",
      addTodoContent: "",
    };
  },
  methods: {
    submitForm() {
      this.$emit("add-todo", this.addTodoTitleText, this.addTodoContent);
    }
  }
}
</script>

<style scoped>

</style>