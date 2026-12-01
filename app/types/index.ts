export interface User {
  id: string
  email: string
  name: string
  country_id: string
  language_id: string
  time_zone_id: string
  createdAt?: string
}

export interface AuthTokens {
  accessToken: string
  refreshToken: string
  expiresAt: number
}

export interface ApiResponse<T> {
  success: boolean
  data: T
  message?: string
  next_cursor?: string | null
  has_more?: boolean
}

// 'service' = perfil raíz/"origin" de una app (ver ProfileTypes::SERVICE en bob-construye —
// no confundir con el caso ORIGIN del enum, que no se usa para esto). Es el único tipo de
// perfil que da acceso a Zeus.
export type ProfileType = 'service' | 'contador' | 'company' | 'person' | 'factory' | 'house' | 'worker' | 'child' | 'client'

export interface Profile {
  id: string
  name: string
  email?: string
  type: ProfileType
  url_name: string
  country_id: string
  currency_id: string
  parent_id?: string | null
  tax_id?: string | null
  tax_id_type?: string | null
  phone?: string | null
  status?: string
  /** Con qué cupón/código se creó este perfil, si vino de uno. */
  coupon_id?: string | null
}

export interface ProfileForm {
  name: string
  email: string
  type: Exclude<ProfileType, 'service'>
  country_id: string
  currency_id: string
}

export interface Rbac {
  id: string
  profile_id: string
  application_id: string
  role_id: string
  user_id: string
}

export interface Role {
  id: string
  name: string
  permissions: string[]
  description: string
}

export interface Application {
  id: string
  name: string
  description: string
  active: boolean
  created_at: string
  recaptcha_secret_key?: string | null
}

export interface ApplicationForm {
  name: string
  description?: string
  active?: boolean
}

export interface Plan {
  id: string
  profile_id: string
  application_id: string
  type: string
  name: string
  description: string
  price: number
  status: string
  created_at: string
  updated_at: string | null
  /** true = adicional (ej. paquete ecommerce) — nunca se elige como plan base en el onboarding. */
  is_addon?: boolean
}

export interface PlanForm {
  application_id: string
  type: string
  name: string
  description: string
  price: number
  is_addon?: boolean
}

export interface PlanDetailLimits {
  [key: string]: unknown
}

export interface PlanDetail {
  id: string
  plan_id: string
  application_id: string
  features: string[]
  limits: PlanDetailLimits
  created_at: string
  updated_at: string | null
}

export interface CreateAddonForm {
  plan_id: string
  created_by: string
  next_billing_date: string
  amount?: number
}

export interface Subscription {
  id: string
  plan_id: string
  profile_id: string
  application_id: string
  payment_method_id: string | null
  start_date: string
  end_date: string
  next_billing_date: string | null
  created_by: string
  status: string
  amount: number
  is_trial: boolean
  created_at: string
  updated_at: string | null
  scheduled_amount: number | null
  scheduled_amount_effective_date: string | null
}

export interface SubscriptionStatusForm {
  status: string
}

export interface ScheduleAmountChangeForm {
  amount: number | null
  effective_date?: string
}

export interface Factura {
  id: string
  profile_id: string
  application_id: string
  tipo_comprobante: string
  estado: string
  clave_acceso: string
  numero_autorizacion: string
  fecha_autorizacion: string | null
  info_tributaria: {
    razonSocial: string
    ruc?: string
    secuencial?: string
    estab: string
    ptoEmi: string
  }
  info_factura: {
    fechaEmision: string
    razonSocialComprador: string
    identificacionComprador: string
    importeTotal: number
    moneda: string
  }
  info_adicional: Record<string, string>
  created_at: string
  updated_at: string | null
}

export type CuentaContableTipo = 'asset' | 'liability' | 'equity' | 'income' | 'cost' | 'expense'
export type CuentaContableNaturaleza = 'debit' | 'credit'

