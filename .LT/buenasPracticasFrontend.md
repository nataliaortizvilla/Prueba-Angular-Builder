# Buenas Prácticas de Frontend Angular 13

**Referencias**

* [Clean Code Javascript (ES)](https://github.com/andersontr15/clean-code-javascript-es)
* [Arquitectura Evolución Frontend Angular](https://codesa1.sharepoint.com/:w:/r/sites/EVD/_layouts/15/Doc.aspx?sourcedoc=%7BECAA22FF-62E6-429D-B0B3-380828DE0C51%7D&file=Arquitectura%20Evoluci%C3%B3n%20Frontend%20Angular.docx&action=default&mobileredirect=true)
* [IDE Frontend Visual Studio Code](https://codesa1.sharepoint.com/:w:/r/sites/EVD/_layouts/15/Doc.aspx?sourcedoc=%7BC68375AA-A2AC-4C06-9A64-A5BE4E83CE09%7D&file=IDE%20Frontend%20Visual%20Studio%20Code.docx&action=default&mobileredirect=true)
* [Estándar Estructura Base - Frontend Angular](https://codesa1.sharepoint.com/:p:/r/sites/EVD/_layouts/15/Doc.aspx?sourcedoc=%7BB9506AC1-0D8F-46E0-A7CA-BDFA93F95FD6%7D&file=Est%C3%A1ndar%20Estructura%20Base%20-%20Frontend%20Angular.pptx&action=edit&mobileredirect=true)

## 1. Usar VSCode

Visual Studio Code es el IDE recomendado por su integración con extensiones clave para Angular, soporte de TypeScript y facilidad de configuración.

## 2. Documentar con la estructura /\*\* \*/ para visualizar la doc desde cualquier lugar en vscode con hover

**Extensión recomendada:** [Document This](https://marketplace.visualstudio.com/items?itemName=joelday.docthis)

![Document This Logo](https://raw.githubusercontent.com/joelday/vscode-docthis/master/images/icon.png)

**Código correcto:**

```typescript
/**
 * Obtiene los items disponibles.
 * @returns Lista de items
 */
getItems(): Observable<Item[]> {
  return this.http.get<Item[]>(this.apiUrl);
}
```

**Código incorrecto:**

```typescript
//
// Obtiene los items disponibles.
// @returns Lista de items
//
getItems() {
  return this.http.get(this.apiUrl);
}
```

**Por qué:** La documentación mejora la mantenibilidad, facilita autocompletado e integración con la extensión.

## 3. Uso ESLint && Prettier

**Extensiones recomendadas:**

* [ESLint](https://marketplace.visualstudio.com/items?itemName=dbaeumer.vscode-eslint)

* [Prettier](https://marketplace.visualstudio.com/items?itemName=esbenp.prettier-vscode)


**Por qué:** ESLint detecta errores y malas prácticas; Prettier estandariza el formato de código, mejorando legibilidad y evitando discusiones de estilo.

## 4. Priorizar definición de tipos en lugar de any

**Código correcto:**

```typescript
getItems(): Observable<Item[]> {
  return this.http.get<Item[]>(this.apiUrl);
}
```

**Código incorrecto:**

```typescript
getItems(): Observable<any> {
  return this.http.get(this.apiUrl);
}
```

**Por qué:** Usar tipos explícitos mejora autocompletado, validación y seguridad de tipo en tiempo de compilación. Evitar `any` reduce errores en producción.

## 5. Uso de Enum, Constantes 


```typescript
enum Status {
  Active = 'ACTIVE',
  Inactive = 'INACTIVE',
}

const STATUS {
  Active = 'ACTIVE',
  Inactive = 'INACTIVE',
};

```

## 6. Record con type o con Enum

**Por qué:** Enum y Record proveen autocompletado, validación de claves y reducen riesgo de errores por "magic strings".


#### Type

```typescript
type Role = 'ADMIN' | 'USER' | 'GUEST';


const permissionsByRole: Record<Role, string[]> = {
  ADMIN: ['create', 'edit', 'delete'],
  USER: ['edit'],
  GUEST: [],
};
```

#### Enum

```typescript
enum Language {
  ES = 'es',
  EN = 'en',
}

const languageLabels: Record<Language, string> = {
  [Language.ES]: 'Español',
  [Language.EN]: 'English',
};

```

## 7. Evitar uso de Magic String y Magic Number

**Código correcto:**

```typescript
//String
const ESTADO_ACTIVO = 'ACTIVO';

if (usuario.estado === ESTADO_ACTIVO) {
  // ...
}

//Number
const NUMERO_INICIAL =1;
if (usuario.numeroInicial === NUMERO_INICIAL) {
  // ...
}
```

**Código incorrecto:**

```typescript
if (usuario.estado === 'ACTIVO') {
  // ...
}

if (usuario.numeroInicial === 1) {
  // ...
}
```

**Por qué:** Extraer los valores en constantes mejora el mantenimiento y evita errores por valores "mágicos" repetidos.

## 8. Formularios reactivos en lugar de ngModel

**Código correcto:**

```typescript
// TS
form = this.fb.group({
  name: ['', Validators.required],
});
```

```html
<!-- HTML -->
<form [formGroup]="form">
  <input formControlName="name" />
</form>
```

**Código incorrecto:**

```html
<form>
  <input [(ngModel)]="name" name="name" required />
</form>
```

**Por qué:** Los formularios reactivos son más escalables, fáciles de testear, mejor integrados con validaciones personalizadas y seguimiento del estado.

## 9. Uso sf-error si no se usa campos de lib-shared

**Por qué:** `sf-error` centraliza estilos y mensajes de error, mantiene consistencia visual y facilita la internacionalización.

**Código correcto:**

```html
<input formControlName="name" />
<sf-error [input]="form.get('name')" [form]="form">></sf-error>
```

**Código incorrecto:**

```html
<input formControlName="email" />
<div *ngIf="form.get('email')?.invalid">Email inválido</div>
```

## 10. Validadores personalizados en formularios reactivos (devuelven una key que agregará a los i18n)

**Código correcto:**

**Por qué:** Los validadores personalizados permiten reglas de negocio reutilizables y devuelven claves amigables para mensajes internacionalizados.


```typescript


form = this.fb.group({
  email: ['', [Validators.required, this.validadorNoNumeral]],
});

  /** Validador sincrono para verifcar que el control del formulario reactivo no contenga # */
  validadorNoNumeral(control: FormControl) {
    if (control.value) {
      if (control.value.includes('#')) {
        return { noNumeral: true }; // agg en i18n FORM_ERRORS.noNumeral
      }
    }
    return null; // No hay error
  }
```

```html
  <sf-input-text
    formControlName="email"
    label="{{ 'RECARGAS_PREPAGO.txtemail' | translate }}"
    placeholder="{{ '' }} {{ 'RECARGAS_PREPAGO.txtemail' | translate }}"
    [maxlength]="6"
  ></sf-input-text>
```

## 11. Eliminar suscripciones al eliminar el componente con takeUntil, unsubscribe\$ y subject

**Por qué:** Evita memory leaks liberando las suscripciones al destruir el componente. si no se elimina seguirá ejecutándose incluso después de que el componente haya sido eliminado, causando fugas de memoria y posibles errores

**Código correcto:**

```typescript
private unsubscribe$ = new Subject<void>();

ngOnInit() {
  this.getItems()
    .pipe(takeUntil(this.unsubscribe$))
    .subscribe(
      (resp)=> console.log(res),
      (e)=>this.alertSvc.exception(e)
      );
}

ngOnDestroy() {
  this.unsubscribe$.next();
  this.unsubscribe$.complete();
}
```

**Código incorrecto:**

```typescript
ngOnInit() {
  this.getItems()
  .subscribe(
      (resp)=> console.log(res),
      (e)=>this.alertSvc.exception(e)
  );;
}
```

## 12. Alert Service

#### (exception => preparado para capturar superflex exception back)


**Código correcto:**

```typescript
this.getItems()
.pipe(takeUntil(this.unsubscribe$))
.subscribe({
  next: () => {},
  error: (err) => this.alertService.exception(err),
});
```

**Código incorrecto:**

```typescript
this.getItems()
.pipe(takeUntil(this.unsubscribe$))
.subscribe({
  next: () => {},
  error: (err) => this.alertService.error(err.error.mensaje),
});
```


####  Mensajes personalizados con i18n

**Código correcto:**

```typescript
this.alertService.error('PATH.keyi18n', true);
this.alertService.succes('PATH.keyi18n', true);
this.alertService.info('PATH.keyi18n', true);

// Translate instant en  lugar del parametro true
this.alertService.error(this.translate.instant('PATH.keyi18n'));
this.alertService.succes(this.translate.instant('PATH.keyi18n'));
this.alertService.info(this.translate.instant('PATH.keyi18n'));

```

**Código incorrecto:**

```typescript
this.alertService.error('Esto es un alert service');
this.alertService.succes('Esto es un alert service');
this.alertService.info('Esto es un alert service');
```

## 13. Translate Service instant y pipe translate

**Por qué:** Permite multilenguaje en tiempo de ejecución y facilita el mantenimiento del contenido textual.

**Código correcto:**

```typescript
const mensageTraducido = this.translate.instant('ITEMS.LOADED');
console.log(mensageTraducido)
```

```html
<p>{{ 'ITEMS.LOADED' | translate }}</p>
```

**Código incorrecto:**

```typescript
const mensageTraducido = 'Items loaded';
console.log(mensageTraducido)
```

```html
<p>Items loaded</p>
```

## 14. Uso valores fijos en key de confirm Dialog

**Por qué:** Se deben usar valores fijos para evitar efectos colaterales al cambiar el idioma

<details><summary>Typescript Click to expand</summary>

```typescript
  import { TranslateService } from '@ngx-translate/core';

	constructor(private translateService: TranslateService)

	alertaGuardar() {
		this.confirmationService.confirm({
			key: 'confirmarCierreSesion',
			icon: 'pi pi-info-circle',// Opcional si se requiere icono
			header: this.translate.instant('MENSAJES.confirmarTransaccion.header'),
			message: this.translate.instant('KEY.customi18n'),
			closeOnEscape: true,
			acceptLabel: this.translate.instant('BOTONES.btnAceptar'),
			rejectLabel: this.translate.instant('BOTONES.btnCancelar'),
			accept: () => {
				//accion si acepta
			},
			reject: () => {
				//accion si rechaza
			},
		});
	}

```
</details>

**Código correcto:**

```html
<p-confirmDialog 
key="confirmarCierreSesion"
rejectButtonStyleClass="p-button-outlined">
</p-confirmDialog>

```

**Código incorrecto:**

<details><summary>Typescript Click to expand</summary>

```typescript
  import { TranslateService } from '@ngx-translate/core';

	constructor(private translateService: TranslateService)

	alertaGuardar() {
		this.confirmationService.confirm({
			key: this.translate.instant('PATH.keyi18n'),
			header: this.translate.instant('MENSAJES.confirmarTransaccion.header'),
			icon: this.translate.instant('MENSAJES.confirmarTransaccion.icon'),// Opcional si se requiere icono
			message: this.translate.instant('KEY.customi18n'),
			closeOnEscape: true,
			acceptLabel: this.translate.instant('BOTONES.btnAceptar'),
			rejectLabel: this.translate.instant('BOTONES.btnCancelar'),
			accept: () => {
				//accion si acepta
			},
			reject: () => {
				//accion si rechaza
			},
		});
	}

```
</details>

```html
<p-confirmDialog 
[key]="PATH.keyi18n | translate"
rejectButtonStyleClass="p-button-outlined">
</p-confirmDialog>

```

## 15. Implementacion de Guard para proteger Rutas

**Código correcto:**

```typescript
//Routing Module
	const routes: Routes = [
    {
      path: 'config-productos',
      component: ConfigProductosChanceComponent,
      canActivate: [RouteGuard],//Verifica token
      canLoad: [UrlAccessGuard],//Verifica acceso a la ruta
      data: {environment}//parametro adicional para UrlAccessGuard
    }
  ]
```

**Código incorrecto:**
```typescript
//Routing Module
	const routes: Routes = [
    {
      path: 'config-productos',
      component: ConfigProductosChanceComponent,
    }
  ]
}
```

**Por qué:** `RouteGuard` y `UrlAccessGuard` Protejen el acceso a las rutas cuando no existe token o el rol no tiene permisos.

## 16. Evitar exceso de creación de componentes

**Por qué:** Un exceso de componentes pequeños e innecesarios complica la navegación y el mantenimiento del código, aumenta la carga cognitiva y degrada el rendimiento por sobrecarga de detectores de cambio.

**Correcto:**

* Crear componentes solo cuando:

  * Se reutilizarán en varias vistas y todas tiene el mismo comportamiento
  * Tienen responsabilidad clara (única)
---

## 17. Uso de === y !== en lugar de == y !=

**Código correcto:**

```typescript
let user={id :123}

if (user.id === 123) {
  console.log('IDs coinciden');
}
```

**Código incorrecto:**
```typescript
let user={id :123}
if (user.id == '123') {
  console.log('IDs coinciden');
}
```

**Por qué:** `===` y `!==` aseguran comparación estricta (tipo y valor), evitando resultados impredecibles.

## 18. Destructuring

**Código correcto:**

```typescript
const { id, name, ...rest } = user;
console.log(id, name); // Acceso directo a propiedades clave
console.log(rest);     // Objeto con las propiedades restantes
```

**Código incorrecto:**

```typescript
const id = user.id;
const name = user.name;

// Extracción manual de propiedades restantes (verbosa y propensa a errores)
const rest: Record<string, any> = {};
for (const key in user) {
  if (key !== 'id' && key !== 'name') {
    rest[key] = user[key];
  }
}

console.log(id, name);
console.log(rest);
```

**Por qué:** Destructuring simplifica el acceso a propiedades y mejora la legibilidad.

## 19. Optional Chaining

**Código correcto:**

```typescript
console.log(user?.address?.city);
```

**Código incorrecto:**

```typescript
console.log(user && user.address && user.address.city);
```

**Por qué:** Optional chaining simplifica la comprobación de existencia de propiedades anidadas, evitando errores.

## 20. Truthy y Falsy values

**Código correcto:**

```typescript
function isEmpty(value: any): boolean {
  if(!value){
    return true;
  }
  return false;
}

```

**Código incorrecto:**

```typescript
function isEmpty(value: any): boolean {
  if (value === '' || value === null || value === undefined || value === false || value === 0) {
    return true;
  }
  return false;
}
```

**Por qué:** Usar la coerción implícita de truthy/falsy simplifica la lógica y mejora la legibilidad.

## 21. Nullish coalescing operator (??) - Logical OR (||):

**Código correcto:**

```typescript
const city = user.address?.city ?? 'Unknown'; //`??` devuelve el valor por defecto solo si el valor de la izquierda es `null` o `undefined`
const city = user.address?.city || 'Unknown'; // `||` devuelve el valor por defecto solo si el valor de la izquierda es falsy `null` `undefined` `false` `0`
```

**Código incorrecto:**

```typescript
let city='';
if(user.address?.city){
  city = user.address?.city ;
}else {
  city = 'Unknown';
}
```
---

## 22. For...of en lugar de for tradicional

**Código correcto:**

```typescript
for (const user of users) {
  for (const item of user.items) {
    console.log(`User: ${user.name}, Item: ${item}`);
  }
}
```

**Código incorrecto:**

```typescript
for (let i = 0; i < users.length; i++) {
  for (let j = 0; j < users[i].items.length; j++) {
    console.log(`User: ${users[i].name}, Item: ${users[i].items[j]}`);
  }
}
```

**Por qué:** `for...of` es más legible, más seguro y evita errores por manipulación incorrecta de índices, especialmente en iteraciones anidadas.

## 23. Programación funcional (Métodos de array)

```ts
// Métodos comunes
[1, 2, 3].push(4)            // [1,2,3,4]
[1, 2, 3].pop()              // [1,2]
[1, 2, 3].shift()            // [2,3]
[1, 2, 3].unshift(0)         // [0,1,2,3]

['a', 'b'].concat('c')       // ['a','b','c']
['a', 'b', 'c'].join('-')    // a-b-c
['a', 'b', 'c'].slice(1)     // ['b','c']
['a', 'b', 'c'].indexOf('b') // 1
['a', 'b', 'c'].includes('c')// true

// Métodos de búsqueda y transformación
[3, 5, 6, 8].find(n => n % 2 === 0)            // 6
[2, 4, 3, 5].findIndex(n => n % 2 !== 0)       // 2
[3, 4, 8, 6].map(n => n * 2)                   // [6,8,16,12]
[1, 4, 7, 8].filter(n => n % 2 === 0)          // [4,8]
[2, 4, 3, 7].reduce((acc, cur) => acc + cur)   // 16
[2, 3, 4, 5].every(x => x < 6)                 // true
[3, 5, 6, 8].some(n => n > 6)                  // true
[1, 2, 3, 4].reverse()                         // [4,3,2,1]
[3, 5, 7, 8].at(-2)                            // 7


[1, 2, 3].fill(0)                              // [0,0,0]
[1, 2, [3, 4]].flat()                          // [1,2,3,4]
[1, 2, 3, 4].flatMap(n => [n, n * 2])          // [1,2,2,4,3,6,4,8]
Array.from('hello')                            // ['h','e','l','l','o']
Array.of(7, 8, 9)                              // [7,8,9]
Array(3).fill(null)                            //[null,null,null]

```


**Código correcto:**

```typescript
const activeUsers = users.filter(user => user.isActive).map(user => user.name);
```

**Código incorrecto:**

```typescript
const activeUsers: string[] = [];
for (const user of users) {
  if (user.isActive) {
    activeUsers.push(user.name);
  }
}
```

**Por qué:** Programación funcional con `.map()`, `.filter()` mejora la legibilidad y reduce la mutación de datos.


## 24. Let y const en lugar de var

**Código correcto:**

```typescript
const maxUsers = 100;
let currentUsers = 0;
```

**Código incorrecto:**

```typescript
var maxUsers = 100;
var currentUsers = 0;
```

**Por qué:** `let` y `const` respetan el scope de bloque y evitan efectos colaterales impredecibles de `var`.

## 25. Funciones con una única responsabilidad

**Código correcto:**

```typescript
function calculateDiscount(price: number, discount: number) {
  return price - discount;
}

function printTotal(total: number) {
  console.log(`Total: ${total}`);
}
```

**Código incorrecto:**

```typescript
function calculateAndPrint(price: number, discount: number) {
  const total = price - discount;
  console.log(`Total: ${total}`);
}
```

**Por qué:** Cada función debe tener una responsabilidad clara para facilitar la prueba, reutilización y mantenimiento.

---

## 26. Eliminar el código duplicado

**Código correcto:**

```typescript
function formatUserName(firstName: string, lastName: string): string {
  return `${firstName} ${lastName}`;
}

const fullName1 = formatUserName('Alice', 'Smith');
const fullName2 = formatUserName('Bob', 'Brown');
```

**Código incorrecto:**

```typescript
const fullName1 = 'Alice' + ' ' + 'Smith';
const fullName2 = 'Bob' + ' ' + 'Brown';
```

**Por qué:** Reutilizar funciones evita la repetición y facilita cambios futuros.

## 27. Early return
**Por qué:** Early return reduce la anidación y mejora la legibilidad.

**Código incorrecto (anidaciones profundas)**

```typescript
function createOrder(user: User, cart: Cart, paymentMethod: PaymentMethod): Order | null {
  if (user) {
    if (user.isActive) {
      if (!cart.isEmpty()) {
        if (paymentMethod.isValid) {
          // Crear la orden
          const order = new Order(user, cart, paymentMethod);
          order.calculateTotals();
          order.reserveStock();
          return order;
        }else{
          console.log('Medio Pago invalido')
        }
      }else{
          console.log('Carro Vacio')
      }
    }else{
          console.log('Usuario Inactivo')
    }
  }else{
      console.log('NO existe usuario')
  }
  return null;
}
```

**Código correcto (refactorizado con early return)**

```typescript
function createOrder(user: User, cart: Cart, paymentMethod: PaymentMethod): Order | null {
  if (!user) {
    console.log('NO existe usuario')
    return null;
  }

  if (!user.isActive) {
    console.log('Usuario Inactivo')
    return null;
  }

  if (cart.isEmpty()) {
    console.log('Carro Vacio')
    return null;
  }

  if (!paymentMethod.isValid) {
    console.log('Medio Pago invalido')
    return null;
  }

  const order = new Order(user, cart, paymentMethod);
  order.calculateTotals();
  order.reserveStock();
  return order;
}
```

**¿Por qué?**

* **Lectura natural** → Valido condiciones y salgo rápido si alguna falla.
* **Código menos anidado** → Menos niveles de sangría → más legible.
* **Foco en la lógica principal** → La creación de la orden queda visible al final.

> **Consejo:** Early return es especialmente útil cuando hay muchas condiciones de validación antes de ejecutar la lógica principal.


## 28. Declaración de Objetos y Arrays con {} y \[]

**Código correcto:**

```typescript
const user = { name: 'Alice', age: 30 };
const numbers = [1, 2, 3];
```

**Código incorrecto:**

```typescript
const user = new Object({ name: 'Alice', age: 30 });
const numbers = new Array(1, 2, 3);
```

**Por qué:** Sintaxis literal (`{}` y `[]`) es más corta, clara y evita ambigüedades.

## 29. Default value en parámetros

**Código correcto:**

```typescript
function greet(name = 'Guest') {
  console.log(`Hello, ${name}`);
}

greet(); // "Hello, Guest"
```

**Código incorrecto:**

```typescript
function greet(name?: string) {
  console.log(`Hello, ${name}`);
}
```

**Por qué:** Los valores por defecto en la declaración del parámetro son más claros y evitan operaciones adicionales.

## 30. Usar variables globales, solo si se requiere

**Escenario:** Variables que solo son utilizadas dentro de un método pero son declaradas a nivel de la clase del componente innecesariamente.

**¿Por qué?**

* **Reduce contaminación del contexto de la clase** → Solo existen las propiedades necesarias a nivel global.
* **Mejor mantenibilidad** → Variables locales desaparecen cuando termina la ejecución del método.
* **Evita malentendidos** → Otras personas no pensarán que `totalItems` es usado en más de un método cuando no es así.

> **Consejo:** Si una variable solo se usa en un método, declárala **localmente**. Declara propiedades de clase solo cuando compartes estado entre varios métodos o con la plantilla.

**Código incorrecto:** (variable innecesariamente global)

```typescript
export class ExampleComponent {
  totalItems: number = 0; // Solo se usa en calculate()

  calculate(items: number[]): number {
    this.totalItems = items.length;
    return this.totalItems * 2;
  }
}
```

**Código correcto:** (variable local dentro del método)

```typescript
export class ExampleComponent {

  calculate(items: number[]): number {
    const totalItems = items.length;
    return totalItems * 2;
  }
}
```

## 31. Parseo con constructores de primitivos (Number, String, Boolean) sin uso de `new`

**Código correcto:**

```typescript
const num = Number('123');
const str = String(123);
const bool = Boolean('true');
```

**Código incorrecto:**

```typescript
const num = new Number('123');
const str = new String(123);
const bool = new Boolean('true');
```

**Por qué:** Invocar constructores como funciones (sin `new`) produce valores primitivos, no objetos wrapper que pueden causar errores sutiles.

## 32. Combinación constructores de primitivos con programación funcional

**Código correcto:**

```typescript
const values = ['1', '2', '3'];
const numbers = values.map(Number); // [1, 2, 3]
const stringValues = [1, 2, 3].map(String);// ['1', '2', '3']
const filter =['',null,3,undefined,7].filter(Boolean);// // [3,7] 
```

**Código incorrecto:**

```typescript
const numbers = values.map(str => parseInt(str));
```
**Por qué:** 
Usar constructores primitivos directamente como callback simplifica la expresión y es más legible.




