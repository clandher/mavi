/**
 * Academia inventada para la demo. Ningún nombre, teléfono ni monto es real, y las fechas se
 * calculan desde hoy para que nunca se vea vieja.
 */
import type {
    Activity, ActivityType, Category, Charge, DiscountType, NotificationFact, NotificationRecipient,
    PaymentCharge, School, Student, StudentActivity, StudentCategory, StudentObservation, StudentPayment, Tutor, User,
} from '../app/core/dto';
import type { Radar } from '../app/components/graph-radar/graph-radar.component';

type Pago = 'al corriente' | 'debe el mes' | 'atrasado' | 'abonó' | 'beca';
type Especialidad = 'Música' | 'Danza' | 'Dibujo' | 'Karate';

/** [nombre, apodo, edad que cumple este año, tutor, especialidad, lado dominante, número, nivel de 0 a 100, pagos] */
const ALUMNOS: [string, string, number, number, Especialidad, string, number, number, Pago][] = [
    ['Diego Robles Cantú', 'Diego', 12, 0, 'Danza', 'Izquierda', 1, 82, 'atrasado'],
    ['Santiago Garza Luna', 'Santi', 12, 1, 'Música', 'Derecha', 2, 74, 'al corriente'],
    ['Valeria Montes Ibarra', 'Vale', 12, 2, 'Música', 'Ambas', 3, 86, 'al corriente'],
    ['Leonardo Salas Treviño', 'Leo', 12, 3, 'Dibujo', 'Derecha', 4, 68, 'beca'],
    ['Emilio Cavazos Ríos', 'Emi', 12, 4, 'Danza', 'Derecha', 5, 77, 'debe el mes'],
    ['Mateo Quiroga Peña', 'Mateo', 12, 5, 'Karate', 'Derecha', 6, 71, 'al corriente'],
    ['Regina Olvera Campos', 'Regi', 12, 6, 'Dibujo', 'Izquierda', 7, 73, 'al corriente'],
    ['Iker Benavides Soto', 'Iker', 12, 7, 'Dibujo', 'Derecha', 8, 62, 'abonó'],
    ['Bruno Lozano Vega', 'Bruno', 12, 8, 'Música', 'Derecha', 9, 66, 'al corriente'],
    ['Andrés Tamez Rocha', 'Andy', 12, 9, 'Danza', 'Izquierda', 10, 79, 'al corriente'],
    ['Camila Robles Cantú', 'Cami', 10, 0, 'Danza', 'Derecha', 1, 75, 'atrasado'],
    ['Rodrigo Elizondo Mena', 'Rodri', 10, 10, 'Karate', 'Derecha', 2, 64, 'al corriente'],
    ['Julián Marroquín Díaz', 'Juli', 10, 11, 'Música', 'Izquierda', 3, 81, 'al corriente'],
    ['Sofía Garza Luna', 'Sofi', 10, 1, 'Dibujo', 'Derecha', 4, 67, 'al corriente'],
    ['Maximiliano Ochoa Lara', 'Max', 10, 12, 'Danza', 'Derecha', 5, 72, 'debe el mes'],
    ['Tadeo Villarreal Cruz', 'Tadeo', 10, 13, 'Dibujo', 'Derecha', 6, 58, 'al corriente'],
    ['Renata Guajardo Silva', 'Reni', 10, 14, 'Música', 'Ambas', 7, 78, 'beca'],
    ['Nicolás Sepúlveda Mata', 'Nico', 8, 15, 'Danza', 'Derecha', 1, 65, 'al corriente'],
    ['Emiliano Salas Treviño', 'Emiliano', 8, 3, 'Música', 'Derecha', 2, 59, 'al corriente'],
    ['Paula Arredondo Neri', 'Pau', 8, 16, 'Danza', 'Izquierda', 3, 70, 'al corriente'],
    ['Gael Zambrano Ortiz', 'Gael', 8, 17, 'Karate', 'Derecha', 4, 55, 'abonó'],
    ['Lucas Benavides Soto', 'Lucas', 8, 7, 'Dibujo', 'Derecha', 5, 52, 'al corriente'],
    ['Romina Pedraza Gil', 'Romi', 8, 18, 'Música', 'Derecha', 6, 63, 'debe el mes'],
    ['Alonso Cárdenas Paz', 'Alonso', 8, 19, 'Dibujo', 'Izquierda', 7, 57, 'al corriente'],
];

