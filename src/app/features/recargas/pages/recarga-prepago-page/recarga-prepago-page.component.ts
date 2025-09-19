import { environment } from './../../../../../environments/environment';
import { Component, EventEmitter, Inject, Input, OnInit, Output } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ImpresionService, IMPRESION_SERVICE } from '@core/interfaces/impresion/impresion.interface';
import { TransaccionesService, TRANSACCIONES_SERVICE } from '@core/interfaces/recpaq/transacciones/transacciones.interface';
import { FormErrorsService } from '@core/services/form-errors/form-errors.service';
import { RecargaPrepagoService } from '@core/services/recpaq/recpaq-recarga-prepago/recarga-prepago.service';
import { InfoUsuario } from '@core/interfaces/recpaq/recarga-prepago/info-usuario.interface';
import { Parametros } from '@core/interfaces/recpaq/recarga-prepago/parametros.interface';
import { AlertService } from '@core/services/util/alert.service';
import { valorMatcher } from '@core/validators/valor-matcher.function';
import { RecargaPrepago } from '@core/interfaces/recpaq/recarga-prepago/recarga.interface';
import { ListaRecargaPrepago } from '@core/interfaces/recpaq/recarga-prepago/transaccion.interface';
import { AccesoNativo, ACCESO_NATIVO } from '@core/interfaces/acceso-nativo/acceso-nativo.interface';
import { FORMULARIOS } from 'src/app/config/constants/formularios-.constant';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { TranslateService } from '@ngx-translate/core';
import { DatosTablaItem } from '@core/interfaces/datos-tabla/datos-tabla-item.interface';
import { RifasTombolasService } from '@core/services/rifas-tombolas/rifas-tombolas.service';
import { CurrencyPipe } from '@angular/common';
import { FiltroConsultaAsignada } from '@core/interfaces/papeleria/filtro-consulta-asignada.interface';
import { PapeleriaService } from '@core/services/papeleria/papeleria.service';
import { Tercero } from '@core/interfaces/tercero/tercero.interface';
import { TerceroCarroCompra } from '@superflex/lib-web-carro-compra/lib/interfaces/carro-compra/carro-compra.interface';
import { ApuestasService } from '@core/services/consultas/apuestas.service';
import { CarouselProductoVenta } from '@core/interfaces/carousel-producto-venta/carousel-producto-venta.interface';
import { LibWebCarroCompraService } from '@superflex/lib-web-carro-compra';
import { HttpClient } from '@angular/common/http';
import { CarroComprasService } from '@core/services/carro-compras/carro-compras.service';
import { ModalService } from '@core/services/util/modal.service';
import { ResumenVentaModalComponent } from '@superflex/lib-web-shared-components';
import { modalConfig } from '@core/utils/modalConfig';
import { CabeceraDetalle } from '@core/interfaces/tablas/cabeceraDetalle.interface';
import { LibWebLayoutTemplatesService } from '@superflex/lib-web-layout-templates';


@Component({
	selector: 'app-recarga-prepago-page',
	templateUrl: './recarga-prepago-page.component.html',
	styleUrls: ['./recarga-prepago-page.component.scss']
})
export class RecargaPrepagoPageComponent implements OnInit {

	estaAlertaActiva = false;
  estaEnviado = false;
  encabezadoAlerta = '';
  mensajeAlerta = '';

  regRecargasForm: FormGroup;

  generoForm: FormGroup;

  selectForm: FormGroup;

  consultaForm: FormGroup;

  chipsForm: FormGroup;

  parametros: Parametros;
  infoUsuario: InfoUsuario;
  transaccion: ListaRecargaPrepago;
  recarga: RecargaPrepago;
  esVisibleResumen = false;
  estaCarroActualizado = false;
  idTransaccion = 1;

  sorteos: Sorteo[];

  columnaOcultaModal = '';
  mostrarModalMaestra = false;
  selectedCities: Sorteo[];

  mostrarModalBuscarTercero = false;

  columnas: any[];
  columnasTablaResultadoBusqueda: CabeceraDetalle[];
  modalTiposIncentivo: any;
  listaDisponible: DatosTablaItem;
  filasTablaResultadoBusqueda: DatosTablaItem;
  unsubscribe = new Subject<void>();
  listaUltimoSorteo: any;
  paginator = true;
  lazy = true;
  environment = environment;

  listaNumerosRifa: {
    data: any[];
    totalRecords: number;
  };

  rifasSeleccionadas = [];

  columnasReservarComponent: any[];
  radioSeleccionado: any;

  dataKey = 'id';
  idSeleccionado: any;
  idSeleccionado2: any;
  filaSeleccionada: any;

  terceroForm: FormGroup;
  iniciarModal = false;
  esVisibleModalTercero = true;
  tipoDocumento = 1;
  servicioId = '0002';
  esEditarTercero = false;
  esVisibleNombreTercero = false;

  filtros: FiltroConsultaAsignada = {
    tipoConsulta: 'seleccion',
    numeroPagina: 0,
    registroPorPagina: environment.rowsPerPage,
  };

  numeroPagina: number;
  listaPapeleria: any;
  columnasSelPapeleria: any;
  listaCarro: any;

  iconClass = 'pi pi-plus-circle p-button-rounded p-pr-2';
  colorClass = 'color: red';
  habilitado = false;

  listadoProductos: CarouselProductoVenta[] = [];
  producto: CarouselProductoVenta = {
    id: null,
    nombre: null,
  };

  cantidadItemCarousel = 4;
  openModal = false;

  title = 'Modal Help';
  infoModal = 'Descripcion de modal ';

  // Calendario
  minDate: Date;
  maxDate: Date;
  fechaInicial = '';

  items: any[];
  selectedItem: any;
  filteredItems: any[];

  valueSeleccion: string[];
  /* carroService: LibWebCarroCompraService; */
  unsubscribe$ = new Subject<void>();

  @Input() tercero: TerceroCarroCompra;
  @Output() terceroChange = new EventEmitter<any>();
  @Output() confirmacionCRM = new EventEmitter<boolean>();

