import nodemailer from "nodemailer";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

function escapeHtml(value) {
    return value
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#39;");
}

export async function POST(request) {
    try {
        const { name, email, message } = await request.json();

        if (!name || !email || !message) {
            return NextResponse.json(
                { error: "Preencha nome, e-mail e mensagem." },
                { status: 400 },
            );
        }

        const {
            SMTP_HOST,
            SMTP_PORT,
            SMTP_USER,
            SMTP_PASS,
            SMTP_FROM_EMAIL,
            CONTACT_RECEIVER_EMAIL,
        } = process.env;

        if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASS || !CONTACT_RECEIVER_EMAIL) {
            return NextResponse.json(
                {
                error:
                    "Configure SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS e CONTACT_RECEIVER_EMAIL no .env.local.",
                },
                { status: 500 },
            );
        }

        const transporter = nodemailer.createTransport({
            host: SMTP_HOST,
            port: Number(SMTP_PORT),
            secure: Number(SMTP_PORT) === 465,
            auth: {
                user: SMTP_USER,
                pass: SMTP_PASS,
            },
        });

        await transporter.sendMail({
            from: SMTP_FROM_EMAIL || SMTP_USER,
            to: CONTACT_RECEIVER_EMAIL,
            replyTo: email,
            subject: `Novo contato de ${name}`,
            text: `Nome: ${name}\nE-mail: ${email}\n\nMensagem:\n${message}`,
            html: `
                <h2>Novo contato recebido</h2>
                <p><strong>Nome:</strong> ${escapeHtml(name)}</p>
                <p><strong>E-mail:</strong> ${escapeHtml(email)}</p>
                <p><strong>Mensagem:</strong></p>
                <p>${escapeHtml(message).replaceAll("\n", "<br />")}</p>
            `,
        });

        return NextResponse.json({ message: "Mensagem enviada com sucesso." });
    } catch (error) {
        return NextResponse.json(
            { error: "Falha ao enviar a mensagem. Tente novamente mais tarde." },
            { status: 500 },
        );
    }
}