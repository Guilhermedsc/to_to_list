import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Todo } from '../../models/todo.model';

@Component({
  selector: 'app-todo-item',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './todo-item.component.html',
  styleUrls: ['./todo-item.component.css'],
})
export class TodoItemComponent {
  @Input() todo!: Todo;
  @Output() toggle = new EventEmitter<void>();
  @Output() delete = new EventEmitter<void>();
  @Output() edit = new EventEmitter<{ id: number; text: string }>();

  isEditing = false;
  newText = '';

  toggleEdit() {
    if (this.isEditing && this.newText.trim()) {
      this.edit.emit({ id: this.todo.id, text: this.newText });
    }
    this.newText = this.todo.text;
    this.isEditing = !this.isEditing;
  }
}
