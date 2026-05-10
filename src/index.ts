import { SNSEvent, SNSHandler } from "aws-lambda";
import { sendNotaEmail } from "./services/sesService";
import { EmailPayload } from "./models/types";

// This Lambda is triggered exclusively by SNS messages published by module-notas.
// Each SNS record contains a JSON payload with { cliente, nota, downloadUrl }.
export const handler: SNSHandler = async (event: SNSEvent): Promise<void> => {
  for (const record of event.Records) {
    try {
      const payload = JSON.parse(record.Sns.Message) as EmailPayload;
      console.log(`Sending email for nota: ${payload.nota.folio} to: ${payload.cliente.correo}`);
      await sendNotaEmail(payload.cliente, payload.nota, payload.downloadUrl);
      console.log(`Email sent successfully for nota: ${payload.nota.folio}`);
    } catch (err) {
      console.error("Error processing SNS record:", err, "Record:", record.Sns.MessageId);
      // Re-throw so SNS knows this message failed and can retry or send to DLQ
      throw err;
    }
  }
};
