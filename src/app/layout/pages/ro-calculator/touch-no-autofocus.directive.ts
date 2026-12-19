import { Directive, Host, Optional } from '@angular/core';
import { Dropdown } from 'primeng/dropdown';
import { MultiSelect } from 'primeng/multiselect';

/** บนจอสัมผัส (iPad/มือถือ) ไม่ให้โฟกัสช่องค้นหาอัตโนมัติ แป้นพิมพ์จะได้ไม่เด้งตอนเปิดรายการ */
@Directive({ selector: 'p-dropdown, p-multiSelect' })
export class TouchNoAutofocusDirective {
  constructor(@Optional() @Host() dropdown: Dropdown, @Optional() @Host() multiSelect: MultiSelect) {
    const coarse = typeof matchMedia === 'function' && matchMedia('(pointer:coarse)').matches;
    if (!coarse) return;
    if (dropdown) dropdown.autofocusFilter = false;
    if (multiSelect) multiSelect.autofocusFilter = false;
  }
}
