import sqlite3,json,random,shutil,sys
random.seed(7)
db=sys.argv[1]
c=sqlite3.connect(db)
c.execute('PRAGMA foreign_keys=OFF')
for t in ['student_observation','payment_charge','discount','charge','student_document','student_activity','student_category','notification_recipient','notification_fact','payment','student','activity','activity_type','discount_type','category','observation','radar','tutor','employee']:
    c.execute(f'delete from "{t}"'); c.execute('delete from sqlite_sequence where name=?',(t,))
def ins(t,**k):
    cur=c.execute(f'insert into "{t}" ({",".join(chr(34)+x+chr(34) for x in k)}) values ({",".join("?"*len(k))})',list(k.values())); return cur.lastrowid
c.execute("update school set description='Academia Aurora', logo='logo.png'")
c.execute("update user set name='Laura Treviño', developer=0")
cats={n:ins('category',type=n) for n in ['Infantil','Juvenil','Avanzados','Adultos']}
men=ins('activity_type',key='Mensualidad',recurrent=1,surchargeAmount=100,rule='FREQ=MONTHLY;INTERVAL=1',format='MMM y',lock=1)
tor=ins('activity_type',key='Concurso',recurrent=0,surchargeAmount=100,rule=None,format='d MMM',lock=1)
for k,ty,v in [('Beca 50%','percentage',50),('Hermanos 20%','percentage',20),('Pronto pago $50','amount',50)]: ins('discount_type',key=k,type=ty,value=v)
for d in ['Buena actitud en clase','Llega puntual y con ganas','Gran capacidad de liderazgo','Mejorar la postura','Debe practicar en casa','Destaca en el trabajo en equipo','Muestra compromiso y disciplina']: ins('observation',description=d)
T=[('speed','Técnica'),('dribble','Comprensión'),('shoot','Concentración'),('stamina','Constancia'),('defense','Creatividad'),('pass','Participación')]
S=[('communication','Comunicación'),('leadership','Liderazgo'),('responsibility','Responsabilidad'),('teamwork','Equipo'),('focus','Enfoque')]
ins('radar',key='technical',description='Habilidades',lock=1,items=json.dumps([dict(key=k,description=d,value=50) for k,d in T]))
ins('radar',key='soft',description='Actitud',lock=1,items=json.dumps([dict(key=k,description=d,value=50) for k,d in S]))
tut={}
def tutor(n):
    if n not in tut: tut[n]=ins('tutor',name=n)
    return tut[n]
price={'Infantil':600,'Juvenil':550,'Avanzados':500,'Adultos':400}
act={}
for k,cid in cats.items():
    code='CLA'+k[:4].upper()
    act[k,'nov']=ins('activity',code=code,categoryId=cid,typeId=men,description='Clases',startDate='2026-11-01 12:00:00.000',endDate='2026-11-30 23:00:00.000',gracePeriod='15d',price=price[k])
    act[k,'dic']=ins('activity',code=code,categoryId=cid,typeId=men,description='Clases',startDate='2026-12-01 12:00:00.000',endDate='2026-12-31 23:00:00.000',gracePeriod='15d',price=price[k])
    if k!='Adultos': act[k,'copa']=ins('activity',code='MUE'+k[:3].upper(),categoryId=cid,typeId=tor,description='Concurso de invierno',startDate='2026-12-29 15:00:00.000',endDate='2026-12-30 23:00:00.000',gracePeriod='15d',price=350)