  @Output() respuestaTercero = new EventEmitter<any>();
  ciudadesForm: FormGroup;
  ciudades: Ciudad[];

  filteredCountries: any[];
  selectedCountry: any;
  activarLoadingModal: boolean;

  columnasTablaCarrito: CabeceraDetalleTablaCompra[];
  datosTabla: { descripcionProducto: string; valorIva: number; valor: number }[];

  resumenVenta = null;
  esVentaDirecta = false;
  columnasAdminUsuarios: { field: string; header: string; width: string }[];
  listaUsuarios: {
    data: {
      id: number;
      nombres: string;
      apellidos: string;
      estado: string;
      oficina: string;
      cargo: string;
      tipoContrato: string;
    }[];
    totalRecords: number;
  };

  data = [
    {
      id: 1,
      codigo: '01',
      codigoSivical: null,
      sorteoId: null,
      fechaSorteo: null,
      nombre: 'LOTERIA CUNDINAMARCA',
      nombreCorto: 'CUND',
      cifras: null,
      serie: null,
      nombreTipoLoteria: null,
      tipoLoteriaId: null,
      activo: null,
      lunes: null,
      martes: null,
      miercoles: null,
      jueves: null,
      viernes: null,
      sabado: null,
      domingo: null,
      diaSemana: null,
      fechaInicialReverso: null,
      fechaFinalReverso: null,
      numeroPosiciones: null,
      page: 0,
      rowNum: 10,
    },
    {
      id: 16,
      codigo: '22',
      codigoSivical: null,
      sorteoId: null,
      fechaSorteo: null,
      nombre: 'EXTRA DE NAVIDAD',
      nombreCorto: 'EXTN',
      cifras: null,
      serie: null,
      nombreTipoLoteria: null,
      tipoLoteriaId: null,
      activo: null,
      lunes: null,
      martes: null,
      miercoles: null,
      jueves: null,
      viernes: null,
      sabado: null,
      domingo: null,
      diaSemana: null,
      fechaInicialReverso: null,
      fechaFinalReverso: null,
      numeroPosiciones: null,
      page: 0,
      rowNum: 10,
    },
  ];

  datosTableCeldaEdit = {
    data: [
      {
        id: '1000',
        code: 'f230fh0g3',
        name: 'Bamboo Watch',
        description: 'Product Description',
        image: 'bamboo-watch.jpg',
        price: 65,
        category: 'Accessories',
        quantity: 24,
        inventoryStatus: 'INSTOCK',
        rating: 5,
        mostrarInput: true,
      },
      {
        id: '1001',
        code: 'nvklal433',
        name: 'Black Watch',
        description: 'Product Description',
        image: 'black-watch.jpg',
        price: 72,
        category: 'Accessories',
        quantity: 61,
        inventoryStatus: 'INSTOCK',
        rating: 4,
        mostrarInput: false,
      },
      {
        id: '1002',
        code: 'zz21cz3c1',
        name: 'Blue Band',
        description: 'Product Description',
        image: 'blue-band.jpg',
        price: 79,
        category: 'Fitness',
        quantity: 2,
        inventoryStatus: 'LOWSTOCK',
        rating: 3,
      },
    ],
  };
  cabercerasTableCeldaEdit = [
    { field: 'code', header: 'Code', width: '10%' },
    { field: 'name', header: 'Name', width: '10%' },
    { field: 'quantity', header: 'Quantity', width: '10%' },
    { field: 'inventoryStatus', header: 'Inventory Status', width: '10%' },
  ];
  celdasEditables = ['name', 'quantity'];

  // Selector: sf-table-filtro-cabecera
  encabezadosTablaGeneral: object[];
  registrosTablaGeneral: object[];
  // -------------------------------------------------

  encabezadosTablaBtn: object[];
  registrosTablaBtn: object[];
  validacionesElementos: object;

  // -------------------------------------------------
  encabezadosTablaPosicion: object[];
  registrosTablaPosicion: object[];
  // -------------------------------------------------
  encabezadosTablaCheckbox: object[];
  registrosTablaCheckbox: object[];
  validacionesElementosCheckbox: object;
  // -------------------------------------------------
  encabezadosTablaCamposTexto: object[];
  registrosTablaCamposTexto: object[];
  validacionesElementosCamposTexto: object;
  // /--------------------------------------------------/

  get identificacion(): AbstractControl {
    return this.regRecargasForm.get(FORMULARIOS.identificacion);
  }

  get nombre(): AbstractControl {
    return this.regRecargasForm.get(FORMULARIOS.nombreCompleto);
  }

  get valor(): AbstractControl {
    return this.regRecargasForm.get(FORMULARIOS.valor);
  }

  get confValor(): AbstractControl {
    return this.regRecargasForm.get(FORMULARIOS.confirmarValor);
  }

  constructor(
    private formBuilder: FormBuilder,
    public formErrorsService: FormErrorsService,
    private carroService: LibWebCarroCompraService,
    private carroTableService: CarroComprasService,
    private recargaPrepagoService: RecargaPrepagoService,
    private alertService: AlertService,
    @Inject(ACCESO_NATIVO) private trayIconService: AccesoNativo,
    private rifaTombolaService: RifasTombolasService,
    private translate: TranslateService,
    private papeleriaService: PapeleriaService,
    private apuestaService: ApuestasService,
    private http: HttpClient,
    private modalService: ModalService,
    private layoutService: LibWebLayoutTemplatesService,
  ) {
    /* this.cargarCarroService(); */

    this.crearFormulario();
    this.obtenerParametros();
  }

  /* cargarCarroService(): void {
      this.carroService = this.injector.get<LibWebCarroCompraService>(LibWebCarroCompraService);
  } */

