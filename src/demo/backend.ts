/**
 * Lo que contesta la demo en lugar de la API. Todo sale de la memoria del navegador: no hay
 * servidor, sesión ni base de datos detrás. Solo lee; cualquier cambio se rechaza.
 *
 * Si la app pide una ruta nueva, agrégala en `read`.
 */
import { HttpBackend, HttpErrorResponse, HttpEvent, HttpRequest, HttpResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, of, Subject, throwError } from 'rxjs';
import type { Activity, Category, Student } from '../app/core/dto';
import { buildDemoAcademy } from './data';

/** Avisa cada vez que se intenta cambiar algo (la demo abre su ventana). */
export const writeAttempts = new Subject<void>();

export const academy = buildDemoAcademy();

type Row = Record<string, any>;

/** El `s` de @dataui/crud: igualdad y `$gt`, que es lo que usa la app. */
function search(rows: Row[], params: URLSearchParams): Row[] {
    const where = Object.entries(JSON.parse(params.get('s') || '{}') as Row);
    return rows.filter(row => where.every(([key, value]) =>
        value && typeof value === 'object' ? row[key] > value['$gt'] : row[key] === value));
}

/** Alumno como lo manda la API: sus inscripciones no lo repiten a él. */
const studentView = (student: Student) => ({
    ...student,
    activities: student.activities.map(({ student: _, charges: __, ...rest }) => rest),
});

const sum = (rows: Row[], key: string): number => rows.reduce((total, row) => total + row[key], 0);

const byMonth = (rows: Row[], dateKey: string, amountKey: string, name: string) => {
    const totals = new Map<string, number>();
    for (const row of rows) {
        const date = new Date(row[dateKey]);
        const month = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
        totals.set(month, (totals.get(month) ?? 0) + row[amountKey]);
    }
    return [...totals].map(([date, total]) => ({ date, [name]: total }));
};

const activitiesOf = (category: Category) => academy.activities.filter(item => item.categoryId === category.id);
const membersOf = (category: Category) => academy.studentCategories.filter(item => item.categoryId === category.id);

const indicators: Record<string, () => unknown> = {
    'activities-by-type': () => academy.activityTypes.map(type => ({ id: type.id, key: type.key, count: academy.activities.filter(item => item.typeId === type.id).length })),
    'payments-summary': () => ({ totalPayments: academy.payments.length, totalAmount: sum(academy.payments, 'amount') }),
    'charges-summary': () => ({ totalCharges: academy.charges.length, totalAmount: sum(academy.charges, 'amountToBePaid') }),
    'discounts-summary': () => ({ totalDiscounts: academy.discounts.length, totalAmount: sum(academy.discounts, 'amount') }),
    'students-by-category': () => academy.categories.map(category => ({ category: category.type, count: membersOf(category).length })),
    'observations-by-student': () => academy.students
        .map(student => ({ studentId: student.id, studentName: student.name, count: academy.studentObservations.filter(item => item.studentId === student.id).length }))
        .filter(item => item.count).sort((a, b) => b.count - a.count).slice(0, 10),
    'financial-summary-by-date': () => ({
        payments: byMonth(academy.payments, 'paymentDate', 'amount', 'paymentsTotal'),
        charges: byMonth(academy.charges, 'chargeDate', 'amountToBePaid', 'chargesTotal'),
        discounts: byMonth(academy.discounts, 'createdAt', 'amount', 'discountsTotal'),
    }),
};

function studentRoute(id: number, detail: string | undefined): unknown {
    const index = academy.students.findIndex(student => student.id === id);
    if (index < 0) return undefined;
    const at = (position: number) => academy.students[(position + academy.students.length) % academy.students.length].id;
    switch (detail) {
        case undefined: return studentView(academy.students[index]);
        case 'adjacent': return { previous: at(index - 1), next: at(index + 1) };
        case 'photo': return initials(academy.students[index]);
        case 'unenrolled-activities': {
            const enrolled = new Set(academy.students[index].activities.map(item => item.activityId));
            const category = academy.students[index].categories[0].categoryId;
            return academy.activities.filter(item => !item.type.recurrent && item.categoryId === category && !enrolled.has(item.id));
        }
    }
    return undefined;
}