const TUTORES = [
    'Marcela Cantú Reyna', 'Ernesto Garza Pinto', 'Laura Ibarra Solís', 'Héctor Salas Mora', 'Diana Ríos Quintero',
    'Óscar Quiroga Ávila', 'Patricia Campos Leal', 'Raúl Benavides Cano', 'Mónica Vega Duarte', 'Jorge Tamez Olmos',
    'Claudia Mena Rosales', 'Víctor Marroquín Haro', 'Alejandra Lara Nieto', 'Samuel Villarreal Tovar', 'Karla Silva Bravo',
    'Arturo Sepúlveda Coss', 'Norma Neri Fuentes', 'Iván Zambrano Lira', 'Beatriz Gil Moreno', 'Felipe Cárdenas Rubio',
];

const FRASES: Record<Especialidad, [string, string, string]> = {
    Música: ['Escucha con atención y sigue bien el ritmo.', 'Oído y memoria.', 'Practicar a diario, aunque sea poco.'],
    Danza: ['Se mueve con seguridad y anima al grupo.', 'Expresión y coordinación.', 'Cuidar la postura al terminar.'],
    Dibujo: ['Observa bien y termina lo que empieza.', 'Proporción y detalle.', 'Atreverse a usar más color.'],
    Karate: ['Respeta los turnos y ayuda a los nuevos.', 'Disciplina y equilibrio.', 'Relajar los hombros.'],
};

const OBSERVACIONES = [
    'Buena actitud en clase', 'Debe practicar más en casa', 'Excelente desempeño',
    'Debe trabajar en la constancia', 'Participa activamente en los ejercicios', 'Gran capacidad de liderazgo',
    'Muestra compromiso y disciplina', 'Debe mejorar la puntualidad', 'Destaca en el trabajo en equipo',
    'Domina los ejercicios de su nivel',
];

const MENSUALIDAD = 650;
const CONCURSO = 480;
const RECARGO = 100;
const DIAS_TOLERANCIA = 5;
const DIA = 86_400_000;

export interface DemoStudent extends Student {
    technical: Record<string, string | number>;
    tutor: { id: number; name: string };
}

export interface DemoAcademy {
    user: User;
    school: School;
    categories: Category[];
    activityTypes: ActivityType[];
    discountTypes: DiscountType[];
    activities: Activity[];
    students: DemoStudent[];
    studentCategories: StudentCategory[];
    studentActivities: StudentActivity[];
    charges: Charge[];
    payments: StudentPayment[];
    discounts: { amount: number; createdAt: string }[];
    observations: { id: number; description: string }[];
    studentObservations: StudentObservation[];
    notifications: NotificationFact[];
    recipients: NotificationRecipient[];
    radars: Radar[];
    tutors: Tutor[];
    employees: { id: number; name: string; user?: User }[];
}