  ngOnInit(): void {
    this.inicializarDtos();
    this.cargarTransaccionEditable();
    this.getDatosMaestraEjemplo();
    this.cargarDatos();
    this.obtenerCabecerasDetalleTablaPrueba();
    this.obtenerParametrosTablaPrueba();
    this.obtenerCabecerasTablaResultadoBusqueda();
    this.obtenerParametrosTablaResultadoBusqueda();
    this.obtenerParametros();
    this.obtenerCabecerasDetalle();
    this.inicializarObjetoListaNumerosRifa();
    this.obtenerCabecerasDetalleSelPapeleria();
    this.listarPapeleria();
    this.listadoProductos = this.apuestaService.obtenerListaProductos();
    //this.enviarResumenVenta();
  }

  inicializarDtos(): void {
    this.recarga = { identificacion: '', infoUsuario: null, nombreCompleto: '', valor: null, valorConfirmacion: null };

    // /-----------Tabla General con Filtros--------------/
    // Selector: sf-table-filtro-cabecera

    this.encabezadosTablaGeneral = [
      {
        tituloEncabezado: 'Usuario',
        filtroCampoTextoUtilizar: 'S',
        enlacePropiedadRegistro: 'usuario',
        tipoElementoUtilizar: 'msg',
      },
      {
        tituloEncabezado: 'Loteria',
        filtroCampoTextoUtilizar: 'S',
        enlacePropiedadRegistro: 'loteria',
        tipoElementoUtilizar: 'msg',
      },
      {
        tituloEncabezado: 'Estado',
        filtroCampoTextoUtilizar: 'S',
        enlacePropiedadRegistro: 'estado',
        tipoElementoUtilizar: 'msg',
      },
    ];

    this.registrosTablaGeneral = [
      {
        usuario: 11111,
        loteria: 'Cauca',
        estado: 'A',
      },
      {
        usuario: 222222,
        loteria: 'Valle',
        estado: 'R',
      },
      {
        usuario: 333333,
        loteria: 'Antioquia',
        estado: 'P',
      },
      {
        usuario: 11111,
        loteria: 'Cauca',
        estado: 'A',
      },
      {
        usuario: 333333,
        loteria: 'Antioquia',
        estado: 'P',
      },
      {
        usuario: 11111,
        loteria: 'Cauca',
        estado: 'A',
      },
      {
        usuario: 222222,
        loteria: 'Valle',
        estado: 'R',
      },
      {
        usuario: 333333,
        loteria: 'Antioquia',
        estado: 'P',
      },
      {
        usuario: 333333,
        loteria: 'Antioquia',
        estado: 'P',
      },
    ];

    this.encabezadosTablaBtn = [
      {
        tituloEncabezado: 'Usuario',
        filtroCampoTextoUtilizar: 'S',
        enlacePropiedadRegistro: 'usuario',
        tipoElementoUtilizar: 'msg',
      },
      {
        tituloEncabezado: 'Loteria',
        filtroCampoTextoUtilizar: 'S',
        enlacePropiedadRegistro: 'loteria',
        tipoElementoUtilizar: 'msg',
      },
      {
        tituloEncabezado: 'Estado',
        filtroCampoTextoUtilizar: 'S',
        enlacePropiedadRegistro: 'estado',
        tipoElementoUtilizar: 'msg',
      },
      {
        tituloEncabezado: 'Aprobar',
        tipoElementoUtilizar: 'btn',
        iconoFijo: 'S',
      },
      {
        tituloEncabezado: 'Rechazar',
        tipoElementoUtilizar: 'btn',
        iconoFijo: 'S',
      },
      {
        tituloEncabezado: 'Detalle',
        tipoElementoUtilizar: 'btn',
        iconoFijo: 'S',
      },
    ];

    this.registrosTablaBtn = [
      {
        usuario: 11111,
        loteria: 'Cauca',
        estado: 'A',
      },
      {
        usuario: 11111,
        loteria: 'Cauca',
        estado: 'A',
      },
      {
        usuario: 11111,
        loteria: 'Cauca',
        estado: 'A',
      },
      {
        usuario: 11111,
        loteria: 'Cauca',
        estado: 'A',
      },
      {
        usuario: 222222,
        loteria: 'Valle',
        estado: 'R',
      },
      {
        usuario: 333333,
        loteria: 'Antioquia',
        estado: 'P',
      },
      {
        usuario: 333333,
        loteria: 'Antioquia',
        estado: 'P',
      },
    ];

    this.validacionesElementos = {
      btn: {
        celdaEncabezadoBtnFijo: ['Detalle'],
        enlaceEncabezadoDefineBtnTemporal: ['estado'],
        evaluarValorCeldaEncabezadoBtnTemporal: ['P'],
        iconosFijosBtns: {
          Aprobar: 'pi pi-check-square',
          Rechazar: 'pi pi-times',
          Detalle: 'pi pi-trash',
        },
      },
    };

    this.encabezadosTablaPosicion = [
      {
        tituloEncabezado: 'Usuario',
        filtroCampoTextoUtilizar: 'S',
        enlacePropiedadRegistro: 'usuario',
        tipoElementoUtilizar: 'msg',
      },
      {
        tituloEncabezado: 'Loteria',
        filtroCampoTextoUtilizar: 'S',
        enlacePropiedadRegistro: 'loteria',
        tipoElementoUtilizar: 'msg',
      },
      {
        tituloEncabezado: 'Estado',
        filtroCampoTextoUtilizar: 'S',
        enlacePropiedadRegistro: 'estado',
        tipoElementoUtilizar: 'msg',
      },
    ];

    this.registrosTablaPosicion = [
      {
        usuario: 11111,
        loteria: 'Cauca',
        estado: 'A',
      },
      {
        usuario: 222222,
        loteria: 'Valle',
        estado: 'R',
      },
      {
        usuario: 222222,
        loteria: 'Valle',
        estado: 'R',
      },
      {
        usuario: 222222,
        loteria: 'Valle',
        estado: 'R',
      },
      {
        usuario: 333333,
        loteria: 'Antioquia',
        estado: 'P',
      },
      {
        usuario: 11111,
        loteria: 'Cauca',
        estado: 'A',
      },
      {
        usuario: 222222,
        loteria: 'Valle',
        estado: 'R',
      },
      {
        usuario: 333333,
        loteria: 'Antioquia',
        estado: 'P',
      },
      {
        usuario: 11111,
        loteria: 'Cauca',
        estado: 'A',
      },
      {
        usuario: 222222,
        loteria: 'Valle',
        estado: 'R',
      },
      {
        usuario: 222222,
        loteria: 'Valle',
        estado: 'R',
      },
      {
        usuario: 333333,
        loteria: 'Antioquia',
        estado: 'P',
      },
    ];

    this.encabezadosTablaCheckbox = [
      {
        tituloEncabezado: 'Usuario',
        filtroCampoTextoUtilizar: 'S',
        enlacePropiedadRegistro: 'usuario',
        tipoElementoUtilizar: 'msg',
      },
      {
        tituloEncabezado: 'Loteria',
        filtroCampoTextoUtilizar: 'S',
        enlacePropiedadRegistro: 'loteria',
        tipoElementoUtilizar: 'msg',
      },
      {
        tituloEncabezado: 'Estado',
        filtroCampoTextoUtilizar: 'S',
        enlacePropiedadRegistro: 'estado',
        tipoElementoUtilizar: 'msg',
      },
      {
        tituloEncabezado: 'Activar',
        enlacePropiedadRegistro: 'activar',
        tipoElementoUtilizar: 'checkbox',
      },
    ];

    this.registrosTablaCheckbox = [
      {
        usuario: 11111,
        loteria: 'Cauca',
        estado: 'A',
      },
      {
        usuario: 222222,
        loteria: 'Valle',
        estado: 'R',
      },
      {
        usuario: 222222,
        loteria: 'Valle',
        estado: 'R',
      },
      {
        usuario: 222222,
        loteria: 'Valle',
        estado: 'R',
      },
      {
        usuario: 222222,
        loteria: 'Valle',
        estado: 'R',
      },
      {
        usuario: 333333,
        loteria: 'Antioquia',
        estado: 'P',
      },
      {
        usuario: 333333,
        loteria: 'Antioquia',
        estado: 'P',
      },
      {
        usuario: 333333,
        loteria: 'Antioquia',
        estado: 'P',
      },
    ];

    this.validacionesElementosCheckbox = {
      checkbox: {
        emiteEvento: 'S',
      },
    };

    this.encabezadosTablaCamposTexto = [
      {
        tituloEncabezado: 'Usuario',
        filtroCampoTextoUtilizar: 'S',
        enlacePropiedadRegistro: 'usuario',
        tipoElementoUtilizar: 'msg',
      },
      {
        tituloEncabezado: 'Loteria',
        enlacePropiedadRegistro: 'loteria',
        tipoElementoUtilizar: 'campo',
      },
      {
        tituloEncabezado: 'Estado',
        enlacePropiedadRegistro: 'estado',
        tipoElementoUtilizar: 'campo',
      },
      {
        tituloEncabezado: 'Configurar',
        tipoElementoUtilizar: 'btn',
        iconoFijo: 'N',
      },
      {
        tituloEncabezado: 'Activar',
        enlacePropiedadRegistro: 'activar',
        tipoElementoUtilizar: 'checkbox',
      },
    ];

    this.registrosTablaCamposTexto = [
      {
        usuario: 11111,
        loteria: 'Cauca',
        estado: 'B',
      },
      {
        usuario: 222222,
        loteria: 'Valle',
        estado: 'D',
      },
      {
        usuario: 333333,
        loteria: 'Antioquia',
        estado: 'B',
      },
      {
        usuario: 11111,
        loteria: 'Cauca',
        estado: 'B',
      },
      {
        usuario: 222222,
        loteria: 'Valle',
        estado: 'D',
      },
      {
        usuario: 222222,
        loteria: 'Valle',
        estado: 'D',
      },
      {
        usuario: 222222,
        loteria: 'Valle',
        estado: 'D',
      },
      {
        usuario: 222222,
        loteria: 'Valle',
        estado: 'D',
      },
      {
        usuario: 333333,
        loteria: 'Antioquia',
        estado: 'B',
      },
      {
        usuario: 11111,
        loteria: 'Cauca',
        estado: 'B',
      },
      {
        usuario: 222222,
        loteria: 'Valle',
        estado: 'D',
      },
      {
        usuario: 333333,
        loteria: 'Antioquia',
        estado: 'B',
      },
      {
        usuario: 11111,
        loteria: 'Cauca',
        estado: 'B',
      },
      {
        usuario: 222222,
        loteria: 'Valle',
        estado: 'D',
      },
      {
        usuario: 333333,
        loteria: 'Antioquia',
        estado: 'B',
      },
      {
        usuario: 11111,
        loteria: 'Cauca',
        estado: 'B',
      },
      {
        usuario: 222222,
        loteria: 'Valle',
        estado: 'D',
      },
      {
        usuario: 333333,
        loteria: 'Antioquia',
        estado: 'B',
      },
      {
        usuario: 11111,
        loteria: 'Cauca',
        estado: 'B',
      },
      {
        usuario: 222222,
        loteria: 'Valle',
        estado: 'D',
      },
      {
        usuario: 333333,
        loteria: 'Antioquia',
        estado: 'B',
      },
    ];

    this.validacionesElementosCamposTexto = {
      btn: {
        celdaEncabezadoBtnFijo: ['Configurar'],
        enlaceEncabezadoDefineIconoTemporal: 'estado',
        iconosBtnsVariable: {
          D: 'pi pi-history',
          B: 'pi pi-at',
        },
      },
      // TODO: esta fucionalidad sigue en desarrollo.
      camposTexto: {},
      checkbox: {
        emiteEvento: 'N',
      },
    };
    // /--------------------------------------------------/
  }

