import { SESClient, SendEmailCommand } from "@aws-sdk/client-ses";
import { CONFIG } from "../utils/config";
import { Cliente, NotaVenta } from "../models/types";

const ses = new SESClient({ region: CONFIG.REGION });

export async function sendNotaEmail(cliente: Cliente, nota: NotaVenta, downloadUrl: string): Promise<void> {
  const subject = `Nota de Venta ${nota.folio} - ${cliente.nombreComercial}`;

  const htmlBody = `
    <html>
      <body style="font-family: Arial, sans-serif; color: #333;">
        <h2>Nota de Venta Generada</h2>
        <p>Estimado(a) <strong>${cliente.razonSocial}</strong>,</p>
        <p>Se ha generado una nueva nota de venta con los siguientes datos:</p>
        <table border="1" cellpadding="8" cellspacing="0" style="border-collapse:collapse;">
          <tr><td><strong>Folio</strong></td><td>${nota.folio}</td></tr>
          <tr><td><strong>Razón Social</strong></td><td>${cliente.razonSocial}</td></tr>
          <tr><td><strong>Nombre Comercial</strong></td><td>${cliente.nombreComercial}</td></tr>
          <tr><td><strong>RFC</strong></td><td>${cliente.rfc}</td></tr>
          <tr><td><strong>Total</strong></td><td>$${nota.total.toFixed(2)} MXN</td></tr>
        </table>
        <br/>
        <p>
          <a href="${downloadUrl}" style="background:#1a73e8;color:white;padding:12px 24px;text-decoration:none;border-radius:4px;">
            Descargar Nota en PDF
          </a>
        </p>
        <p style="color:#888;font-size:12px;">Este enlace es válido por 7 días.</p>
      </body>
    </html>
  `;

  const textBody = `Nota de Venta ${nota.folio}\n\nEstimado(a) ${cliente.razonSocial},\n\nFolio: ${nota.folio}\nTotal: $${nota.total.toFixed(2)} MXN\n\nDescargue su nota en: ${downloadUrl}`;

  await ses.send(
    new SendEmailCommand({
      Source: CONFIG.SES_FROM_EMAIL,
      Destination: { ToAddresses: [cliente.correo] },
      Message: {
        Subject: { Data: subject, Charset: "UTF-8" },
        Body: {
          Html: { Data: htmlBody, Charset: "UTF-8" },
          Text: { Data: textBody, Charset: "UTF-8" },
        },
      },
    })
  );
}
