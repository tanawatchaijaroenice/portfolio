import { Component, inject } from '@angular/core';
import { ScrollAnimateDirective } from '../../directives/scroll-animate';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-ai',
  imports: [ScrollAnimateDirective],
  templateUrl: './ai.html',
  styleUrl: './ai.scss',
})
export class Ai {
  protected readonly lang = inject(LanguageService);

  getPointTitle(index: number): string {
    const isTh = this.lang.lang() === 'th';
    const titles = isTh ? [
      'ร่างโค้ดเริ่มต้น',
      'วิเคราะห์ต้นเหตุของบั๊ก',
      'ค้นข้อมูลทางเทคนิค',
      'ตรวจโค้ด',
      'คำสั่งที่ใช้ซ้ำได้',
      'วางแผนก่อนลงมือ'
    ] : [
      'Code Scaffolding',
      'Root-Cause Debugging',
      'Technical Research',
      'Code Review',
      'Reusable Skills',
      'Implementation Planning'
    ];
    return titles[index] || 'AI Capability';
  }
}