export function buildDemoAcademy(now = new Date()): DemoAcademy {
    let lastId = 0;
    const id = () => ++lastId;
    const year = now.getFullYear();
    const month = (offset: number) => new Date(year, now.getMonth() + offset, 1);
    /** Ni antes de que exista el cargo ni en el futuro. */
    const between = (from: Date, wanted: number) => new Date(Math.max(from.getTime(), Math.min(wanted, now.getTime() - 40 * 60_000)));
    const iso = (date: Date) => date.toISOString();

    const recurrent: ActivityType = { id: 1, key: 'Mensual', recurrent: true, rule: 'FREQ=MONTHLY;INTERVAL=1', format: 'MMMM', surchargeAmount: RECARGO, lock: true };
    const single: ActivityType = { id: 2, key: 'Evento', recurrent: false, format: 'MMMM', surchargeAmount: RECARGO, lock: true };

    const ages = [12, 10, 8];
    const levels = ['Avanzado', 'Intermedio', 'Principiante'];
    const categories = levels.map((type, i) => ({ id: i + 1, type, students: [], activities: [] }) as Category);
    const plain = (category: Category) => ({ id: category.id, type: category.type }) as Category;

    const activity = (category: Category, type: ActivityType, description: string, start: Date, end: Date, price: number) => ({
        id: id(), categoryId: category.id, category: plain(category), typeId: type.id, type, description,
        code: `${type.recurrent ? 'CLA' : 'CON'}${category.id}`, startDate: iso(start), endDate: iso(end),
        gracePeriod: `${DIAS_TOLERANCIA}d`, price,
    }) as Activity;

    // Los cinco meses anteriores y el actual, más un concurso que sigue abierto.
    const classes = categories.map(category => [-5, -4, -3, -2, -1, 0].map(offset =>
        activity(category, recurrent, 'Clases', month(offset), new Date(month(offset + 1).getTime() - 1000), MENSUALIDAD)));
    const contests = categories.map(category =>
        activity(category, single, 'Concurso La Muestra', month(-1), new Date(month(2).getTime() - 1000), CONCURSO));

    const tutors = TUTORES.map((name, i) => ({ id: i + 1, name, students: [] as Student[] }) as Tutor);

    const data: DemoAcademy = {
        user: { id: 1, name: 'Profe Memo', email: 'memo@ejemplo.com', password: '', developer: false, lock: false, roles: ['EMPLOYEE'], employeeId: 1 },
        school: { id: 1, description: 'Academia La Muestra', logo: 'escudo' },
        categories,
        activityTypes: [recurrent, single],
        discountTypes: [
            { id: 1, key: 'Hermanos', description: 'Hermanos', type: 'percentage', value: 10 },
            { id: 2, key: 'Media beca', description: 'Media beca', type: 'percentage', value: 50 },
            { id: 3, key: 'Pronto pago', description: 'Pronto pago', type: 'amount', value: 50 },
        ],
        activities: categories.flatMap((_, i) => [...classes[i], contests[i]]),
        students: [], studentCategories: [], studentActivities: [], charges: [], payments: [], discounts: [],
        observations: OBSERVACIONES.map((description, i) => ({ id: i + 1, description })),
        studentObservations: [], notifications: [], recipients: [],
        radars: [
            {
                id: 1, key: 'technical', description: 'Habilidades', lock: true, items: [
                    { key: 'technique', description: 'Técnica', value: 50 }, { key: 'understanding', description: 'Comprensión', value: 50 },
                    { key: 'focus', description: 'Concentración', value: 50 }, { key: 'consistency', description: 'Constancia', value: 50 },
                    { key: 'creativity', description: 'Creatividad', value: 50 }, { key: 'participation', description: 'Participación', value: 50 },
                ],
            },
            {
                id: 2, key: 'soft', description: 'Actitud', lock: true, items: [
                    { key: 'communication', description: 'Comunicación', value: 50 }, { key: 'leadership', description: 'Liderazgo', value: 50 },
                    { key: 'responsibility', description: 'Responsabilidad', value: 50 },
                ],
            },
        ],
        tutors,
        employees: [
            { id: 1, name: 'Guillermo Paredes Luna', user: { email: 'memo@ejemplo.com' } as User },
            { id: 2, name: 'Sara Montemayor Gil', user: { email: 'sara@ejemplo.com' } as User },
            { id: 3, name: 'Toño Escamilla Ruiz' },
        ],
    };

    ALUMNOS.forEach(([name, nick, age, tutorIndex, position, foot, number, level, pago], n) => {
        const categoryIndex = ages.indexOf(age);
        const category = categories[categoryIndex];
        const birth = new Date(Date.UTC(year - age, (n * 5) % 12, 3 + (n * 7) % 25, 12));
        const vary = (k: number) => Math.max(20, Math.min(95, Math.round((level + ((n * 13 + k * 17) % 31) - 15) / 5) * 5));
        const boost: Record<Especialidad, number> = { Música: 2, Danza: 4, Dibujo: 0, Karate: 3 };
        const technical = Object.fromEntries(data.radars[0].items.map((item, k) => [item.key, k === boost[position] ? Math.min(95, Math.round(level / 5) * 5 + 10) : vary(k)]));
        const soft = Object.fromEntries(data.radars[1].items.map((item, k) => [item.key, vary(k + 7)]));
        const tutor = tutors[tutorIndex];
        const [observations, strengths, weaknesses] = FRASES[position];
        const letters = name.normalize('NFD').replace(/[^A-Za-z ]/g, '').toUpperCase().split(' ');

        const student: DemoStudent = {
            id: n + 1, name, nick, birthdate: iso(birth),
            curp: `${letters[1].slice(0, 2)}${letters[2][0]}${letters[0][0]}${iso(birth).slice(2, 10).replace(/-/g, '')}XNLXXX00`,
            phone: `81 0${100 + n * 7} ${String(1000 + n * 137).slice(-4)}`,
            placeOfBirth: ['Monterrey', 'Guadalupe', 'Apodaca', 'San Nicolás de los Garza'][n % 4],
            tutorId: tutor.id, tutor: { id: tutor.id, name: tutor.name },
            debt: 0, photo: String(number), photoUrl: '', categories: [], activities: [], payments: [],
            notifications: [1, 3, 5, 7, 10], wantsNotifications: true,
            radars: { technical, soft },
            technical: { foot, position, height: 118 + (age - 8) * 6 + n % 7, weight: 23 + (age - 8) * 4 + n % 5, number, observations, strengths, weaknesses },
        };
        tutor.students.push({ id: student.id, name } as Student);
        data.students.push(student);
        const brief = { id: student.id, name, nick, photo: student.photo, photoUrl: '' } as Student;

        const studentCategory = { id: id(), studentId: student.id, categoryId: category.id, category: plain(category) } as unknown as StudentCategory;
        student.categories.push(studentCategory);
        data.studentCategories.push(studentCategory);

        const notify = (type: number, date: Date, message: string, about?: Activity) => {
            const notification = {
                id: id(), type, studentId: student.id, student: brief, activity: about, activityId: about?.id, category: plain(category),
                message, processed: true, sent: 1, failed: 0, createdAt: iso(date),
            } as NotificationFact;
            data.notifications.push(notification);
            data.recipients.push({ id: notification.id, notificationId: notification.id, notification, studentId: student.id, student: brief, status: 1, sentAt: iso(date) });
        };

        const enroll = (item: Activity) => {
            const start = new Date(item.startDate);
            const enrolled = {
                id: id(), studentId: student.id, student: brief, activityId: item.id, activity: item, price: item.price, debt: 0,
                inscriptionDate: start, charges: [], unsubscribed: false, surchargeApplied: false, debtActivityAmount: 0,
            } as unknown as StudentActivity;
            data.studentActivities.push(enrolled);
            student.activities.push(enrolled);
            const isCurrent = start.getTime() === month(0).getTime();
            const isPrevious = start.getTime() === month(-1).getTime();
            const isClass = item.type.recurrent;

            const charge = (concept: string, amount: number, date: Date, dueDate: Date | null) => {
                const created = {
                    id: id(), studentId: student.id, studentActivityId: enrolled.id, activityId: item.id, activity: item, concept,
                    chargeDate: iso(date), dueDate: dueDate && iso(dueDate), amountToBePaid: amount, amountRemaining: amount,
                    amountDiscounted: 0, surchargeApplied: false,
                } as unknown as Charge;
                enrolled.charges.push(created);
                data.charges.push(created);
                return created;
            };
            const due = new Date(start.getTime() + DIAS_TOLERANCIA * DIA);
            const main = charge(isClass ? 'Mensualidad' : 'Inscripción', item.price, start, due);

            if (pago === 'beca' && isClass) {
                main.amountDiscounted = item.price / 2;
                main.amountRemaining -= main.amountDiscounted;
                data.discounts.push({ amount: main.amountDiscounted, createdAt: main.chargeDate as unknown as string });
            }

            const owes = isClass && ((pago === 'atrasado' && (isCurrent || isPrevious)) || (isCurrent && (pago === 'debe el mes' || pago === 'abonó')));
            if (owes && now > due) {
                charge('Recargo', RECARGO, due, null);
                main.surchargeApplied = enrolled.surchargeApplied = true;
                notify(7, due, `Se te ha generado un monto de $${RECARGO}.00 en recargos por pagos atrasados.`, item);
            }

            // Lo demás se pagó en los primeros días; quien abonó dejó una parte pendiente.
            const amount = owes ? (pago === 'abonó' ? 400 : 0) : main.amountRemaining;
            if (amount) {
                const paidAt = between(start, start.getTime() + (1 + (n * 3) % 4) * DIA + (9 + n % 9) * 3_600_000 + (n * 11 % 60) * 60_000);
                const paid = {
                    id: id(), amount, amountRemained: main.amountRemaining, activityId: item.id, activity: item, collection: main,
                } as unknown as PaymentCharge;
                main.amountRemaining -= amount;
                data.payments.push({
                    id: id(), studentId: student.id, student: brief, amount, paymentDate: iso(paidAt), voucher: '.', paymentCharges: [paid],
                });
                if (isCurrent || isPrevious) notify(10, paidAt, `Se ha registrado un pago de $${amount}.00 en tu cuenta.`);
            }
            enrolled.debt = enrolled.charges.reduce((sum, item) => sum + item.amountRemaining, 0);
            student.debt += enrolled.debt;
        };

        classes[categoryIndex].forEach(enroll);
        // Al concurso va casi todo el grupo; al resto se le puede inscribir.
        if (n % 5 !== 3) enroll(contests[categoryIndex]);

        if (n % 3 !== 1) {
            [0, 1, 2].slice(0, 1 + n % 3).forEach(k => data.studentObservations.push({
                id: id(), studentId: student.id, student: brief, observation: OBSERVACIONES[(n * 3 + k * 4) % OBSERVACIONES.length],
                activityId: classes[categoryIndex][5].id, activity: classes[categoryIndex][5],
                createdAt: iso(new Date(now.getTime() - (k * 6 + n % 5 + 1) * DIA)),
            }));
        }
    });

    const announce = (type: number, daysAgo: number, message: string, category: Category, about?: Activity) => {
        const members = data.students.filter(student => type === 1 || student.categories[0].categoryId === category.id);
        const notification = {
            id: id(), type, categoryId: category.id, category: plain(category), activity: about, activityId: about?.id,
            message, processed: true, sent: members.length, failed: 0, createdAt: iso(new Date(now.getTime() - daysAgo * DIA)),
        } as NotificationFact;
        data.notifications.push(notification);
        members.forEach(student => data.recipients.push({
            id: id(), notificationId: notification.id, notification, studentId: student.id, student, status: 1, sentAt: notification.createdAt,
        }));
    };
    announce(1, 6, 'La foto de grupo es este sábado. Lleguen 15 minutos antes.', categories[0]);
    announce(2, 3, 'Esta semana la clase es en el salón 2.', categories[1]);
    announce(3, 1, 'El Concurso La Muestra es el domingo a las 10:00.', categories[0], contests[0]);

    data.payments.sort((a, b) => b.paymentDate.localeCompare(a.paymentDate));
    data.notifications.sort((a, b) => a.createdAt.localeCompare(b.createdAt));
    data.recipients.sort((a, b) => (a.sentAt ?? '').localeCompare(b.sentAt ?? ''));
    return data;
}
