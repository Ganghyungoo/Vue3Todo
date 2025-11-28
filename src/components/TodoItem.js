export default class TodoItem {
    constructor(id, title, content, isCheck = false) {
        this.id = id;
        this.title = title;
        this.content = content;
        this.isCheck = isCheck;
    }
}