export interface CuentaContableProfile {
  id: string
  profile_id: string
  codigo: string
  nombre: string
  tipo: CuentaContableTipo
  naturaleza: CuentaContableNaturaleza
  tipo_estado: 1 | 2
  status: string
  es_detalle: boolean
  saldo: number
  descripcion: string
  parent_id: string | null
  created_at: string
  updated_at: string | null
}

export interface CuentaContableInitResult {
  already_initialized: boolean
  cuentas: number
  base_cuentas?: number
  success?: boolean
}

export type AsientoContableOrigen = 'manual' | 'factura'

export interface AsientoContableDetalle {
  id: string
  asiento_id: string
  cuenta_id: string
  debe: number
  haber: number
  created_at: string
  updated_at: string | null
}

export interface AsientoContable {
  id: string
  profile_id: string
  fecha: string
  descripcion: string
  origen: AsientoContableOrigen
  detalles?: AsientoContableDetalle[]
  created_at: string
  updated_at: string | null
}

export interface AsientoContableLineaForm {
  cuenta_id: string
  debe: number
  haber: number
}

export interface LineaEstadoFinanciero {
  codigo: string
  nombre: string
  nivel: number
  es_detalle?: boolean
  es_subtotal?: boolean
  valor: number
}

export interface BalanceGeneral {
  fecha: string
  total_activo: number
  total_pasivo: number
  total_patrimonio: number
  resultado_acumulado: number
  diferencia: number
  cuadra: boolean
  lineas: LineaEstadoFinanciero[]
}

export interface EstadoResultados {
  anio: string
  mes_desde: string
  mes_hasta: string
  ganancia_neta_periodo: number
  resultado_integral_total: number
  lineas: LineaEstadoFinanciero[]
}

export interface ReporteContablePdfResult {
  formato: 'pdf'
  filename: string
  mime_type: string
  contenido_base64: string
  resumen: Record<string, unknown>
}

export interface EstadoFlujoEfectivo {
  anio: string
  mes_desde: string
  mes_hasta: string
  efectivo_inicial: number
  movimiento_neto: number
  efectivo_final: number
  efectivo_actual_real: number
  periodo_llega_hasta_hoy: boolean
  diferencia: number
  cuadra: boolean
  lineas: LineaEstadoFinanciero[]
}

export interface MayorContable {
  id: string
  cuenta_id: string
  debe: number
  haber: number
  saldo: number
  anio: string
  mes: string
  created_at: string
  updated_at: string
}

export type WhatsAppAccountStatus = 'connected' | 'disconnected'
export type WhatsAppTemplateCategory = 'UTILITY' | 'MARKETING' | 'AUTHENTICATION'
export type WhatsAppTemplateStatus = 'PENDING' | 'APPROVED' | 'REJECTED' | 'PAUSED' | 'DISABLED'

export interface WhatsAppAccount {
  id: string
  profile_id: string
  waba_id: string
  phone_number_id: string
  business_id: string | null
  display_phone_number: string | null
  verified_name: string | null
  status: WhatsAppAccountStatus
  connected_at: string
  updated_at: string | null
  is_coexistence: boolean
}

export type TelegramAccountStatus = 'connected' | 'disconnected'

export interface TelegramAccount {
  id: string
  profile_id: string
  bot_id: string
  bot_username: string
  status: TelegramAccountStatus
  connected_at: string
  updated_at: string | null
}

export interface WhatsAppTemplate {
  id: string
  profile_id: string
  waba_id: string
  meta_template_id: string | null
  name: string
  language: string
  category: WhatsAppTemplateCategory
  body_text: string
  variables_example: string[]
  has_document_header: boolean
  status: WhatsAppTemplateStatus
  rejected_reason: string | null
  created_at: string
  updated_at: string | null
}

export interface WhatsAppTemplateForm {
  name: string
  language: string
  category: WhatsAppTemplateCategory
  body_text: string
  variables_example: string[]
  header_document_base64?: string
  header_document_mime_type?: string
  header_document_filename?: string
}

