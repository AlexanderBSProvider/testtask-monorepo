import { Component, signal } from '@angular/core';
import { createCourse, updateCourse, CourseDto } from '@testtask/shared/data-access';

@Component({
  selector: 'app-course-admin',
  template: `
  <div style="padding:20px; max-width:800px; margin:auto;">
    <h1>Course Admin</h1>
    <form (submit)="onSubmit($event)">
      <div style="margin-bottom:8px;">
        <label>Title</label><br/>
        <input name="title" [value]="form().title" (input)="onChange('title', $any($event.target).value)" required />
      </div>
      <div style="margin-bottom:8px;">
        <label>Description</label><br/>
        <textarea name="description" (input)="onChange('description', $any($event.target).value)">{{form().description}}</textarea>
      </div>
      <div style="margin-bottom:8px;">
        <label>Price</label><br/>
        <input type="number" name="price" (input)="onChange('price', +$any($event.target).value)" />
      </div>
      <div style="margin-bottom:8px;">
        <label>Status</label><br/>
        <select (change)="onChange('status', $any($event.target).value)">
          <option value="draft">Draft</option>
          <option value="published">Published</option>
          <option value="archived">Archived</option>
        </select>
      </div>
      <div style="margin-bottom:8px;">
        <label>Category ID</label><br/>
        <input type="number" name="category_id" (input)="onChange('category_id', +$any($event.target).value)" />
      </div>
      <button type="submit">Create</button>
    </form>

    <div *ngIf="success()" style="color:green; margin-top:10px">Success: {{ success() | json }}</div>
    <div *ngIf="error()" style="color:red; margin-top:10px">Error: {{ error() }}</div>

    <hr />
    <h2>Edit (PATCH)</h2>
    <input placeholder="Course ID" #idInput />
    <button (click)="patchTitle(idInput.value)">Patch title</button>
  </div>
  `
})
export class CourseAdminComponent {
  form = signal<Partial<CourseDto>>({
    title: '',
    description: '',
    price: 0,
    status: 'draft',
    category_id: 1,
  });
  success = signal<any>(null);
  error = signal<string | null>(null);

  onChange(key: string, value: any) {
    this.form.update(f => ({ ...f, [key]: value }));
  }

  async onSubmit(e: Event) {
    e.preventDefault();
    this.error.set(null);
    this.success.set(null);
    try {
      const payload = this.form() as CourseDto;
      const res = await createCourse(payload);
      this.success.set(res);
    } catch (err: any) {
      this.error.set(err.message || 'Unknown error');
    }
  }

  async patchTitle(id: string) {
    const n = Number(id);
    if (!n) { this.error.set('Invalid id'); return; }
    try {
      const updated = await updateCourse(n, { title: 'Patched from UI ' + Date.now() });
      this.success.set(updated);
    } catch (err: any) {
      this.error.set(err.message);
    }
  }
}