  evento(event) {
    console.log('listado', event);
  }
  cargarDatos(): void {
    this.sorteos = [
      { fechaSorteo: '01/01/2022', id: '1' },
      { fechaSorteo: '01/02/2022', id: '2' },
      { fechaSorteo: '01/03/2022', id: '3' },
      { fechaSorteo: '01/04/2022', id: '4' },
      { fechaSorteo: '01/05/2022', id: '5' },
    ];

    this.getCountries().then((countries) => {
      this.ciudades = countries;
    });

    this.cargarCabecerasLista();

    this.datosTabla = [
      { descripcionProducto: 'ApuestaChance', valorIva: 224, valor: 1400 },
      { descripcionProducto: 'ApuestaChance', valorIva: 424, valor: 2400 },
    ];

    this.listaCarro = {
      data: this.datosTabla,
      totalRecords: 1 * environment.rowsPerPage,
      isFirst: true,
    };
  }

  cargarCabecerasLista(): void {
    this.carroTableService
      .obtenerCabecerasDetalle()
      .pipe(takeUntil(this.unsubscribe$))
      .subscribe((cabeceras) => {
        this.columnasTablaCarrito = cabeceras;
      });
  }

  inicializarObjetoListaNumerosRifa(): void {
    this.listaNumerosRifa = {
      data: [''],
      totalRecords: 0,
    };
  }