# nombre, cat, estado: ok | dic(debe dic+recargo) | nodic(nov+dic) | parcial | copa
A=[('Diego Ramírez Ochoa','Infantil','dic'),('Mateo Hernández Ruiz','Infantil','ok'),('Emiliano Cantú Leal','Infantil','ok'),('Iker Montemayor Garza','Infantil','ok'),('Ángel Cavazos Peña','Infantil','copa'),('Gael Martínez Solís','Infantil','ok'),('Leonardo Salinas Vega','Infantil','dic'),('Bruno Villarreal Cruz','Infantil','ok'),
('Santiago Garza Treviño','Juvenil','dic'),('Sebastián Lozano Ríos','Juvenil','nodic'),('Valentina Soto Marín','Juvenil','ok'),('Tomás Elizondo Flores','Juvenil','ok'),('Maximiliano Reyna Díaz','Juvenil','copa'),('Regina León Fuentes','Juvenil','ok'),
('Nicolás Guerra Tamez','Avanzados','ok'),('Renata Garza Treviño','Avanzados','dic'),('Andrés Zambrano Mier','Avanzados','ok'),('Julián Ortega Campos','Avanzados','ok'),
('Rodrigo Balderas Luna','Adultos','ok'),('Damián Cárdenas Silva','Adultos','nodic')]
def ts(m,d,h=17): return f'2026-{m:02d}-{d:02d} {h:02d}:{random.randint(0,59):02d}:00.000'
for i,(n,k,st) in enumerate(A):
    r={'technical':{a:random.randrange(45,95,5) for a,_ in T},'soft':{a:random.randrange(55,95,5) for a,_ in S}}
    if n.startswith('Mateo'): r['technical']=dict(speed=70,dribble=75,shoot=65,stamina=60,defense=45,**{'pass':70})
    if n.startswith('Emiliano'): r['technical']=dict(speed=60,dribble=50,shoot=55,stamina=85,defense=90,**{'pass':75})
    ap=n.split()[1]
    sid=ins('student',name=n,nick='',birthdate=f'{dict(Infantil=2016,Juvenil=2012,Avanzados=2009,Adultos=1998)[k]}-{random.randint(1,12):02d}-{random.randint(1,28):02d} 12:00:00.000',debt=0,technical=None,radars=json.dumps(r),wantsNotifications=1,phone='81 0000 0000',tutorId=tutor('Familia '+' '.join(n.split()[1:])))
    ins('student_category',studentId=sid,categoryId=cats[k])
    debt=0
    def enroll(mon,chargeday,paid,sur=False,price_=None):
        global debt
        a=act[k,mon]; p=price_ or (350 if mon=='copa' else price[k])
        rem=p if not paid else 0
        d=rem+(100 if sur else 0)
        sa=ins('student_activity',studentId=sid,activityId=a,inscriptionDate=chargeday,unsubscribed=0,debt=d,surchargeApplied=int(sur))
        due={'nov':'2026-11-16 12:00:00.000','dic':'2026-12-16 12:00:00.000','copa':'2027-01-13 15:00:00.000'}[mon]
        ch=ins('charge',studentActivityId=sa,studentId=sid,concept='Inscripción',chargeDate=chargeday,dueDate=due,amountToBePaid=p,amountRemaining=rem,activityId=a,surchargeApplied=int(sur))
        if sur: ins('charge',studentActivityId=sa,studentId=sid,concept='Recargo',chargeDate=due,dueDate=None,amountToBePaid=100,amountRemaining=100,activityId=a,surchargeApplied=0,parentChargeId=ch)
        if paid:
            pm=ins('payment',studentId=sid,amount=p,paymentDate=paid,voucher='.')
            ins('payment_charge',amount=p,amountRemained=p,activityId=a,paymentId=pm,collectionId=ch)
        return d
    debt+=enroll('nov','2026-11-01 12:00:00.000',None if st=='nodic' else ts(11,random.choice([3,5,6,9,10,12,13])),sur=st=='nodic')
    debt+=enroll('dic','2026-12-01 12:00:00.000',None if st in('dic','nodic') else ts(12,random.choice([2,3,4,7,8,10,11,14])),sur=st in('dic','nodic'))
    if k!='Adultos' and i%2==0 or st=='copa': debt+=enroll('copa','2026-12-18 12:00:00.000',None if st=='copa' else ts(12,random.choice([18,19,21,22])))
    c.execute('update student set debt=? where id=?',(debt,sid))
    for o in random.sample(['Buena actitud en clase','Llega puntual y con ganas','Destaca en el trabajo en equipo','Debe practicar en casa'],random.randint(0,3)): ins('student_observation',studentId=sid,observation=o,activityId=act[k,'dic'],createdAt=ts(12,random.randint(2,20)))
c.execute("""update student set technical=? where name like 'Mateo%'""",(json.dumps(dict(observations='',strengths='',weaknesses='')),))
c.execute("delete from student_observation where studentId=2")
for o,d in [('Buena actitud en clase',4),('Gran capacidad de liderazgo',11),('Mejorar la postura',18)]: ins('student_observation',studentId=2,observation=o,activityId=act['Infantil','dic'],createdAt=f'2026-12-{d:02d} 18:00:00.000')
c.commit()
print(c.execute('select id,name,debt from student order by debt desc limit 9').fetchall())
