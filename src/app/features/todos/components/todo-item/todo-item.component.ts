import { Component, input, output } from '@angular/core';
import { Todo } from '../../../../core/models/todo';
import { TitleCasePipe } from '@angular/common';
import { HighlightCompletedDirective } from '../../../../shared/directives/highlight-completed.directive';

@Component({
  selector: 'app-todo-item',
  standalone: true,
  imports: [TitleCasePipe, HighlightCompletedDirective],
  templateUrl: './todo-item.component.html',
  styleUrl: './todo-item.component.scss',
})
export class TodoItemComponent {
  todo = input.required<Todo>();
  todoToggled = output<Todo>();

  todoClicked() {
    this.todoToggled.emit(this.todo());
  }
}