  crearFormulario(): void {
    this.regRecargasForm = this.formBuilder.group(
      {
        identificacion: [
          '',
          [
            Validators.required,
            Validators.pattern(this.obtenerValidacionNumerica()),
            Validators.min(1),
            Validators.minLength(5),
            Validators.maxLength(15),
          ],
        ],
        nombreCompleto: [{ value: '', disabled: true }, Validators.required],
        valor: ['', [Validators.required, Validators.min(1)]],
        confValor: ['', [Validators.required, Validators.min(1)]],
      },
      { validators: valorMatcher },
    );

    this.selectForm = this.formBuilder.group({
      valor: [''],
      checkboxValidator: [true],
    });

    this.consultaForm = this.formBuilder.group({
      fechaInicial: ['', [Validators.required]],
      fechaFinal: ['', [Validators.required]],
      numero: [''],
      loteria: [''],
      genero2: [''],
    });

    this.generoForm = this.formBuilder.group({
      genero: ['', [Validators.required]],
    });

    this.ciudadesForm = this.formBuilder.group({
      ciudad: ['Albania', [Validators.required]],
    });

    this.chipsForm = this.formBuilder.group({
      chips: ['', [Validators.required]],
    });
  }

  seleccionar() {
    console.log('metodo seleccionar');
  }

  seleccionarDos() {
    console.log(this.consultaForm);
  }

  /**
   * Función para consultar los datos iniciales
   */
  obtenerParametros(): void {
    this.recargaPrepagoService.obtenerParametros().subscribe(
      (parametros) => {
        this.parametros = parametros;
        this.agregarValidacionValor();
      },
      (error) => {
        this.alertService.exception(error);
      },
    );
  }

  /**
   * Función para consultar un usuario prepago
   */
  consultarUsuarioPrepago(): void {
    this.recarga.identificacion = this.identificacion.value;
    if (this.recarga.identificacion !== null && this.recarga.identificacion.length > 0) {
      this.recargaPrepagoService.consultarUsuarioPrepago(this.recarga.identificacion).subscribe(
        (usuario) => {
          this.recarga.infoUsuario = usuario;
          this.asignarNombreCompleto();
        },
        (error) => {
          this.inicializarDtos();
          this.identificacion.setValue('');
          this.nombre.setValue('');
          this.identificacion.updateValueAndValidity();
          this.alertService.exception(error);
        },
      );
    }
  }

  agregarValidacionValor(): void {
    this.regRecargasForm.controls.valor.setValidators([
      Validators.required,
      Validators.min(this.parametros.valorMinimo),
      Validators.max(this.parametros.valorMaximo),
    ]);

    this.regRecargasForm.controls.confValor.setValidators([
      Validators.required,
      Validators.min(this.parametros.valorMinimo),
      Validators.max(this.parametros.valorMaximo),
    ]);
  }

  asignarNombreCompleto(): void {
    this.nombre.setValue(
      this.recarga.infoUsuario.primerNombre +
        ' ' +
        this.recarga.infoUsuario.segundoNombre +
        ' ' +
        this.recarga.infoUsuario.primerApellido +
        ' ' +
        this.recarga.infoUsuario.segundoApellido,
    );
    this.recarga.nombreCompleto = this.nombre.value;
  }

  estaImpresoraConectada(): boolean {
    return false;
  }

  iniciarResumenVenta(): void {
    this.resumenVenta = [
      {
        etiqueta: 'RECARGAS_PREPAGO.txtIdentificacion',
        valor: this.identificacion.value,
        pipe: '',
      },
      {
        etiqueta: 'RECARGAS_PREPAGO.txtNombre',
        valor: this.nombre.value,
        pipe: 'titlecase',
      },
      {
        etiqueta: 'RECARGAS_PREPAGO.txtValor',
        valor: this.valor.value,
        pipe: 'currency',
      },
    ];
  }

  mostrarConfirmacionCompra(ventaDirecta: boolean): void {
    if (!this.validarFormulario()) {
      if (this.valor.value === this.confValor.value) {
        this.iniciarTransaccion();
        this.iniciarResumenVenta();
        this.esVentaDirecta = ventaDirecta;
        this.esVisibleResumen = true;

        const jdconfig = {
          data: {
            titulo: 'PAQUETES.Resumen.titulo',
            esVisibleResumen: this.esVisibleResumen,
            esVentaDirecta: this.esVentaDirecta,
            contenido: this.resumenVenta,
            transaccion: this.transaccion,
            apiUrlVentaDirecta: `${environment.apiJWTIncubaRest}${this.transaccion.api}`,
          },
          ...modalConfig,
          closable: false,
          closeOnEscape: true,
        };

        const ref = this.modalService.construirYAbrirModal(jdconfig, ResumenVentaModalComponent, this.unsubscribe$);
        ref.subscribe((el: any) => {
          if (el) {
            this.limpiar();
          }
          /** ref.destroy(); */
        });
      }
    } else {
      this.alertService.exception(this.translate.instant('MENSAJES.advertencia.validarFormulario'));
    }
  }

