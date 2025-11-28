<template>
  <div class="row align-items-center mb-3 ms-3">

    <!-- 왼쪽 체크박스 -->
    <div class="col-auto">
      <input
          type="checkbox"
          :checked="todo.isCheck"
          @change="$emit('update-check', todo.id)"
          class="form-check-input"
      />
    </div>

    <!-- 오른쪽 내용 -->
    <div class="col">

      <!-- 편집 모드 X -->
      <div v-if="!isEditing">
        <h4 class="mb-1">{{ todo.title }}</h4>
        <p class="mb-2">{{ todo.content }}</p>

        <div class="row g-1">
          <div class="col-auto">
            <button class="btn btn-secondary btn-sm" @click="$emit('start-edit', todo.id)">
              편집
            </button>
          </div>

          <div class="col-auto">
            <button class="btn btn-danger btn-sm" @click="$emit('remove', todo.id)">
              삭제
            </button>
          </div>
        </div>
      </div>

      <!-- 편집 모드 O -->
      <div v-else>
        <input type="text" v-model="tempTitle" class="form-control mb-2">
        <textarea v-model="tempContent" class="form-control mb-2"></textarea>

        <div class="row g-1">
          <div class="col-auto">
            <button class="btn btn-success btn-sm" @click="confirmEdit">
              수정완료
            </button>
          </div>
          <div class="col-auto">
            <button class="btn btn-outline-secondary btn-sm" @click="$emit('cancel-edit', todo.id)">
              취소
            </button>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<script>
export default {
  name: "TodoItemForm",
  props: {
    todo: Object,          // title, content, isCheck, id 등
    isEditing: Boolean,    // 부모에서 관리
  },

  data() {
    return {
      tempTitle: this.todo.title,
      tempContent: this.todo.content
    };
  },

  methods: {
    confirmEdit() {
      this.$emit("edit", this.todo.id, this.tempTitle, this.tempContent);
    }
  }
};
</script>