export type Regimen = '0' | '1' | '2' | '3'

export interface Contribuyente {
  profile_id: string
  razon_social?: string | null
  nombre_comercial?: string | null
  direccion_matriz?: string | null
  regimen?: Regimen | null
  contribuyente_especial?: string | null
  obligado_contabilidad?: string | null
  created_at: string
  updated_at: string | null
}

export interface ContribuyenteForm {
  razon_social?: string
  nombre_comercial?: string
  direccion_matriz?: string
  regimen?: Regimen
  contribuyente_especial?: string
  obligado_contabilidad?: string
}

export type CodigoImpuesto = '1' | '2' | '3' | '5'

export interface Formulario104Result {
  anio: string
  mes: string
  ventas: {
    gravadas_tarifa_diferente_0: number
    tarifa_0: number
    exentas_no_objeto: number
    iva_generado: number
  }
  compras: {
    gravadas_con_derecho_credito_tributario: number
    tarifa_0: number
    exentas_no_objeto: number
    iva_credito_tributario: number
  }
  liquidacion: {
    iva_causado: number
    credito_tributario_favor: number
  }
  advertencias: string[]
}

export interface AtsResult {
  xml: string
  resumen: {
    anio: string
    mes: string
    total_compras: number
    total_ventas: number
    total_iva_compras: number
    total_iva_ventas: number
  }
  advertencias: string[]
}

export type DocumentoZipTipo = 'facturas' | 'notas-credito' | 'notas-debito' | 'guias-remision' | 'retenciones' | 'liquidaciones-compra'

export interface DocumentZipResult {
  url: string
  expira_en_minutos: number
  total_documentos: number
}

export interface ReporteRetencionesLinea {
  comprobante_id: string
  numero: string
  fecha_emision: string
  sujeto_retenido: string
  identificacion_sujeto_retenido: string
  tipo_impuesto: CodigoImpuesto
  codigo_retencion: string
  descripcion: string | null
  base_imponible: number
  porcentaje_retener: number
  valor_retenido: number
}

export interface ReporteRetencionesResumen {
  desde: string
  hasta: string
  total_comprobantes: number
  total_retenido: number
  total_renta: number
  total_iva: number
}

export interface ReporteRetencionesResult {
  formato: 'csv' | 'pdf'
  filename: string
  mime_type: string
  contenido_base64: string
  resumen: ReporteRetencionesResumen
  lineas: ReporteRetencionesLinea[]
}

export type EstadoDocumento = 'borrador' | 'generado' | 'firmado' | 'enviado' | 'autorizado' | 'rechazado' | 'anulado'
export type TipoIdentificacion = '04' | '05' | '06' | '07' | '08' | '09'
export type EstadoProforma = 'activa' | 'convertida' | 'anulada'

export interface Proforma {
  id: string
  profile_id: string
  application_id: string
  numero: string
  estado: EstadoProforma
  fecha_emision: string
  tipo_identificacion: TipoIdentificacion
  identificacion: string
  razon_social: string
  importeTotal: number
  moneda: string
  created_at: string
}

export interface NotaCredito {
  id: string
  profile_id: string
  application_id: string
  estado: EstadoDocumento
  info_tributaria: { estab: string, ptoEmi: string, secuencial?: string }
  info_nota_credito: {
    fechaEmision: string
    razonSocialComprador: string
    identificacionComprador: string
    valorModificacion: number
    moneda: string
  }
  created_at: string
}

export interface NotaDebito {
  id: string
  profile_id: string
  application_id: string
  estado: EstadoDocumento
  info_tributaria: { estab: string, ptoEmi: string, secuencial?: string }
  info_nota_debito: {
    fechaEmision: string
    razonSocialComprador: string
    identificacionComprador: string
    valorTotal: number
  }
  created_at: string
}

