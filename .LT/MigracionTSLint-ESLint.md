## 1. Migración TSLint a ESLint

    Se debe realizar es migración debido a que TSLint, quedo obsoleto desde diciembre de 2020 y la recomendación es migrar a ESLint

1.1 Instalar dependencias de desarrollo necesarias para la migración o uso de ESLint, en la validación seleccionamos Y

```bash
		ng add @angular-eslint/schematics@13.2.1 //usar esta opcion para evitar errores
		ng add @angular-eslint/schematics
```


1.2 Cambia toda la configuración del proyecto angular desde TSLint a ESLint, se debe modificar el nombre en el comando
	
```bash
		npm i -D tslint-to-eslint-config@2.4.0
		ng g @angular-eslint/schematics:convert-tslint-to-eslint
		ng g @angular-eslint/schematics:convert-tslint-to-eslint nombre-proyecto-angular //nesecrio cuando hay multiples proeyctos

```

En este punto solicita 2 validaciones, la primera responde Y y a la segunda N, depues de ejecutar este comando 
se instalana algunas dependencias, automaticamente  se modifican los archivos que contenian tslint a eslint y se 
crea el archivo de configuración de eslint en la raiz del proyecto
	
1.3 Verificar la version de Typescript del proyecto en el package.json, que no se haya modificado, de ser asi devolverla a la 		versión que tenia anteriormente, de no hacerlo genera error al montar el servidor.
	
## 2. Configuración del proyecto Airbnb base y se agrega el soporte typescript al proyecto de airbnb

```bash
	npm info "eslint-config-airbnb-base@latest" peerDependencies
	npm install -D eslint-config-airbnb-typescript
```


2.1 En el archivo (eslintrc), agregamos los valores del extends, plugins y rules

```json
		"extends": [
		 "eslint:recommended",
                "airbnb-base",
                "airbnb-typescript/base",
                "prettier",
                "plugin:@typescript-eslint/eslint-recommended",
                "plugin:@typescript-eslint/recommended",
                "plugin:prettier/recommended",
                
                "plugin:@angular-eslint/ng-cli-compat",
                "plugin:@angular-eslint/ng-cli-compat--formatting-add-on",
                "plugin:@angular-eslint/template/process-inline-templates"
		]
		
		"plugins": ["prettier"],
		
	  "rules": {
			"prettier/prettier": "warn",
			"import/no-unresolved": "off",
			"import/prefer-default-export": "off",
			"sort-imports": "off",
			"lines-between-class-members": "off",
			"@typescript-eslint/lines-between-class-members": ["off", "always", { "exceptAfterSingleLine": true }],
			"no-plusplus": "warn",
			"prefer-template": "warn",
			"no-empty-function": "off",
			"@typescript-eslint/no-empty-function": ["warn"],
			"import/order": "warn",
			"no-useless-constructor": "off",
			"no-lonely-if": "warn",
			"prefer-const": "warn",
			"class-methods-use-this": "off",
			"no-restricted-syntax": ["error", "LabeledStatement", "WithStatement"],
			"dot-notation": "off",
			"@typescript-eslint/dot-notation": "off"
      }
```

2.2 instalar el plugin para que reconozca el airbnb base

```bash
npm install eslint-plugin-import --save-dev
```

## 3. Intalar Prettier y su configuración

```bash
	npm install -D eslint-config-prettier
	npm install -D eslint-plugin-prettier prettier
```

3.1 Se debe crear el archivo (.prettierrc) y se agrega el siguiente contenido.

```json
	{
	  "singleQuote": true,
	  "tabWidth": 2,
	  "semi": true,
	  "trailingComma": "all",
	  "printWidth": 120
	}
```


## 4. COnfiguración de VS Code

* 4.1 Instalar la extension prettier y eslint en el vscode.

* 4.2 Configurar el archivo settings.json del VS Code con los valores

Ruta para ingresar al archivo (Piñon inferior izqdo ⚙️ / settings / segundo icono en lado sup-derecho (archivo con flecha))

```json
	
	"editor.formatOnSave": true,
			"editor.tabSize": 2,
			"files.eol": "\n",
			"editor.defaultFormatter": "esbenp.prettier-vscode",
			"prettier.requireConfig": true,
			"[javascript]": {
				"editor.defaultFormatter": "esbenp.prettier-vscode",
				"editor.codeActionsOnSave": {
				  "source.fixAll.eslint": true
				},
				"editor.formatOnSave": false
			},
			"[typescript]": {
				"editor.defaultFormatter": "esbenp.prettier-vscode",
				"editor.codeActionsOnSave": {
				  "source.fixAll.eslint": true
				},
				"editor.formatOnSave": true
			},
			"[json]": {
				"editor.defaultFormatter": "esbenp.prettier-vscode",
				"editor.codeActionsOnSave": {
				  "source.fixAll.eslint": true
				},
				"editor.formatOnSave": true
			},
			"editor.formatOnPaste": true
```

## 5 Eslint && Prettier (.TS)

Verificar las extensiones en VSCode

* Verificar los errores pasando el linter
```sh
  ng lint
```
```sh
  npm run lint //opcion 2
```

#### 5.1 Autofix eslint 
* Corregir errores con autofix
```sh
  ng lint --fix
```
```sh
  npm run lint --fix //opcion 2
```
* Validar errores resueltos con el autofix y hacer commit, (validar que los ajustes que realice el autofix, no afecte el comportamiento actual del proyecto)
* Corregir manualmente errores y warnings que no se puedieron resolver con autofix

## 6. Husky (GIT) Opcional

Para instalar e inicializar husky se ejecuta el sigte comando

```sh
npx husky-init && npm install # Comando instacion e iniciación
```
Despues de inicializado Husky se genera el archivo `pre-commit.sh` en este archivo se agrega los comandos a ejecutar antes de hacer el commit para este caso lo sigte

```sh
ng lint
npm run build-superflex
```

* https://github.com/angular-eslint/angular-eslint/blob/main/docs/MIGRATING_FROM_TSLINT.md ✅
* https://airbnb.io/javascript/
* https://medium.com/totvsdevelopers/migrando-um-projeto-angular-com-tslint-para-o-eslint-d572e19786c1
* https://fjmduran.com/blog/migrar-tslint-eslint-angular
* https://gist.github.com/bezael/5086db4bf7fd4655969a8da4e5ec1ab8
* https://www.youtube.com/watch?v=lhyRnvbX7Jc
* https://github.com/angular-eslint/angular-eslint#readme