  mostrarResumenCompra(): void {
    this.esVisibleResumen = true;
    this.iniciarTransaccion();
    this.recargar();
  }

  recargar(): void {
    this.asignarValoresTransaccionPorDefecto();
    this.recargaPrepagoService.registrarTransaccion(this.transaccion.obj).subscribe(
      (datos) => {
        this.imprimirRecibo(datos.template);
        this.alertService.success();
      },
      (error) => {
        this.alertService.exception(error);
      },
    );
  }

  aceptarConfirmacion(): void {
    this.iniciarTransaccion();
    this.carroService.asignarListaCarroCompras(this.transaccion).subscribe(
      (datos) => {
        this.alertService.success(datos, true);
        this.limpiar();
      },
      (error) => {
        this.alertService.error(error, true);
      },
    );
  }

  iniciarTransaccion(): void {
    this.recarga.valor = this.valor.value;
    this.recarga.infoUsuario.cedula = this.identificacion.value;
    const valorIva = this.calcularValorIva(this.recarga.valor, this.parametros.porcentajeIVA);

    this.transaccion = {
      id: this.idTransaccion,
      api: 'api/v1/recarga-prepago',
      state: environment.ventaPos + '/recargas/prepago',
      descripcionProducto: 'Recarga Saldo Prepago',
      descripcionSubproducto: '',
      descripcion: 'Id: ' + this.recarga.identificacion,
      valor: this.recarga.valor,
      valorIva,
      // Objeto que sera enviado al servidor
      obj: {
        id: this.recarga.infoUsuario.id,
        identificacion: this.recarga.identificacion,
        primerNombre: this.recarga.infoUsuario.primerNombre,
        segundoNombre: this.recarga.infoUsuario.segundoNombre,
        primerApellido: this.recarga.infoUsuario.primerApellido,
        segundoApellido: this.recarga.infoUsuario.segundoApellido,
        valor: this.recarga.valor,
        valorIva,
      },
      infoUsuario: this.recarga.infoUsuario,
      estado: 1,
    };
  }

  asignarValoresTransaccionPorDefecto(): void {
    this.transaccion.obj.validar = false;
    this.transaccion.obj.version = '49.15.0.6';
    this.transaccion.obj.numeroTransaccionCliente = '116340771377811525';
    this.transaccion.obj.codigoMedioPago = 'PREP';
  }

  /***********************************************
  Función para limpiar el formulario
  ************************************************/
  limpiar(): void {
    this.recarga = null;
    this.estaEnviado = false;
    this.transaccion = null;
    this.idTransaccion = null;
    this.regRecargasForm.reset();
    this.confValor.clearValidators();
    this.inicializarDtos();
  }

  agregarAlCarroCompras(): void {
    this.mostrarConfirmacionCompra(false);
  }

  finalizarCompra(): void {
    this.estaEnviado = true;
    this.mostrarResumenCompra();
  }

  validarFormulario(): boolean {
    return this.regRecargasForm.invalid || this.estaEnviado;
  }

  calcularValorIva(valor: number, porcentajeIVA): number {
    return valor - Math.round(valor / (1 + porcentajeIVA / 100));
  }

  cargarTransaccionEditable(): void {
    this.carroService.actualizarCarroObservable.subscribe((actualizado) => {
      if (actualizado) {
        this.carroService.obtenerTransaccionEditarCarroCompras().subscribe((transaccion) => {
          this.transaccion = transaccion;
          if (this.transaccion && this.transaccion.state.toLocaleLowerCase().includes('recargas/prepago')) {
            this.idTransaccion = this.transaccion.id;
            this.recarga.identificacion = this.transaccion.obj.identificacion;
            this.recarga.infoUsuario = this.transaccion.infoUsuario;
            this.recarga.valor = this.transaccion.obj.valor;
            this.recarga.valorConfirmacion = this.transaccion.obj.valor;
            this.asignarNombreCompleto();
            this.valor.setValue(this.recarga.valor);
            this.confValor.setValue(this.recarga.valorConfirmacion);
            this.identificacion.setValue(this.recarga.identificacion);
            this.carroService.eliminarTransaccionEditarCarroCompras();
          } else {
            this.idTransaccion = null;
          }
        });
      }
    });
  }

  imprimirRecibo(template: string): void {
    this.trayIconService
      .imprimir({
        template,
      })
      .subscribe(
        (resp) => {
          this.alertService.success('impresion correcta'); // TODO: revisar mensajes errores
        },
        (error) => {
          this.alertService.error('impresion incorrecta'); // TODO: revisar mensajes errores
        },
      );
  }

  obtenerValidacionNumerica(): string {
    return '[0-9]*';
  }

  submit(): void {}

  funcionDePrueba(): void {
    console.log('Esta es una funcion de prueba');
  }

	funcionGenericaPruebas(mensaje: string, event?) {
    console.log(mensaje, '=>', event);
  }

  sorteoSeleccionado(event: any): void {
    console.log('Se selecciona');
  }

  // Tabla

  obtenerCabecerasDetalleTablaPrueba(): void {
    this.rifaTombolaService
      .obtenerCabecerasDetalleDisponibles()
      .pipe(takeUntil(this.unsubscribe))
      .subscribe((datos) => {
        this.columnas = datos;
      });
  }