export interface GuiaRemision {
  id: string
  profile_id: string
  application_id: string
  estado: EstadoDocumento
  info_tributaria: { estab: string, ptoEmi: string, secuencial?: string }
  info_guia_remision: {
    fechaIniTransporte: string
    fechaFinTransporte: string
    placa: string
  }
  destinatarios: { razonSocialDestinatario: string, identificacionDestinatario: string }[]
  created_at: string
}

export interface ComprobanteRetencion {
  id: string
  profile_id: string
  application_id: string
  estado: EstadoDocumento
  info_tributaria: { estab: string, ptoEmi: string, secuencial?: string }
  info_comp_retencion: {
    fechaEmision: string
    razonSocialSujetoRetenido: string
    identificacionSujetoRetenido: string
    periodoFiscal: string
  }
  impuestos: { valorRetenido: number }[]
  created_at: string
}

export interface LiquidacionCompra {
  id: string
  profile_id: string
  application_id: string
  estado: EstadoDocumento
  info_tributaria: { estab: string, ptoEmi: string, secuencial?: string }
  info_liquidacion_compra: {
    fechaEmision: string
    razonSocialProveedor: string
    identificacionProveedor: string
    importeTotal: number
    moneda: string
  }
  created_at: string
}

export type PuntoEmisionStatus = 'active' | 'inactive'

export interface PuntoEmision {
  id: string
  profile_id: string
  estab: string
  pto_emi: string
  estab_pto_emi: string
  warehouse_id?: string | null
  descripcion?: string | null
  status: PuntoEmisionStatus
  created_at: string
  updated_at: string | null
}

export interface PuntoEmisionForm {
  estab?: string
  pto_emi?: string
  descripcion?: string | null
  status?: PuntoEmisionStatus
}

// Contenido editable del sitio público (mauloasan.com) — ver useSiteContent.ts.
export interface SiteDocument<T = unknown> {
  data: T
  updated_at: string | null
}

export interface SiteInformation {
  name: string
  about_content: string
  born_date: string
  phone: string
  nationality: string
  language: string
  email: string
  address: string
  freelance_status: string
  social_links: Record<string, string>
  brand_image: string
  about_image: string
  about_image_lg: string
  cvfile: string
  [extra: string]: unknown
}

export interface SiteContactInfo {
  phone_numbers: string[]
  email_address: string[]
  address: string
}

export interface SiteLegalDocument {
  title: string
  lastUpdated: string
  html: string
}

// --- Cupones/referidos (collector/backend) ---

export type CuponModalidad = 'pago_unico' | 'comision_permanente'
export type CuponStatus = 'active' | 'inactive'

export interface Coupon {
  id: string
  application_id: string
  codigo: string
  status: CuponStatus
  vendedor_nombre: string
  vendedor_telefono: string | null
  vendedor_email: string | null
  /** Opcional: liga el cupón a un perfil que ya existe en la plataforma (ej. un contador). */
  profile_id: string | null
  /** % de descuento para el que compra (0-100). */
  descuento_porcentaje: number
  /** Períodos de cobro con descuento (meses si el plan es mensual, años si es anual). null = siempre. */
  descuento_num_periodos: number | null
  modalidad: CuponModalidad
  /** Solo con modalidad comision_permanente. */
  comision_porcentaje: number | null
  /** Centavos acumulados — lo que se le ha llegado a deber al vendedor en total. */
  monto_generado: number
  /** Centavos acumulados — lo que ya se le pagó. */
  monto_pagado: number
  created_at: string
  updated_at: string | null
}

export interface CouponForm {
  application_id: string
  codigo: string
  vendedor_nombre: string
  vendedor_telefono?: string
  vendedor_email?: string
  profile_id?: string | null
  descuento_porcentaje: number
  descuento_num_periodos: number | null
  modalidad: CuponModalidad
  comision_porcentaje?: number | null
  status?: CuponStatus
}

