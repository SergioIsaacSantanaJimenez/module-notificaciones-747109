export interface Cliente {
  id: string;
  razonSocial: string;
  nombreComercial: string;
  rfc: string;
  correo: string;
  telefono: string;
}

export interface DetalleNota {
  id: string;
  productoId: string;
  cantidad: number;
  precioUnitario: number;
  importe: number;
}

export interface NotaVenta {
  id: string;
  folio: string;
  clienteId: string;
  total: number;
  detalle: DetalleNota[];
  pdfKey: string;
  createdAt: string;
}

export interface EmailPayload {
  cliente: Cliente;
  nota: NotaVenta;
  downloadUrl: string;
}