  obtenerParametrosTablaPrueba(): void {
    const RIFASDISPONIBLES = [
      {
        valor: 1500,
        loteria: 'LOTERIA RISARALDA ',
        fechaSorteo: '03/08/2022',
        tipoPremio: 'PREMIO MAYOR ',
        premio: 'PREMIO CARRO',
        usuario: {
          id: '1',
        },
      },
      {
        valor: 1500,
        loteria: 'LOTERIA CALDAS ',
        fechaSorteo: '03/08/2022',
        tipoPremio: 'PREMIO MAYOR ',
        premio: 'PREMIO CARRO',
        usuario: {
          id: '2',
        },
      },
      {
        valor: 2500,
        loteria: 'LOTERIA QUINDIO ',
        fechaSorteo: '03/08/2022',
        tipoPremio: 'PREMIO MAYOR ',
        premio: 'PREMIO CARRO',
        usuario: {
          id: '3',
        },
      },
    ];

    this.listaDisponible = {
      data: RIFASDISPONIBLES,
      totalRecords: 1 * environment.rowsPerPage,
    };

    // para usuarios
    const USUARIOS = [
      {
        id: 1111111,
        nombres: 'Andres',
        apellidos: 'Hurtado',
        estado: 'Activo',
        oficina: 'Seccional Cali',
        cargo: 'Desarrollador',
        tipoContrato: 'Indefinido',
      },
      {
        id: 1111111,
        nombres: 'Juan',
        apellidos: 'Perez',
        estado: 'Activo',
        oficina: 'Seccional Cali',
        cargo: 'Desarrollador',
        tipoContrato: 'Indefinido',
      },
    ];

    this.listaUsuarios = {
      data: USUARIOS,
      totalRecords: 1 * environment.rowsPerPage,
    };
  }

  /**
   * Método que devuelve los header de las columas de la
   * tabla de resultado-busquda
   */
  obtenerCabecerasTablaResultadoBusqueda(): void {
    const CABECERADETALLE: CabeceraDetalle[] = [
      { field: 'valor', header: 'RIFAS_TOMBOLAS.headerValor', width: '75px' },
      { field: 'loteria', header: 'RIFAS_TOMBOLAS.headerLoteria', width: '' },
      { field: 'fechaSorteo', header: 'RIFAS_TOMBOLAS.headerfechaSorteo', width: '' },
      { field: 'tipoPremio', header: 'RIFAS_TOMBOLAS.headerTipoPremio', width: '' },
      { field: 'premio', header: 'RIFAS_TOMBOLAS.headerPremio', width: '' },
      { field: 'usuario.id', header: 'RIFAS_TOMBOLAS.headerPremio', width: '' },
      { field: 'accion1', header: 'RIFAS_TOMBOLAS.headerAprobar', width: '10px' },
      { field: 'accion2', header: 'RIFAS_TOMBOLAS.headerRechazar', width: '10px' },
      { field: 'accion3', header: 'RIFAS_TOMBOLAS.headerDetallar', width: '10px' },
    ];

    this.columnasTablaResultadoBusqueda = CABECERADETALLE;
  }

  obtenerParametrosTablaResultadoBusqueda(): void {
    const arrayDevueltoBackend = [
      {
        valor: 1500,
        loteria: 'LOTERIA RISARALDA ',
        fechaSorteo: '03/08/2022',
        tipoPremio: 'PREMIO MAYOR ',
        premio: 'PREMIO CARRO',
        usuario: {
          id: '1',
        },
      },
      {
        valor: 1500,
        loteria: 'LOTERIA CALDAS ',
        fechaSorteo: '03/08/2022',
        tipoPremio: 'PREMIO MAYOR ',
        premio: 'PREMIO CARRO',
        usuario: {
          id: '2',
        },
      },
      {
        valor: 2500,
        loteria: 'LOTERIA QUINDIO ',
        fechaSorteo: '03/08/2022',
        tipoPremio: 'PREMIO MAYOR ',
        premio: 'PREMIO CARRO',
        usuario: {
          id: '3',
        },
      },
    ];

    // ------ Ejemplo de como se agregan los iconos a las filas de la tabla resultado-busqueda ------------

    const FILASTABLA = arrayDevueltoBackend.map((objDelArray) => {
      const icono1 = { nombre: 'pi pi-check p-text-bold', estilo: 'p-button-success p-button-text' };
      const icono2 = { nombre: 'pi pi-ban p-text-bold', estilo: 'p-button-danger p-button-text' };
      const icono3 = {
        nombre: 'pi pi-spin pi-spinner',
        estilo: 'p-button-text p-button-plain',
        disabled: true,
      };

      return {
        accion1: icono1,
        accion2: icono2,
        accion3: icono3,
        ...objDelArray,
      };
    });

    this.filasTablaResultadoBusqueda = {
      data: FILASTABLA,
      totalRecords: 1 * FILASTABLA.length,
    };
  }

  mostrarSeleccionado(event) {
    console.log('Seleccionados: ', event);
  }

  obtenerCabecerasDetalle(): void {
    this.columnasReservarComponent = [
      { field: 'numero', header: 'Numero', width: '' },
      { field: 'estado', header: 'Estado', width: '' },
    ];

    this.columnasAdminUsuarios = [
      { field: 'id', header: 'Identificación', width: '' },
      { field: 'nombres', header: 'Nombres', width: '' },
      { field: 'apellidos', header: 'Apellidos', width: '' },
      { field: 'estado', header: 'Estado', width: '' },
      { field: 'oficina', header: 'Oficina', width: '' },
      { field: 'cargo', header: 'Cargo', width: '' },
      { field: 'tipoContrato', header: 'Tipo contrato', width: '' },
    ];
  }

  ObtenerRifasSeleccionadas(rifasSeleccionadas): void {
    this.rifasSeleccionadas = rifasSeleccionadas;
  }

  consultaPaginador(pagina: any) {
    console.log('se crea el log para la ' + pagina);
  }

  obtenerRadioSeleccionado(event): void {
    this.radioSeleccionado = event;
  }

  seleccionarFila(filaSeleccionada: any): void {
    this.filaSeleccionada = filaSeleccionada;
    if (filaSeleccionada > 0) {
      this.idSeleccionado = filaSeleccionada;
    }
  }

  refrescarDetalleTabla(pagina: number): void {
    this.filtros.numeroPagina = pagina;
    this.numeroPagina = pagina;
    this.listarPapeleria();
  }

  listarPapeleria(): void {
    const TIPOCONSULTA = this.filtros.tipoConsulta;
    const NUMEROPAGINA = this.filtros.numeroPagina;
    const REGISTROPORPAGINA = this.filtros.registroPorPagina;

    this.papeleriaService.listarPapeleria(NUMEROPAGINA, REGISTROPORPAGINA, TIPOCONSULTA).subscribe((datos) => {
      this.listaPapeleria = {
        data: datos.registros,
        totalRecords: datos.totalPaginas * environment.rowsPerPage,
      };
    });
  }