/** `undefined` = no existe. */
function read(path: string[], params: URLSearchParams): unknown {
    const [resource, first, second] = path;
    const id = Number(first);
    const one = (rows: { id?: number }[]) => rows.find(row => row.id === id);
    const list = (rows: Row[]) => first ? one(rows) : search(rows, params);

    switch (resource) {
        case 'auth': return {};
        case 'schools': return second === 'logo' ? crest() : [academy.school];
        case 'categories':
            return first === 'with-counts'
                ? academy.categories.map(category => ({ id: category.id, type: category.type, activities: activitiesOf(category).length, students: membersOf(category).length }))
                : list(academy.categories);
        case 'activity-types': return list(academy.activityTypes);
        case 'discount-types': return list(academy.discountTypes);
        case 'activities': return list(academy.activities);
        case 'students': return first ? studentRoute(id, second) : academy.students.map(studentView);
        case 'student-categories': return list(academy.studentCategories);
        case 'student-activities':
            return first === 'by-student'
                ? academy.studentActivities.filter(item => item.studentId === Number(second)).reverse()
                : list(academy.studentActivities);
        case 'chargers': return list(academy.charges);
        case 'payments':
            if (first === 'by-student') return academy.payments.filter(item => item.studentId === Number(second));
            return list(academy.payments);
        case 'observations': return list(academy.observations);
        case 'student-observations': return list(academy.studentObservations);
        case 'notifications': return list(academy.notifications);
        case 'notification-recipients': return list(academy.recipients);
        case 'radars': return list(academy.radars);
        case 'tutors': return list(academy.tutors);
        case 'employees': return list(academy.employees);
        case 'plan': return { plan: null, activeStudents: academy.students.length, level: 'OK' };
        case 'indicators': return indicators[first]?.();
        case 'student-documents': case 'users': case 'configurations': return [];
    }
    return undefined;
}

const svg = (body: string) => new Blob([`<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="0 0 120 120">${body}</svg>`], { type: 'image/svg+xml' });

/** En vez de fotos de niños, las iniciales de cada quien. */
function initials(student: Student): Blob {
    const [ink, ground] = [['#f2f0eb', '#3b3b44'], ['#131316', '#cfccc4'], ['#131316', '#e8a87c']][student.categories[0].categoryId - 1];
    const text = student.name.split(' ').slice(0, 2).map(word => word[0]).join('');
    return svg(`<rect width="120" height="120" fill="${ground}"/><text x="60" y="76" text-anchor="middle" font-family="Arial,sans-serif" font-weight="600" font-size="44" fill="${ink}">${text}</text>`);
}

const crest = () => svg(`<rect width="120" height="120" fill="#26262b"/>
<text x="60" y="76" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="44" fill="#f2f0eb">LM</text>`);

@Injectable()
export class DemoBackend implements HttpBackend {
    handle(request: HttpRequest<unknown>): Observable<HttpEvent<unknown>> {
        const fail = (status: number) => throwError(() => new HttpErrorResponse({ status, url: request.url, error: {} }));

        if (request.method !== 'GET') {
            writeAttempts.next();
            return fail(403);
        }

        const url = new URL(request.urlWithParams, 'http://demo.invalid');
        // Quita `/demo`, la base de environment.demo.ts.
        const body = read(url.pathname.split('/').filter(Boolean).slice(1), url.searchParams);
        if (body === undefined) {
            console.warn('La demo no conoce esta ruta:', request.url);
            return fail(404);
        }
        // Copia: las pantallas modifican lo que reciben.
        return of(new HttpResponse({ status: 200, url: request.url, body: body instanceof Blob ? body : structuredClone(body) }));
    }
}
