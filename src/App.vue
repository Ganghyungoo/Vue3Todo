<template>
  <div>
    <h1 class="mb-4 ms-3">TODO List</h1>

    <!--    할 일 추가 UI 모듈-->
    <AddTodoForm class="m-4 d-flex flex-column gap-2" @add-todo="addTodo"></AddTodoForm>
    <div class="row ms-4 me-4">
      <!--    할일 목록-->
      <div class="col-5 border">
        <h2 class="text-center">할일 목록</h2>
        <TodoItemForm
            v-for="item in todoItems"
            :key="item.id"
            :todo="item"
            :isEditing="editingIndex === item.id"
            @start-edit=startEdit(item.id)
            @cancel-edit="editingIndex = null"
            @edit="updateTodo"
        />
      </div>
    </div>

    <!-- 가운데 화살표 버튼 -->
    <div class="col-2 d-flex justify-content-center align-items-start">
      <button class="btn btn-primary mt-5" @:click="addCheckedTodos()">
        <i class="bi bi-caret-right-fill"></i>
      </button>
    </div>

    <!--    완료 목록-->
    <div class="col-5 border">
      <h2 class="text-center">완료 목록</h2>
      <div id="completeContainer" v-for="(complete, i) in completeItems" :key="i"
           class="row align-items-center mb-3 ms-3">
        <!-- 왼쪽 : 체크박스 -->
        <div class="col-auto">
          <input type="checkbox" v-model="complete.isCheck" class="form-check-input"/>
        </div>
        <div class="col">
          <div v-if="i !== editingIndex">
            <h4 class="mb-1">{{ complete.title }}</h4>
            <p class="mb-2">{{ complete.content }}</p>
          </div>
        </div>
      </div>
    </div>

  </div>
  <div class="modal fade" id="exampleModal" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
    <div class="modal-dialog">
      <div class="modal-content">
        <div class="modal-header">
          <h1 class="modal-title fs-5" id="exampleModalLabel">Modal title</h1>
          <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
        </div>
        <div class="modal-body">
          저장하려는 값에 빈값이 있습니다.
        </div>
        <div class="modal-footer">
          <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import AddTodoForm from "@/components/AddTodoForm.vue";
import TodoItemForm from "@/components/TodoItemForm.vue";
import TodoItem from "@/components/TodoItem.js";

export default {
  name: 'App',
  components: {AddTodoForm, TodoItemForm},
  data() {
    return {
      isModalVisible: false,
      tempTitle: "",
      tempContent: "",
      editingIndex: null,
      todoItems: [],
      completeItems: [],
    }
  },
  methods: {
    addTodo(title, content) {
      switch (true) {
        case title === "" :
          this.showModalError("입력값 오류", "할일 타이틀을 입력해주세요")
          return;
        case content === "" :
          this.showModalError("입력값 오류", "할일 상세 내용을 입력해주세요")
          return;
      }
      this.todoItems.push({
        title: title,
        content: content,
      })
      title = ""
      content = ""
    },
    startEdit(i) {
      this.tempTitle = ""
      this.tempContent = ""
      this.editingIndex = i
    },
    cancelEdit() {
      this.editingIndex = null
    },
    updateTodo(i, newTitle, newContent) {
      switch (true) {
        case newTitle === "" :
          this.showModalError("입력값 오류", "할일 타이틀을 입력해주세요")
          return;
        case newContent === "" :
          this.showModalError("입력값 오류", "할일 상세 내용을 입력해주세요")
          return;
      }

      this.todoItems.splice(i, 1, new TodoItem(i, newContent, newContent));
      this.editingIndex = null
    },
    removeTodo(i) {
      this.todoItems.splice(i, 1);
    },
    addCheckedTodos() {
      console.log("현재 모든 아이템", this.todoItems)
      for (let i = this.todoItems.length - 1; i >= 0; i--) {
        if (this.todoItems[i].isCheck) {
          this.completeItems.push(this.todoItems[i]);
          this.todoItems.splice(i, 1);
        }
      }
    },
    showModalError(title, content) {
      // title 변경
      document.getElementById("exampleModalLabel").textContent = title;

      // body 변경
      document.querySelector("#exampleModal .modal-body").textContent = content;
      // eslint-disable-next-line no-undef
      const modal = new bootstrap.Modal(document.getElementById("exampleModal"));
      modal.show();

    },
    hideModalError() {
      this.isModalVisible = false
    }
  }
}
</script>

<style>

</style>

