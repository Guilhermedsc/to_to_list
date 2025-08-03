import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-todo-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.css'],
})
export class TodoFormComponent {
  text = '';
  @Output() onAdd = new EventEmitter<string>();

  submit() {
    if (!this.text.trim()) return;
    this.onAdd.emit(this.text);
    this.text = '';
  }
}