export interface CuponPago {
  id: string
  coupon_id: string
  /** Centavos. */
  monto: number
  fecha: string
  nota: string | null
  created_at: string
}

// --- Creación de documentos electrónicos para el perfil origin (caja-registradora/backend) ---
// Mismos tipos que caja-registradora/frontend/app/types/index.ts, portados tal cual — acá
// solo se usan para los formularios de creación ([origin]/documentos/*/nueva.vue), nunca para
// la vista de solo lectura de arriba (que usa sus propios tipos simplificados).

export interface CajaHelperOption {
  codigo: string
  nombre: string
}

export type ClienteStatus = 'active' | 'inactive'

export interface Cliente {
  id: string
  profile_id: string
  tipo_identificacion: TipoIdentificacion
  identificacion: string
  razon_social: string
  direccion?: string
  email?: string
  telefono?: string
  status: ClienteStatus
  created_at: string
  updated_at: string | null
}

export interface ClienteForm {
  tipo_identificacion: TipoIdentificacion
  identificacion: string
  razon_social: string
  direccion?: string
  email?: string
  telefono?: string
  status?: ClienteStatus
}

export type TipoAmbiente = '1' | '2'
export type TipoEmisionSri = '1' | '2'
export type CodigoPorcentajeIva = '0' | '5' | '2' | '3' | '4' | '6' | '7' | '8' | '10'
export type FormaPago = '01' | '15' | '16' | '17' | '18' | '19' | '20' | '21'

export interface ImpuestoDetalle {
  codigo: CodigoImpuesto
  codigoPorcentaje: CodigoPorcentajeIva
  tarifa: number
  baseImponible: number
  valor: number
}

export interface DetalleFactura {
  codigoPrincipal: string
  codigoAuxiliar?: string | null
  descripcion: string
  cantidad: number
  precioUnitario: number
  descuento: number
  precioTotalSinImpuesto: number
  impuesto: ImpuestoDetalle
  productoId?: string | null
}

export interface PagoFactura {
  formaPago: FormaPago
  total: number
  plazo?: number | null
  unidadTiempo?: string | null
}

export interface InfoTributaria {
  ambiente: TipoAmbiente
  tipoEmision: TipoEmisionSri
  razonSocial: string
  nombreComercial: string
  ruc?: string
  claveAcceso?: string | null
  codDoc: string
  estab: string
  ptoEmi: string
  secuencial?: string
  dirMatriz: string
  regimen: string
}

export interface InfoFactura {
  fechaEmision: string
  dirEstablecimiento: string
  contribuyenteEspecial?: string | null
  obligadoContabilidad: string
  tipoIdentificacionComprador: string
  razonSocialComprador: string
  identificacionComprador: string
  totalSinImpuestos: number
  totalDescuento: number
  totalImpuesto: ImpuestoDetalle[]
  propina: number
  importeTotal: number
  moneda: string
  pagos: PagoFactura
}

export interface FacturaCreateForm {
  application_id: string
  info_tributaria: Partial<InfoTributaria>
  info_factura: InfoFactura
  detalle: DetalleFactura[]
  info_adicional?: Record<string, string>
}

export interface ProformaCreateForm {
  application_id: string
  fecha_emision: string
  fecha_expiracion?: string | null
  tipo_identificacion: TipoIdentificacion
  identificacion: string
  razon_social: string
  email?: string | null
  telefono?: string | null
  cliente_id?: string | null
  detalle: DetalleFactura[]
  totalSinImpuestos: number
  totalDescuento: number
  totalImpuesto: ImpuestoDetalle[]
  importeTotal: number
  notas?: string | null
}