  obtenerCabecerasDetalleSelPapeleria(): void {
    this.papeleriaService.obtenerCabecerasDetalle().subscribe(
      (datos) => {
        this.columnasSelPapeleria = datos;
      },
      (error) => {
        this.alertService.exception(error);
      },
    );
  }

  crearFormularioTercero(): void {
    this.terceroForm = this.formBuilder.group({
      identificacion: ['', Validators.required],
    });
  }

  colocarNombreCliente(event): void {
    console.log('agregar nombre cliente funcion');

    // this.terceroForm.get('identificacion').setValue(event);
  }

  resultadoBuscarTercero(tercero: Tercero): void {
    console.log('Funcion resultado de buscar tercero');
  }

  nombreCompleto(tercero: Tercero): string {
    return (
      (tercero.primerNombre === undefined || tercero.primerNombre === null ? '' : tercero.primerNombre) +
      ' ' +
      (tercero.segundoNombre === undefined || tercero.segundoNombre === null ? '' : tercero.segundoNombre) +
      ' ' +
      (tercero.primerApellido === undefined || tercero.primerApellido === null ? '' : tercero.primerApellido) +
      ' ' +
      (tercero.segundoApellido === undefined || tercero.segundoApellido === null ? '' : tercero.segundoApellido)
    );
  }

  ponerIconoBusqueda(event) {
    console.log('funcion poner icono busqueda');
  }

  validaCRM($event) {
    console.log(' Funcion validar CRM');
  }

  validaRespuestaCRM() {
    console.log('Emit de validacion CRM');
  }

  cerrarModal(evento?): void {
    this.iniciarModal = false;
    this.activarLoadingModal = false;
  }

	cerrarModalMaestra(event): void {
		this.mostrarModalMaestra = false;
	}

  funcionActivarModal(): void {
    this.iniciarModal = true;
  }

  funcionActivarLoadingModal(): void {
    this.activarLoadingModal = true;
  }

  productoEvent(producto: CarouselProductoVenta): void {
    // this.apuesta = null;
    if (this.producto.id === '3001') {
      this.producto = producto;
    } else if (this.producto.id === '3202') {
      this.producto = producto;
    } else if (this.producto.id === '30') {
      this.producto = producto;
    } else if (this.producto.id === '51') {
      this.producto = producto;
    } else if (this.producto.id === '19') {
      this.producto = producto;
    } else if (this.producto.id === '20') {
      this.producto = producto;
    } else if (this.producto.id === '41') {
      this.producto = producto;
    } else if (this.producto.id === '3034') {
      this.producto = producto;
    } else {
      this.producto = producto;
    }
  }

  funcionHelpModal(): void {
    this.openModal = true;
  }

  closeModal(): void {
    console.log('Cerrar modal');
    this.openModal = false;
  }

  autocompleteMethod(event) {
    console.log(event);

    // in a real application, make a request to a remote url with the query and return filtered results, for demo we filter at client side
    let filtered: any[] = [];
    let query = event.query;
    for (let i = 0; i < this.ciudades.length; i++) {
      let country = this.ciudades[i];
      if (country.name.toLowerCase().indexOf(query.toLowerCase()) == 0) {
        filtered.push(country);
      }
    }

    this.filteredCountries = filtered;
    console.log(this.filteredCountries);
  }

  getCountries() {
    return this.http
      .get<any>('assets/countries.json')
      .toPromise()
      .then((res) => <any[]>res.data)
      .then((data) => {
        return data;
      });
  }

  getDatosMaestraEjemplo() {
    this.columnaOcultaModal = 'id';

    this.modalTiposIncentivo = {
      filtros: [
        {
          etiqueta: 'Cédula',
          valor: 'cedula',
        },
        {
          etiqueta: 'Nombre',
          valor: 'nombre',
        },
        {
          etiqueta: 'Oficina',
          valor: 'oficina',
        },
      ],
      registros: [
        {
          cedula: 76307332,
          nombre: 'ABELLA HERRERA WILLIAM EFRAIN',
          oficina: 'Cali',
        },
        {
          cedula: 105478036,
          nombre: 'ACOSTA FAUSTO JOSE',
          oficina: 'Pereira',
        },
      ],
      pagina: 1,
      registrosPorPagina: 10,
      cantidadRegistros: 36,
    };
  }

  activarModalMaestra() {
    this.mostrarModalMaestra = true;
  }

  // /-----------Tabla General con Filtros--------------/
  // Selector: sf-table-filtro-cabecera

  obtenerRegistrosSeleccionados(registros: object[]): void {
    console.log(registros);
  }

  eliminarRegistroFormulario(): void {
    alert('Eliminar');
  }

  editarRegistroFormulario(registros: object[]): void {
    console.log(registros);
  }

  filtrandoInformacion(registrosFiltrar: object[]): void {
    console.log(registrosFiltrar);
  }

  accionCheckbox(registros: object[]): void {
    console.log(registros);
  }

  obtenerPaginaActualTabla(paginatabla): void {
    console.log(paginatabla);
  }

  // enviarResumenVenta() {
  //   const resumenVenta: any = {
  //     valorIVA: 19000,
  //     valorSubtotal: 81000,
  //     valorTotal: 100000,
  //     transaccion: {},
  //   };
  //   this.layoutService.actualizarResumenVenta(resumenVenta);
  // }

  clickIcono() {
    console.log('Click en el icono del input, sf-input-text-icon');
  }

  seleccionado($event) {
    console.log('evento autocomplete', $event.name);
  }

  ngOnDestroy(): void {
    this.unsubscribe.next();
    this.unsubscribe.complete();
  }
}

interface Sorteo {
  fechaSorteo: string;
  id: string;
}

interface Ciudad {
  name: string;
  code: string;
}

interface CabeceraDetalleTablaCompra {
  field: string;
  header: string;
  width?: string;
}
