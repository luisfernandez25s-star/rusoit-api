import { Injectable, Logger, ServiceUnavailableException } from '@nestjs/common';
import * as tls from 'tls';
import { once } from 'events';

/**
 * Cliente SMTP mínimo para Gmail (SSL 465 / AUTH LOGIN).
 * Sin dependencias externas.
 */
@Injectable()
export class MailService {
  private readonly logger = new Logger(MailService.name);

  async sendLoginOtp(to: string, code: string) {
    const user = process.env.SMTP_USER || 'rusoitbomberostlajo@gmail.com';
    const pass = process.env.SMTP_PASS || process.env.GMAIL_APP_PASSWORD;
    const from = process.env.SMTP_FROM || user;

    if (!pass) {
      throw new ServiceUnavailableException(
        'Correo no configurado: define SMTP_PASS (App Password de Gmail) en el .env del API',
      );
    }

    const subject = 'Código de acceso RUSO-IT';
    const text = `Tu código de verificación es: ${code}\n\nVálido por 10 minutos. Si no solicitaste este acceso, ignora este correo.`;
    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 480px; margin: 0 auto; padding: 24px; color: #111;">
        <h2 style="margin: 0 0 8px; color: #dc2626;">RUSO-IT</h2>
        <p style="margin: 0 0 16px; color: #444;">Código de verificación para iniciar sesión</p>
        <div style="font-size: 32px; letter-spacing: 8px; font-weight: 700; background: #f3f4f6; padding: 16px 20px; border-radius: 8px; text-align: center;">
          ${code}
        </div>
        <p style="margin: 16px 0 0; font-size: 13px; color: #666;">
          Válido por <strong>10 minutos</strong>. Si no solicitaste este acceso, ignora este correo.
        </p>
      </div>
    `;

    try {
      await this.sendMailViaGmail({
        user,
        pass,
        from,
        to,
        subject,
        text,
        html,
      });
    } catch (error) {
      this.logger.error(`Error enviando OTP a ${to}`, error as Error);
      throw new ServiceUnavailableException(
        'No se pudo enviar el correo de verificación. Intenta más tarde.',
      );
    }
  }

  private async readSmtpResponse(socket: tls.TLSSocket) {
    let buffer = '';

    while (true) {
      const [chunk] = (await once(socket, 'data')) as [string];
      buffer += chunk;

      const lines = buffer
        .split(/\r?\n/)
        .map((l) => l.trim())
        .filter(Boolean);

      if (!lines.length) continue;

      const last = lines[lines.length - 1];
      // Respuesta SMTP completa: línea final "NNN mensaje"
      if (/^\d{3}\s/.test(last)) {
        return buffer;
      }
    }
  }

  private async sendMailViaGmail(opts: {
    user: string;
    pass: string;
    from: string;
    to: string;
    subject: string;
    text: string;
    html: string;
  }) {
    const host = process.env.SMTP_HOST || 'smtp.gmail.com';
    const port = Number(process.env.SMTP_PORT || 465);

    const socket = tls.connect({
      host,
      port,
      servername: host,
      rejectUnauthorized: true,
    });

    socket.setEncoding('utf8');

    const write = async (cmd: string) => {
      socket.write(cmd.endsWith('\r\n') ? cmd : `${cmd}\r\n`);
      return this.readSmtpResponse(socket);
    };

    try {
      let resp = await this.readSmtpResponse(socket);
      if (!resp.startsWith('220')) {
        throw new Error(`SMTP hello falló: ${resp}`);
      }

      resp = await write(`EHLO rusoit.local`);
      if (!resp.includes('250')) {
        throw new Error(`EHLO falló: ${resp}`);
      }

      resp = await write('AUTH LOGIN');
      if (!resp.startsWith('334')) {
        throw new Error(`AUTH LOGIN falló: ${resp}`);
      }

      resp = await write(Buffer.from(opts.user).toString('base64'));
      if (!resp.startsWith('334')) {
        throw new Error(`Usuario SMTP rechazado: ${resp}`);
      }

      resp = await write(Buffer.from(opts.pass).toString('base64'));
      if (!resp.startsWith('235')) {
        throw new Error(`Password SMTP rechazada: ${resp}`);
      }

      resp = await write(`MAIL FROM:<${opts.from}>`);
      if (!resp.startsWith('250')) {
        throw new Error(`MAIL FROM falló: ${resp}`);
      }

      resp = await write(`RCPT TO:<${opts.to}>`);
      if (!resp.startsWith('250')) {
        throw new Error(`RCPT TO falló: ${resp}`);
      }

      resp = await write('DATA');
      if (!resp.startsWith('354')) {
        throw new Error(`DATA falló: ${resp}`);
      }

      const boundary = `----rusoit_${Date.now()}`;
      const message = [
        `From: "RUSO-IT" <${opts.from}>`,
        `To: <${opts.to}>`,
        `Subject: ${opts.subject}`,
        'MIME-Version: 1.0',
        `Content-Type: multipart/alternative; boundary="${boundary}"`,
        '',
        `--${boundary}`,
        'Content-Type: text/plain; charset="UTF-8"',
        '',
        opts.text,
        '',
        `--${boundary}`,
        'Content-Type: text/html; charset="UTF-8"',
        '',
        opts.html,
        '',
        `--${boundary}--`,
        '.',
        '',
      ].join('\r\n');

      resp = await write(message);
      if (!resp.startsWith('250')) {
        throw new Error(`Envío DATA falló: ${resp}`);
      }

      await write('QUIT');
    } finally {
      socket.end();
      socket.destroy();
    }
  }
}