export interface InfoNotaCredito {
  fechaEmision: string
  dirEstablecimiento: string
  contribuyenteEspecial?: string | null
  obligadoContabilidad: string
  tipoIdentificacionComprador: string
  razonSocialComprador: string
  identificacionComprador: string
  codDocModificado: string
  numDocModificado: string
  fechaEmisionDocSustento: string
  totalSinImpuestos: number
  valorModificacion: number
  moneda: string
  totalConImpuestos: ImpuestoDetalle[]
  motivo: string
}

export interface NotaCreditoCreateForm {
  application_id: string
  info_tributaria: Partial<InfoTributaria>
  info_nota_credito: InfoNotaCredito
  detalle: DetalleFactura[]
  info_adicional?: Record<string, string>
}

export interface MotivoNotaDebito {
  razon: string
  valor: number
}

export interface InfoNotaDebito {
  fechaEmision: string
  dirEstablecimiento: string
  contribuyenteEspecial?: string | null
  obligadoContabilidad: string
  tipoIdentificacionComprador: string
  razonSocialComprador: string
  identificacionComprador: string
  codDocModificado: string
  numDocModificado: string
  fechaEmisionDocSustento: string
  totalSinImpuestos: number
  impuestos: ImpuestoDetalle[]
  valorTotal: number
  pagos: PagoFactura[]
}

export interface NotaDebitoCreateForm {
  application_id: string
  info_tributaria: Partial<InfoTributaria>
  info_nota_debito: InfoNotaDebito
  motivos: MotivoNotaDebito[]
  info_adicional?: Record<string, string>
}

export interface DetalleGuiaRemision {
  codigoInterno: string
  descripcion: string
  cantidad: number
}

export interface Destinatario {
  identificacionDestinatario: string
  razonSocialDestinatario: string
  dirDestinatario: string
  motivoTraslado: string
  detalles: DetalleGuiaRemision[]
}

export interface InfoGuiaRemision {
  dirEstablecimiento: string
  dirPartida: string
  razonSocialTransportista: string
  tipoIdentificacionTransportista: string
  rucTransportista: string
  obligadoContabilidad: string
  fechaIniTransporte: string
  fechaFinTransporte: string
  placa: string
  contribuyenteEspecial?: string | null
}

export interface GuiaRemisionCreateForm {
  application_id: string
  info_tributaria: Partial<InfoTributaria>
  info_guia_remision: InfoGuiaRemision
  destinatarios: Destinatario[]
  info_adicional?: Record<string, string>
}

export interface ImpuestoRetencion {
  codigo: CodigoImpuesto
  codigoRetencion: string
  baseImponible: number
  porcentajeRetener: number
  valorRetenido: number
  codDocSustento: string
  numDocSustento: string
  fechaEmisionDocSustento: string
  descripcion?: string | null
}

export interface InfoCompRetencion {
  fechaEmision: string
  dirEstablecimiento: string
  obligadoContabilidad: string
  tipoIdentificacionSujetoRetenido: string
  razonSocialSujetoRetenido: string
  identificacionSujetoRetenido: string
  periodoFiscal: string
}

export interface RetencionCreateForm {
  application_id: string
  info_tributaria: Partial<InfoTributaria>
  info_comp_retencion: InfoCompRetencion
  impuestos: ImpuestoRetencion[]
  info_adicional?: Record<string, string>
}

export interface InfoLiquidacionCompra {
  fechaEmision: string
  dirEstablecimiento: string
  contribuyenteEspecial?: string | null
  obligadoContabilidad: string
  tipoIdentificacionProveedor: string
  razonSocialProveedor: string
  identificacionProveedor: string
  direccionProveedor: string
  totalSinImpuestos: number
  totalDescuento: number
  totalConImpuestos: ImpuestoDetalle[]
  importeTotal: number
  moneda: string
  pagos: PagoFactura
}

export interface LiquidacionCompraCreateForm {
  application_id: string
  info_tributaria: Partial<InfoTributaria>
  info_liquidacion_compra: InfoLiquidacionCompra
  detalle: DetalleFactura[]
  info_adicional?: Record<string, string>
}
