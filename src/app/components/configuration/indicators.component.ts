import { token } from '@app/core/helpers';
import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { buildUrl } from '@app/core/base-http';
import { CommonModule } from '@angular/common';
import { BaseChartDirective, provideCharts, withDefaultRegisterables } from 'ng2-charts';
import { CurrencyMXPipe } from "../../core/currency-mx.pipe";

@Component({
  selector: 'app-indicators',
  templateUrl: './indicators.component.html',
  styleUrls: ['./indicators.component.scss'],
  standalone: true,
  imports: [CommonModule, BaseChartDirective, CurrencyMXPipe],
  providers: [
    provideCharts(withDefaultRegisterables()),
  ],
})
export class IndicatorsComponent implements OnInit {
  activitiesByType: any[] = [];
  paymentsSummary: any = {};
  observationsByStudent: any[] = [];
  studentsByCategory: any[] = [];
  recurrentActivities: any[] = [];
  userGrowth: any[] = [];
  schoolsRegistered: any = {};

  chargesSummary: any = {};
  discountsSummary: any = {};
  financialSummaryByDate: any = {};

  financialChartLabels: string[] = [];
  financialChartData: any[] = [];
  financialChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    font: { family: 'Hanken Grotesk, system-ui, sans-serif' },
    color: token('texto-2'),
    plugins: {
      // La muestra de línea conserva el trazo de cada serie.
      legend: { labels: { boxWidth: 32, boxHeight: 0, color: token('texto-2') } },
      title: { display: true, text: 'Cargos, pagos y descuentos por fecha', color: token('tinta'), font: { size: 15, weight: 500 as const } }
    },
    scales: {
      x: { grid: { display: false }, ticks: { color: token('texto-2'), font: { family: 'Hanken Grotesk, system-ui, sans-serif' } } },
      y: {
        grid: { color: token('linea') },
        ticks: {
          color: token('texto-2'),
          font: { family: 'Hanken Grotesk, system-ui, sans-serif' },
          callback: function(tickValue: string | number) {
            const num = typeof tickValue === 'number' ? tickValue : Number(tickValue);
            return '$' + num.toLocaleString('es-MX', { maximumFractionDigits: 0 });
          }
        }
      }
    }
  };

  constructor(private http: HttpClient) { }

  ngOnInit(): void {
    this.fetchActivitiesByType();
    this.fetchPaymentsSummary();
    this.fetchObservationsByStudent();
    this.fetchStudentsByCategory();
    this.fetchChargesSummary();
    this.fetchDiscountsSummary();
    this.fetchFinancialSummaryByDate();
  }

  fetchActivitiesByType() {
    this.http.get(buildUrl('indicators/activities-by-type')).subscribe((data: any) => {
      this.activitiesByType = data;

      console.log('Activities by Type:', this.activitiesByType);
    });
  }

  fetchPaymentsSummary() {
    this.http.get(buildUrl('indicators/payments-summary')).subscribe((data: any) => {
      this.paymentsSummary = data;
    });
  }

  fetchObservationsByStudent() {
    this.http.get(buildUrl('indicators/observations-by-student')).subscribe((data: any) => {
      this.observationsByStudent = data;
    });
  }

  fetchStudentsByCategory() {
    this.http.get(buildUrl('indicators/students-by-category')).subscribe((data: any) => {
      this.studentsByCategory = data;
    });
  }

  fetchChargesSummary() {
    this.http.get(buildUrl('indicators/charges-summary')).subscribe((data: any) => {
      this.chargesSummary = data;
    });
  }

  fetchDiscountsSummary() {
    this.http.get(buildUrl('indicators/discounts-summary')).subscribe((data: any) => {
      this.discountsSummary = data;
    });
  }

  fetchFinancialSummaryByDate() {
    this.http.get(buildUrl('indicators/financial-summary-by-date')).subscribe((data: any) => {
      this.financialSummaryByDate = data;
      // La gráfica se dibuja en canvas: hay que esperar a que cargue la tipografía.
      document.fonts.ready.then(() => this.prepareFinancialChartData());
    });
  }

  prepareFinancialChartData() {
    const payments = this.financialSummaryByDate.payments || [];
    const charges = this.financialSummaryByDate.charges || [];
    const discounts = this.financialSummaryByDate.discounts || [];

    // Unir todas las fechas únicas
    const allDates = Array.from(new Set([
      ...payments.map((p: any) => p.date),
      ...charges.map((c: any) => c.date),
      ...discounts.map((d: any) => d.date)
    ])).sort();

    this.financialChartLabels = allDates;

    // Mapear los totales por fecha
    const paymentsMap = Object.fromEntries(payments.map((p: any) => [p.date, p.paymentsTotal]));
    const chargesMap = Object.fromEntries(charges.map((c: any) => [c.date, c.chargesTotal]));
    const discountsMap = Object.fromEntries(discounts.map((d: any) => [d.date, d.discountsTotal]));

    this.financialChartData = [
      {
        label: 'Pagos',
        data: allDates.map(date => paymentsMap[date] || 0),
        borderColor: token('serie-1'),
        backgroundColor: token('serie-1'),
        fill: false,
      },
      {
        label: 'Cargos',
        data: allDates.map(date => chargesMap[date] || 0),
        borderColor: token('serie-2'),
        backgroundColor: token('serie-2'),
        borderDash: [10, 6],
        borderDashOffset: 5,
        fill: false,
      },
      {
        label: 'Descuentos',
        data: allDates.map(date => discountsMap[date] || 0),
        borderColor: token('serie-3'),
        backgroundColor: token('serie-3'),
        borderDash: [2, 6],
        borderDashOffset: 1,
        fill: false,
      }
    ];
  }


}