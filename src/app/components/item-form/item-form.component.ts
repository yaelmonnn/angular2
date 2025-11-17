import { Component, EventEmitter, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ValidatorFn, AbstractControl } from '@angular/forms';
import { v4 as uuidv4 } from 'uuid';
import { Item } from '../../models/item.model';

// Nota: instalar uuid si quieres ids únicos:
// npm install uuid
// y en tsconfig "allowSyntheticDefaultImports": true

@Component({
  selector: 'app-item-form',
  templateUrl: './item-form.component.html'
})
export class ItemFormComponent {
  @Output() itemCreated = new EventEmitter<Item>(); // <-- requisito 1: EventEmitter decorado con @Output

  form: FormGroup;

  constructor(private fb: FormBuilder) {
    // requisito 4: formBuilder en constructor con al menos 2 controles
    this.form = this.fb.group({
      title: ['', [Validators.required, this.minLengthParam(5)]], // valida requerido + validacion personalizada parametrizable
      description: ['', Validators.required]
    });
  }

  // validación personalizada parametrizable (factory)
  minLengthParam(min: number): ValidatorFn {
    return (control: AbstractControl) => {
      const val = control.value as string;
      if (!val) return null;
      return val.length >= min ? null : { minLengthParam: { requiredLength: min, actualLength: val.length } };
    };
  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const item: Item = {
      id: uuidv4(),
      title: this.form.value.title,
      description: this.form.value.description,
      votesUp: 0,
      votesDown: 0
    };
    this.itemCreated.emit(item); // emite el evento al padre
    this.form.reset();
  }
}
